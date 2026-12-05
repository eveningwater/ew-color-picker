import { isBrowser } from "./env";
import { warn } from "./assert";

/** EyeDropper 取色结果 */
export interface EyeDropperResult {
  sRGBHex: string;
}

interface EyeDropperConstructor {
  new (): {
    open: () => Promise<EyeDropperResult>;
  };
}

/**
 * 当前环境是否支持 EyeDropper API
 * 仅 Chromium 内核浏览器在安全上下文（HTTPS / localhost）下提供
 */
export const isEyeDropperSupported = (): boolean =>
  isBrowser && "EyeDropper" in window;

/**
 * 调用系统吸管取色
 * @returns 取到的十六进制颜色；用户取消或 API 不可用时返回 null
 * @throws 取色过程发生非取消类错误时抛出
 */
export const pickColor = async (): Promise<string | null> => {
  if (!isEyeDropperSupported()) {
    warn("EyeDropper API is not supported in this browser");
    return null;
  }

  const EyeDropper = (
    window as unknown as { EyeDropper: EyeDropperConstructor }
  ).EyeDropper;

  try {
    const result = await new EyeDropper().open();
    return result?.sRGBHex || null;
  } catch (error) {
    // 用户按 Esc 取消取色时抛出 AbortError，属于正常流程
    if (
      error &&
      typeof error === "object" &&
      (error as { name?: string }).name === "AbortError"
    ) {
      return null;
    }
    throw error;
  }
};