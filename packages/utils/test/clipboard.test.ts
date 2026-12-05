import { describe, it, expect, afterEach, vi } from "vitest";
import { copyText } from "../src/clipboard";

const originalClipboard = navigator.clipboard;

const setClipboard = (value: unknown) => {
  Object.defineProperty(navigator, "clipboard", {
    value,
    configurable: true,
  });
};

describe("copyText", () => {
  afterEach(() => {
    setClipboard(originalClipboard);
    delete (document as { execCommand?: unknown }).execCommand;
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("uses the clipboard api when available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard({ writeText });

    await expect(copyText("#3b82f6")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("#3b82f6");
  });

  it("falls back to execCommand when the clipboard api fails", async () => {
    setClipboard({ writeText: vi.fn().mockRejectedValue(new Error("denied")) });
    const execCommand = vi.fn().mockReturnValue(true);
    document.execCommand = execCommand;

    await expect(copyText("#3b82f6")).resolves.toBe(true);
    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(document.querySelector("textarea")).toBeNull();
  });

  it("returns false when no copy method is available", async () => {
    setClipboard(undefined);

    await expect(copyText("#3b82f6")).resolves.toBe(false);
  });
});