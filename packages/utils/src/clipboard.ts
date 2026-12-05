import { isFunction, isUndefined } from "./type";
import { create, insertNode, removeElement, setStyle } from "./dom";
import { canUseDOM } from "./env";

/**
 * 复制文本到剪贴板
 * 优先使用 Clipboard API，非安全上下文等场景回退到 execCommand
 * @param text 待复制的文本
 * @returns 是否复制成功；非浏览器环境返回 false
 */
export const copyText = async (text: string): Promise<boolean> => {
  const clipboard = globalThis.navigator?.clipboard;

  if (!isUndefined(clipboard) && isFunction(clipboard?.writeText)) {
    try {
      await clipboard.writeText(text);
      return true;
    } catch (error) {
      // 非安全上下文等场景下继续尝试兼容方案
    }
  }

  if (!canUseDOM() || !isFunction(document.execCommand)) {
    return false;
  }

  const textarea = create<HTMLTextAreaElement>("textarea");
  textarea.value = text;
  setStyle(textarea, {
    position: "fixed",
    top: "-9999px",
    left: "-9999px",
    opacity: "0",
  });
  insertNode(document.body, textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  }
  removeElement(textarea);
  return copied;
};