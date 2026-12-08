/**
 * React Hook 封装 / React hook wrapper
 *
 * 独立于取色器封装：主题切换是应用级能力，这里只负责挂载、销毁与状态桥接。
 * Separate from the picker wrappers: theme switching is app-level, so this only
 * bridges mounting, teardown and reactive state.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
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
  /** 挂载点，缺省使用返回的 `containerRef` / Mount target; defaults to the returned containerRef */
  el?: string | HTMLElement;
  /** 自定义工厂，缺省用主入口的 createThemeSwitcher / Custom factory, defaults to the main entry */
  create?: ThemeSwitcherFactory;
}

/** `useThemeSwitcher` 返回值 / Return value of `useThemeSwitcher` */
export interface UseThemeSwitcherReturn {
  /** 挂载容器，未传 `el` 时挂载到这里 / Container used when no `el` is given */
  containerRef: RefObject<HTMLDivElement>;
  /** 切换器实例 / Switcher instance */
  instance: ThemeSwitcherInstance | null;
  /** 主题状态快照 / Theme state snapshot */
  state: ThemeState | null;
  setMode(mode: ThemeMode): void;
  setPalette(paletteId: string | null): void;
  setCustom(custom: Partial<CustomTheme>): void;
  reset(): void;
  /** 手动销毁，卸载时也会自动销毁 / Manual teardown, also done on unmount */
  destroy(): void;
}

/**
 * 在 React 组件里接入主题切换器 / Use the theme switcher inside a React component
 * @example
 * const { containerRef, state } = useThemeSwitcher({ variant: 'tabs' })
 * return <div ref={containerRef} />
 */
export function useThemeSwitcher(
  options: UseThemeSwitcherOptions = {}
): UseThemeSwitcherReturn {
  const containerRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<ThemeSwitcherInstance | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [instance, setInstance] = useState<ThemeSwitcherInstance | null>(null);
  const [state, setState] = useState<ThemeState | null>(null);
  // 配置只在挂载时读取，避免每次渲染重建实例
  // Options are read on mount so re-renders never recreate the switcher
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    const {
      el: target,
      create = createThemeSwitcher,
      ...rest
    } = optionsRef.current;
    const host =
      typeof target === "string"
        ? document.querySelector<HTMLElement>(target)
        : target || containerRef.current;
    if (!host) return;

    const switcher = create({ ...rest, el: host });
    instanceRef.current = switcher;
    setInstance(switcher);
    setState(switcher.getState());
    const unsubscribe = switcher.subscribe(setState);

    // 幂等清理：手动 destroy 与组件卸载可能同时触发
    // Idempotent cleanup: manual destroy and unmount may both run
    const cleanup = (): void => {
      unsubscribe();
      switcher.destroy();
      instanceRef.current = null;
      setInstance(null);
      setState(null);
    };
    cleanupRef.current = cleanup;

    return () => {
      cleanupRef.current = null;
      cleanup();
    };
  }, []);

  const destroy = useCallback(() => {
    const cleanup = cleanupRef.current;
    cleanupRef.current = null;
    cleanup?.();
  }, []);

  return {
    containerRef,
    instance,
    state,
    setMode: useCallback((mode: ThemeMode) => {
      instanceRef.current?.setMode(mode);
    }, []),
    setPalette: useCallback((paletteId: string | null) => {
      instanceRef.current?.setPalette(paletteId);
    }, []),
    setCustom: useCallback((custom: Partial<CustomTheme>) => {
      instanceRef.current?.setCustom(custom);
    }, []),
    reset: useCallback(() => {
      instanceRef.current?.reset();
    }, []),
    destroy,
  };
}