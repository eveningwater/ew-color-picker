/**
 * Vue 3 组合式封装 / Vue 3 composable wrapper
 *
 * 独立于取色器封装：主题切换是应用级能力，这里只负责挂载、销毁与状态桥接。
 * Separate from the picker wrappers: theme switching is app-level, so this only
 * bridges mounting, teardown and reactive state.
 */
import {
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  type Ref,
  type ShallowRef,
} from "vue";
import { createThemeSwitcher } from "@ew-color-picker/theme";
import type {
  CustomTheme,
  ThemeMode,
  ThemeState,
  ThemeSwitcherInstance,
  ThemeSwitcherOptions,
} from "@ew-color-picker/theme";

/** 切换器工厂，可换成按需子入口 / Switcher factory, e.g. createThemeTabs */
export type ThemeSwitcherFactory = (
  options: ThemeSwitcherOptions
) => ThemeSwitcherInstance;

/** `useThemeSwitcher` 配置 / Options of `useThemeSwitcher` */
export interface UseThemeSwitcherOptions
  extends Omit<ThemeSwitcherOptions, "el"> {
  /** 挂载点，缺省使用返回的 `el` 占位元素 / Mount target; defaults to the returned el */
  el?: string | HTMLElement;
  /** 自定义工厂，缺省用主入口的 createThemeSwitcher / Custom factory, defaults to the main entry */
  create?: ThemeSwitcherFactory;
}

/** `useThemeSwitcher` 返回值 / Return value of `useThemeSwitcher` */
export interface UseThemeSwitcherReturn {
  /** 占位元素，未传 `el` 时挂载到这里 / Placeholder element used when no `el` is given */
  el: Ref<HTMLElement | undefined>;
  /** 切换器实例 / Switcher instance */
  instance: ShallowRef<ThemeSwitcherInstance | null>;
  /** 响应式主题状态 / Reactive theme state */
  state: Ref<ThemeState | null>;
  setMode(mode: ThemeMode): void;
  setPalette(paletteId: string | null): void;
  setCustom(custom: Partial<CustomTheme>): void;
  reset(): void;
  /** 手动销毁，卸载时也会自动销毁 / Manual teardown, also done on unmount */
  destroy(): void;
}

/**
 * 在 Vue 3 组件里接入主题切换器 / Use the theme switcher inside a Vue 3 component
 * @example
 * const { el, state, setMode } = useThemeSwitcher({ variant: 'panel', modes: ['light', 'dark'] })
 */
export function useThemeSwitcher(
  options: UseThemeSwitcherOptions = {}
): UseThemeSwitcherReturn {
  const { el: target, create = createThemeSwitcher, ...rest } = options;

  const el = ref<HTMLElement>();
  const instance = shallowRef<ThemeSwitcherInstance | null>(null);
  const state = ref<ThemeState | null>(null) as Ref<ThemeState | null>;
  let unsubscribe: (() => void) | null = null;

  const resolveTarget = (): HTMLElement | null => {
    if (typeof target === "string") {
      return typeof document === "undefined"
        ? null
        : document.querySelector<HTMLElement>(target);
    }
    return target || el.value || null;
  };

  // 幂等销毁：手动调用与卸载钩子可能同时触发
  // Idempotent teardown: manual calls and the unmount hook may both run
  const destroy = (): void => {
    unsubscribe?.();
    unsubscribe = null;
    instance.value?.destroy();
    instance.value = null;
  };

  onMounted(() => {
    const host = resolveTarget();
    if (!host) return;
    const switcher = create({ ...rest, el: host });
    instance.value = switcher;
    state.value = switcher.getState();
    unsubscribe = switcher.subscribe((next) => {
      state.value = next;
    });
  });

  onBeforeUnmount(destroy);

  return {
    el,
    instance,
    state,
    setMode: (mode) => instance.value?.setMode(mode),
    setPalette: (paletteId) => instance.value?.setPalette(paletteId),
    setCustom: (custom) => instance.value?.setCustom(custom),
    reset: () => instance.value?.reset(),
    destroy,
  };
}