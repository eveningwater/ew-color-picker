/**
 * 内置文案与翻译器 / Built-in messages and translator
 *
 * 语言数据按语言拆分在 ./locales 下，一个文件一种语言；新增语言只需新建文件并注册。
 * 第三方语言包可在运行时调用 registerLocale() 注入，缺失的 key 自动回退中文。
 *
 * Locale data lives in ./locales, one file per language. Adding a language means
 * adding a file and registering it; third-party packs can call registerLocale()
 * at runtime, and missing keys fall back to Chinese.
 */
import zhCN from "./locales/zh-CN";
import enUS from "./locales/en-US";
import { isFunction, isString } from "../type";

/** 内置语言 / Built-in locales */
export type Locale = "zh-CN" | "en-US";

/** 默认语言 / Default locale */
export const DEFAULT_LOCALE: Locale = "zh-CN";

/** 文案覆盖表 / Per-key message overrides */
export type MessageOverrides = Partial<Record<string, string>>;

/** 翻译函数 / Translator function */
export type Translator = (
  key: string,
  params?: Record<string, string | number>
) => string;

/** 带 t() 的实例最小接口 / Minimal interface of an instance exposing t() */
export interface TranslatableInstance {
  t?: Translator;
}

// 语言注册表：内置语言在此登记，运行时也可追加
// Locale registry: built-in locales are registered here and more can be added at runtime
const registry: Record<string, Record<string, string>> = {
  "zh-CN": zhCN,
  "en-US": enUS,
};

/** 全部已注册文案 / All registered messages */
export const MESSAGES: Record<string, Record<string, string>> = registry;

/**
 * 注册或补充一种语言 / Register or extend a locale
 * 与已有语言合并，因此语言包可以只包含部分 key，其余回退中文。
 * Merges into the existing pack, so a pack may contain only some keys and fall back to Chinese for the rest.
 * @param locale 语言标识，如 `'ja-JP'` / Locale identifier, e.g. `'ja-JP'`
 * @param messages 该语言的文案 / Messages of the locale
 */
export function registerLocale(
  locale: string,
  messages: Record<string, string>
): void {
  registry[locale] = { ...(registry[locale] || {}), ...messages };
}

/** 判断是否为已注册的语言 / Check whether the locale is registered */
export function isLocale(value: unknown): value is Locale {
  return isString(value) && value in registry;
}

/** 归一化语言，未注册的语言回退默认语言 / Normalize a locale; unregistered values fall back to the default */
export function resolveLocale(locale?: string): Locale {
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}

/** 取某种语言的完整字典 / Get the full dictionary of a locale */
export function getMessages(locale?: string): Record<string, string> {
  return registry[resolveLocale(locale)];
}

/**
 * 创建翻译器 / Create a translator
 * @param locale 语言，未注册时回退 zh-CN / Locale, unregistered values fall back to zh-CN
 * @param overrides 逐项覆盖，优先级最高 / Per-key overrides with the highest priority
 */
export function createTranslator(
  locale?: string,
  overrides?: MessageOverrides
): Translator {
  const base = registry[resolveLocale(locale)];
  const fallback = registry[DEFAULT_LOCALE];

  return (key: string, params?: Record<string, string | number>): string => {
    let text = overrides?.[key] ?? base[key] ?? fallback[key] ?? key;
    if (params) {
      Object.keys(params).forEach((name) => {
        text = text.split(`{${name}}`).join(String(params[name]));
      });
    }
    return text;
  };
}

/**
 * 从实例取文案 / Resolve copy from an instance
 * 实例没有 t() 时回退默认语言字典，便于插件在旧版 core 或测试桩下运行。
 * Falls back to the default dictionary when the instance has no t(), so plugins
 * keep working with older core versions or test doubles.
 * @param instance 带 t() 的实例 / Instance exposing t()
 * @param key 文案键 / Message key
 * @param params 插值参数 / Interpolation params
 */
export function translateWith(
  instance: TranslatableInstance | null | undefined,
  key: string,
  params?: Record<string, string | number>
): string {
  return isFunction(instance?.t)
    ? instance.t(key, params)
    : createTranslator()(key, params);
}

/**
 * 按语言取一段可本地化文本 / Resolve a localizable text
 * 支持精确语言、语言前缀、`zh-CN`、`en-US`、`en`、`zh`，最后取第一个值的回退。
 * Falls back from the exact locale to the language prefix, then zh-CN, en-US, en, zh and the first value.
 * @param value 字符串或语言映射 / a string or a locale map
 * @param locale 语言标识 / locale identifier
 */
export function localizeText(
  value: string | Record<string, string> | undefined,
  locale?: string
): string {
  if (!value) return "";
  if (isString(value)) return value;
  const exact = locale ? value[locale] : undefined;
  if (exact) return exact;
  const short = locale ? locale.split("-")[0] : "";
  if (short && value[short]) return value[short];
  if (value["zh-CN"]) return value["zh-CN"];
  if (value["en-US"]) return value["en-US"];
  if (value.en) return value.en;
  if (value.zh) return value.zh;
  const keys = Object.keys(value);
  return keys.length ? value[keys[0]] : "";
}