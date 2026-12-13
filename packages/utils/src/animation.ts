import { addClass, off, on, removeClass, setStyle } from "./dom";
import { isFunction } from "./type";
import type ewColorPicker from "@ew-color-picker/core";

/** 动画工具模块 / Animation helpers */

/** 动画参数 / Animation parameters */
export interface AnimationOptions {
  duration?: number;
  easing?: string;
  delay?: number;
}

// 元素 display 值的 data 属性 key，用于 hide 前保存 / show 时恢复
const DISPLAY_DATA_KEY = "origDisplay";

// 动画类名固定使用 ewcp- 命名空间，避免和可配置的 CSS $prefix 耦合
const ANIMATION_BASE_CLASS = "ewcp-animation";
const ANIMATION_IN_CLASS = "ewcp-animation-in";
const ANIMATION_OUT_CLASS = "ewcp-animation-out";
const ANIMATION_TYPE_PREFIX = "ewcp-animation-";

// 通过 CSS 变量把 JS 侧的时长 / 缓动 / 延迟传给样式
const CSS_DURATION = "--ewcp-animation-duration";
const CSS_EASING = "--ewcp-animation-easing";
const CSS_DELAY = "--ewcp-animation-delay";

const DEFAULT_DURATION = 300;
const DEFAULT_EASING = "ease-out";

// 自定义动画注册表：CSS 中新增 ewcp-animation-<name> 的 in / out 规则后，
// 调用 registerAnimation('<name>') 即可通过 togglePickerAnimation 使用
const customAnimations = new Set<string>();

// 同一元素共享的动画令牌：每次开始新的动画（含无动画的 show / hide）都会递增，
// 旧动画在写入 display / 清理类名之前必须校验令牌，避免被取代后仍然收尾。
// Per-element token: every new animation bumps it; stale animations must not write display.
const elementAnimationTokens = new WeakMap<HTMLElement, number>();

const nextElementToken = (element: HTMLElement): number => {
  const token = (elementAnimationTokens.get(element) || 0) + 1;
  elementAnimationTokens.set(element, token);
  return token;
};

const isCurrentElementToken = (element: HTMLElement, token: number): boolean =>
  elementAnimationTokens.get(element) === token;

export const registerAnimation = (name: string): void => {
  customAnimations.add(name);
};

type AnimationAction = "in" | "out";

// 基础动画类：动画全部交给 CSS，JS 只负责加类、等待 animationend 和收尾
export class Animation {
  private element: HTMLElement;
  private options: Required<AnimationOptions>;
  // 快速连续调用时用于丢弃过期的动画回调
  private runId = 0;

  constructor(element: HTMLElement, options: AnimationOptions = {}) {
    this.element = element;
    this.options = {
      duration: DEFAULT_DURATION,
      easing: DEFAULT_EASING,
      delay: 0,
      ...options
    };
  }

  // 保存元素当前 computed display 到 data 属性（用于 hide 之前）
  private saveDisplay(): void {
    const computed = window.getComputedStyle(this.element).display;
    this.element.dataset[DISPLAY_DATA_KEY] = computed;
  }

  // 恢复元素的原始 display（用于 show），无保存时返回空字符串让 CSS 值生效
  private restoreDisplay(): string {
    return this.element.dataset[DISPLAY_DATA_KEY] || "";
  }

  private cleanup(type?: string): void {
    const classNames = [ANIMATION_BASE_CLASS, ANIMATION_IN_CLASS, ANIMATION_OUT_CLASS];
    if (type) {
      classNames.push(`${ANIMATION_TYPE_PREFIX}${type}`);
    }
    removeClass(this.element, classNames);
    this.element.style.removeProperty(CSS_DURATION);
    this.element.style.removeProperty(CSS_EASING);
    this.element.style.removeProperty(CSS_DELAY);
  }

