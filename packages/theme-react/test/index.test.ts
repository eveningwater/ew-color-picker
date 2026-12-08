import { afterEach, describe, expect, it } from "vitest";
import { act } from "react";
import { createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  useThemeSwitcher,
  type UseThemeSwitcherReturn,
} from "../src/index";

(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

describe("@ew-color-picker/theme-react", () => {
  let root: Root | null = null;
  let host: HTMLDivElement;

  afterEach(async () => {
    await act(async () => {
      root?.unmount();
    });
    root = null;
    document.body.innerHTML = "";
    localStorage.clear();
  });

  function Demo({
    apiRef,
    options,
  }: {
    apiRef: { current: UseThemeSwitcherReturn | null };
    options: Parameters<typeof useThemeSwitcher>[0];
  }) {
    const api = useThemeSwitcher(options);
    apiRef.current = api;
    return createElement("div", { ref: api.containerRef });
  }

  async function mount(
    options: Parameters<typeof useThemeSwitcher>[0]
  ): Promise<{ current: UseThemeSwitcherReturn }> {
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    const apiRef: { current: UseThemeSwitcherReturn | null } = { current: null };
    await act(async () => {
      root!.render(createElement(Demo, { apiRef, options }));
    });
    return apiRef as { current: UseThemeSwitcherReturn };
  }

  it("mounts the switcher and bridges state", async () => {
    const api = await mount({
      storageKey: "theme-react-basic",
      mode: "light",
      modes: ["light", "dark"],
      followSystem: false,
    });

    expect(host.querySelector(".ew-theme-switcher")).toBeTruthy();
    expect(api.current.state?.mode).toBe("light");

    await act(async () => {
      api.current.setMode("dark");
    });
    expect(api.current.state?.mode).toBe("dark");
    expect(
      host.querySelector(".ew-theme-switcher__mode.is-active")?.textContent
    ).toContain("深色");
  });

  it("destroys the switcher on unmount", async () => {
    await mount({
      storageKey: "theme-react-unmount",
      mode: "light",
      followSystem: false,
    });
    expect(host.querySelector(".ew-theme-switcher")).toBeTruthy();

    await act(async () => {
      root?.unmount();
    });
    root = null;
    expect(host.querySelector(".ew-theme-switcher")).toBeNull();
  });
});