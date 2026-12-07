import { describe, expect, it } from "vitest";
import {
  createTranslator,
  getMessages,
  isLocale,
  registerLocale,
  resolveLocale,
  translateWith,
} from "../src/i18n";

describe("i18n", () => {
  it("should resolve supported locales and fall back to zh-CN", () => {
    expect(isLocale("en-US")).toBe(true);
    expect(isLocale("fr-FR")).toBe(false);
    expect(resolveLocale("en-US")).toBe("en-US");
    expect(resolveLocale("fr-FR")).toBe("zh-CN");
    expect(resolveLocale(undefined)).toBe("zh-CN");
  });

  it("should translate built-in copy for both locales", () => {
    expect(createTranslator("zh-CN")("common.clear")).toBe("清空");
    expect(createTranslator("en-US")("common.clear")).toBe("Clear");
    expect(createTranslator("en-US")("gradient.type")).toBe("Type");
    expect(createTranslator("en-US")("predefine.recentLabel")).toBe("Recent");
  });

  it("should fall back to the default dictionary for unknown keys", () => {
    expect(createTranslator("en-US")("not.exist")).toBe("not.exist");
    expect(getMessages("en-US")["predefine.trigger"]).toBe("Presets");
  });

  it("should apply overrides before the dictionary", () => {
    const t = createTranslator("en-US", { "common.clear": "Reset" });
    expect(t("common.clear")).toBe("Reset");
    expect(t("common.sure")).toBe("Confirm");
  });

  it("should interpolate {count} placeholders", () => {
    expect(createTranslator()("predefine.expand", { count: 6 })).toBe(
      "展开（6）"
    );
    expect(
      createTranslator("en-US")("predefine.expand", { count: 3 })
    ).toBe("Show all (3)");
  });

  it("should register a custom locale and fall back for missing keys", () => {
    registerLocale("ja-JP", { "common.clear": "クリア" });

    const t = createTranslator("ja-JP");
    expect(isLocale("ja-JP")).toBe(true);
    expect(t("common.clear")).toBe("クリア");
    // 未翻译的 key 回退中文 / Untranslated keys fall back to Chinese
    expect(t("common.sure")).toBe("确定");
  });

  it("should translate through an instance or fall back without t()", () => {
    expect(translateWith({ t: (key: string) => `core:${key}` }, "a.b")).toBe(
      "core:a.b"
    );
    expect(translateWith(undefined, "common.sure")).toBe("确定");
    expect(translateWith({}, "common.sure")).toBe("确定");
  });
});