  private shouldAnimate(duration: number, delay: number): boolean {
    if (duration + delay <= 0) return false;
    return !(
      isFunction(window.matchMedia) &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  private finish(type: string, action: AnimationAction, runId: number, elementToken: number): void {
    if (runId !== this.runId) return;
    // 被同一元素上更新的动画取代后，不能再写入 display 或清理新动画的类名
    if (!isCurrentElementToken(this.element, elementToken)) return;
    try {
      if (action === "out") {
        setStyle(this.element, { display: "none" });
      }
      this.cleanup(type);
    } catch {
      // 动画收尾失败不应影响选择器本身
    }
  }

  private safeCleanup(type?: string): void {
    try {
      this.cleanup(type);
    } catch {
      // DOM 被外部破坏时忽略清理异常
    }
  }

  /**
   * 播放指定 CSS 动画
   * @param type 动画类型，对应 CSS 的 ewcp-animation-<type>
   * @param action in 表示进入，out 表示离开
   */
  play(type: string, action: AnimationAction): Promise<void> {
    // 动画只是增强效果，任何同步 DOM 异常都不能让调用方崩溃
    try {
      return this.playInternal(type, action);
    } catch {
      this.safeCleanup(type);
      return Promise.resolve();
    }
  }

  private playInternal(type: string, action: AnimationAction): Promise<void> {
    const element = this.element;
    const duration = Math.max(0, this.options.duration);
    const delay = Math.max(0, this.options.delay);
    const runId = ++this.runId;
    const elementToken = nextElementToken(element);

    this.cleanup(type);

    if (action === "in") {
      setStyle(element, { display: this.restoreDisplay() });
    } else if (element.style.display !== "none") {
      this.saveDisplay();
    }

    // 强制重排，确保动画从初始状态开始
    void element.offsetHeight;

    if (!this.shouldAnimate(duration, delay)) {
      this.finish(type, action, runId, elementToken);
      return Promise.resolve();
    }

    addClass(element, [
      ANIMATION_BASE_CLASS,
      `${ANIMATION_TYPE_PREFIX}${type}`,
      action === "in" ? ANIMATION_IN_CLASS : ANIMATION_OUT_CLASS,
    ]);
    setStyle(element, {
      [CSS_DURATION]: `${duration}ms`,
      [CSS_EASING]: this.options.easing,
      [CSS_DELAY]: `${delay}ms`,
    });

    // 样式未加载时 animation-name 为 none，直接结束避免空等
    const animationName = window.getComputedStyle(element).animationName;
    if (!animationName || animationName === "none") {
      this.finish(type, action, runId, elementToken);
      return Promise.resolve();
    }

    return new Promise<void>((resolve) => {
      let settled = false;
      let timer: ReturnType<typeof setTimeout> | null = null;

      const complete = () => {
        if (settled) return;
        settled = true;
        off(element, "animationend", handleEnd);
        if (timer) clearTimeout(timer);
        this.finish(type, action, runId, elementToken);
        resolve();
      };

      const handleEnd = (event: Event) => {
        // 忽略子元素冒泡上来的动画事件
        if (event.target === element) {
          complete();
        }
      };

      on(element, "animationend", handleEnd);
      // animationend 在动画被取消等场景下可能不触发，用超时兜底
      timer = setTimeout(complete, duration + delay + 80);
    });
  }

  // 显示：没有动画，直接恢复 display
  show(): Promise<void> {
    this.runId++;
    // 直接显示同样会让先前未结束的动画失效
    nextElementToken(this.element);
    try {
      this.cleanup();
      setStyle(this.element, { display: this.restoreDisplay() });
    } catch {
      // 忽略 DOM 异常
    }
    return Promise.resolve();
  }

  // 隐藏：没有动画，直接设 none
  hide(): Promise<void> {
    this.runId++;
    // 直接隐藏同样会让先前未结束的动画失效
    nextElementToken(this.element);
    try {
      this.cleanup();
      if (this.element.style.display !== "none") {
        this.saveDisplay();
      }
      setStyle(this.element, { display: "none" });
    } catch {
      // 忽略 DOM 异常
    }
    return Promise.resolve();
  }

  // 滑下动画
  slideDown(): Promise<void> {
    return this.play("height", "in");
  }

  // 滑上动画
  slideUp(): Promise<void> {
    return this.play("height", "out");
  }

  // 淡入动画
  fadeIn(): Promise<void> {
    return this.play("opacity", "in");
  }

  // 淡出动画
  fadeOut(): Promise<void> {
    return this.play("opacity", "out");
  }
}

// 动画工具函数
export const ani = {
  show: (element: HTMLElement, duration: number = DEFAULT_DURATION): Promise<void> => {
    return new Animation(element, { duration }).show();
  },
  
  hide: (element: HTMLElement, duration: number = DEFAULT_DURATION): Promise<void> => {
    return new Animation(element, { duration }).hide();
  },
  
  slideDown: (element: HTMLElement, duration: number = DEFAULT_DURATION): Promise<void> => {
    return new Animation(element, { duration }).slideDown();
  },
  
  slideUp: (element: HTMLElement, duration: number = DEFAULT_DURATION): Promise<void> => {
    return new Animation(element, { duration }).slideUp();
  },
  
  fadeIn: (element: HTMLElement, duration: number = DEFAULT_DURATION): Promise<void> => {
    return new Animation(element, { duration }).fadeIn();
  },
  
  fadeOut: (element: HTMLElement, duration: number = DEFAULT_DURATION): Promise<void> => {
    return new Animation(element, { duration }).fadeOut();
  }
};

// 获取动画类型
export function getAnimationType(scope: ewColorPicker): string {
  return scope.options?.togglePickerAnimation || 'default';
}

type OpenCloseAction = 'open' | 'close';
type AnimationName = keyof typeof ani;

// 表达式与动画名映射，open / close 共用同一套分发逻辑
const EXPRESSION_ANIMATION_MAP: Record<OpenCloseAction, Record<string, AnimationName>> = {
  open: { height: 'slideDown', opacity: 'fadeIn' },
  close: { height: 'slideUp', opacity: 'fadeOut' }
};

// 未匹配到表达式时使用的默认动画
const DEFAULT_ANIMATION: Record<OpenCloseAction, AnimationName> = {
  open: 'show',
  close: 'hide'
};

function runAnimation(
  action: OpenCloseAction,
  expression: string,
  picker: HTMLElement,
  time: number
): Promise<void> {
  // Cap the duration at 10s to avoid hanging on invalid configuration
  const duration = time > 10000 ? 10000 : time;
  const animation = EXPRESSION_ANIMATION_MAP[action][expression];

  if (animation) {
    return ani[animation](picker, duration);
  }

  // 已注册的自定义动画走通用 CSS 类，未注册的值回退到默认显隐
  if (customAnimations.has(expression)) {
    return new Animation(picker, { duration }).play(
      expression,
      action === 'open' ? 'in' : 'out'
    );
  }

  return ani[DEFAULT_ANIMATION[action]](picker, duration);
}

// 打开动画
export function open(expression: string, picker: HTMLElement, time: number = DEFAULT_DURATION): Promise<void> {
  return runAnimation('open', expression, picker, time);
}

// 关闭动画
export function close(expression: string, picker: HTMLElement, time: number = DEFAULT_DURATION): Promise<void> {
  return runAnimation('close', expression, picker, time);
} 

/** 带取消能力的防抖函数 / Debounced function with a cancel handle */
export interface DebouncedFunction<T extends (...args: any[]) => any> {
  (...args: Parameters<T>): void;
  /** 取消尚未执行的调用 / Cancel the pending invocation */
  cancel: () => void;
}

// 防抖函数
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate = false
): DebouncedFunction<T> {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  const executedFunction = (...args: Parameters<T>) => {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };

    const callNow = immediate && !timeout;

    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);

    if (callNow) func(...args);
  };

  // 组件销毁时取消挂起的调用，避免定时器泄漏
  // Cancel pending calls on destroy so the timer cannot leak
  executedFunction.cancel = () => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  };

  return executedFunction as DebouncedFunction<T>;
}

// 节流函数
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: any[]) => void {
  let inThrottle: boolean;
  
  return function executedFunction(...args: any[]) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}