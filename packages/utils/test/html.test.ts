import { describe, expect, it } from "vitest";
import {
  createElement,
  escapeAttribute,
  handleTemplate,
  toCssUrl,
} from "../src/html";

describe("html helpers", () => {
  it("creates the first element node from a fragment", () => {
    const el = createElement<HTMLButtonElement>(
      '  <button type="button">点击</button><span>忽略</span>'
    );
    expect(el).not.toBeNull();
    expect(el?.tagName).toBe("BUTTON");
    expect(el?.textContent).toBe("点击");
  });

  it("returns null for an empty fragment", () => {
    expect(createElement("   ")).toBeNull();
    expect(createElement("")).toBeNull();
  });

  it("escapes attribute values", () => {
    expect(escapeAttribute(`"><img src=x onerror="alert(1)">`)).toBe(
      "&quot;&gt;&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"
    );
    expect(escapeAttribute("a&b'c")).toBe("a&amp;b&#39;c");
  });

  it("wraps urls into css url()", () => {
    expect(toCssUrl("https://example.com/a b.png")).toBe(
      'url("https://example.com/a b.png")'
    );
    expect(toCssUrl('a"b')).toBe('url("a\\"b")');
  });

  it("emits templates only when the condition is true", () => {
    expect(handleTemplate(true, "<i></i>")).toBe("<i></i>");
    expect(handleTemplate(false, "<i></i>")).toBe("");
    expect(handleTemplate(true, "")).toBe("");
  });
});