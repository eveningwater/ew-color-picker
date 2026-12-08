import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applyTheme,
  createThemeManager,
  DEFAULT_STORAGE_KEY,
  resetThemeStores,
  resolveTheme,
} from "../src/manager";
import type { ThemeManagerInstance, ThemePreset } from "../src/types";

const managers: ThemeManagerInstance[] = [];
let keySeed = 0;

const nextKey = () => `ew-theme-test-${++keySeed}`;

const create = (
  options: Parameters<typeof createThemeManager>[0] = {}
): ThemeManagerInstance => {
  const manager = createThemeManager(options);
  managers.push(manager);
  return manager;
};

const root = () => document.documentElement;

afterEach(() => {
  managers.splice(0).forEach((manager) => manager.destroy());
  resetThemeStores();
  root().removeAttribute("data-theme");
  root().removeAttribute("style");
});

describe("resolveTheme", () => {
  it("resolves light / dark / system", () => {
    expect(
      resolveTheme({ mode: "light", systemPrefersDark: true }).dataTheme
    ).toBe("light");
    expect(
      resolveTheme({ mode: "dark", systemPrefersDark: false }).dataTheme
    ).toBe("dark");
    expect(
      resolveTheme({ mode: "system", systemPrefersDark: true }).dataTheme
    ).toBe("dark");
    expect(
      resolveTheme({ mode: "system", systemPrefersDark: false }).dataTheme
    ).toBe("light");
  });

  it("derives variables for a custom theme", () => {
    const resolved = resolveTheme({
      mode: "custom",
      systemPrefersDark: false,
      custom: { baseColor: "#16a34a", scheme: "dark" },
    });
    expect(resolved.dataTheme).toBe("dark");
    expect(resolved.vars["--ewcp-color-primary"]).toBe("#16a34a");
  });

  it("merges extra token overrides last", () => {
    const resolved = resolveTheme({
      mode: "custom",
      systemPrefersDark: false,
      custom: { baseColor: "#16a34a" },
      tokens: { "--ewcp-color-primary": "#000000" },
    });
    expect(resolved.vars["--ewcp-color-primary"]).toBe("#000000");
  });
});

describe("theme manager", () => {
  it("restores the stored mode", () => {
    window.localStorage.setItem(
      DEFAULT_STORAGE_KEY,
      JSON.stringify({ mode: "dark", paletteId: null })
    );
    const manager = create({ followSystem: false });
    expect(manager.getState().mode).toBe("dark");
    expect(manager.getState().resolved).toBe("dark");
    expect(root().getAttribute("data-theme")).toBe("dark");
  });

  it("lets the explicit mode win over storage", () => {
    window.localStorage.setItem(
      DEFAULT_STORAGE_KEY,
      JSON.stringify({ mode: "dark", paletteId: null })
    );
    const manager = create({ mode: "light", followSystem: false });
    expect(manager.getState().mode).toBe("light");
    expect(root().getAttribute("data-theme")).toBe("light");
  });

  it("applies and persists mode changes", () => {
    const storageKey = nextKey();
    const manager = create({
      storageKey,
      mode: "light",
      followSystem: false,
    });
    const listener = vi.fn();
    manager.subscribe(listener);

    manager.setMode("dark");

    expect(manager.getState().mode).toBe("dark");
    expect(root().getAttribute("data-theme")).toBe("dark");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(JSON.parse(window.localStorage.getItem(storageKey) || "{}").mode).toBe(
      "dark"
    );
  });

  it("persists to sessionStorage when storageType is session", () => {
    const storageKey = nextKey();
    const manager = create({
      storageKey,
      storageType: "session",
      mode: "light",
      followSystem: false,
    });

    manager.setMode("dark");

    expect(
      JSON.parse(window.sessionStorage.getItem(storageKey) || "{}").mode
    ).toBe("dark");
    expect(window.localStorage.getItem(storageKey)).toBeNull();
    window.sessionStorage.removeItem(storageKey);
  });

  it("keeps local and session state independent for the same key", () => {
    const storageKey = nextKey();
    const local = create({
      storageKey,
      mode: "light",
      followSystem: false,
    });
    const session = create({
      storageKey,
      storageType: "session",
      mode: "light",
      followSystem: false,
    });

    local.setMode("dark");

    expect(local.getState().mode).toBe("dark");
    expect(session.getState().mode).toBe("light");
  });

  it("writes preset tokens inline and clears the custom theme", () => {
    const themes: ThemePreset[] = [
      {
        id: "ocean",
        name: "Ocean",
        swatch: ["#0ea5e9"],
        tokens: { "--ewcp-color-primary": "#0ea5e9" },
      },
    ];
    const manager = create({
      storageKey: nextKey(),
      mode: "light",
      themes,
      followSystem: false,
    });

    manager.setCustom({ baseColor: "#16a34a" });
    expect(manager.getState().mode).toBe("custom");
    expect(root().style.getPropertyValue("--ewcp-color-primary")).toBe("#16a34a");

    manager.setPalette("ocean");
    expect(manager.getState().paletteId).toBe("ocean");
    expect(manager.getState().custom).toBeUndefined();
    expect(root().style.getPropertyValue("--ewcp-color-primary")).toBe("#0ea5e9");
  });

  it("ignores unknown presets", () => {
    const manager = create({ storageKey: nextKey(), followSystem: false });
    manager.setPalette("missing");
    expect(manager.getState().paletteId).toBeNull();
  });

  it("updates every instance sharing the same store", () => {
    const storageKey = nextKey();
    const first = create({ storageKey, mode: "light", followSystem: false });
    const second = create({ storageKey, followSystem: false });

    first.setMode("dark");

    expect(second.getState().mode).toBe("dark");
    expect(second.getState().resolved).toBe("dark");
  });

  it("keeps different storage keys independent", () => {
    const first = create({
      storageKey: nextKey(),
      mode: "light",
      followSystem: false,
    });
    const second = create({
      storageKey: nextKey(),
      mode: "dark",
      followSystem: false,
    });

    first.setMode("dark");
    second.setMode("light");

    expect(first.getState().mode).toBe("dark");
    expect(second.getState().mode).toBe("light");
  });

  it("follows the system preference", () => {
    const manager = create({ storageKey: nextKey(), mode: "system" });
    expect(manager.getState().resolved).toBe("light");

    globalThis.__setPrefersDark(true);

    expect(manager.getState().systemPrefersDark).toBe(true);
    expect(manager.getState().resolved).toBe("dark");
    expect(root().getAttribute("data-theme")).toBe("dark");
  });

  it("stops listening after destroy", () => {
    const manager = create({ storageKey: nextKey(), mode: "system" });
    const listener = vi.fn();
    manager.subscribe(listener);
    manager.destroy();

    globalThis.__setPrefersDark(true);

    expect(listener).not.toHaveBeenCalled();
    expect(root().getAttribute("data-theme")).not.toBe("dark");
  });

  it("syncs across tabs through the storage event", () => {
    const storageKey = nextKey();
    const manager = create({
      storageKey,
      mode: "light",
      followSystem: false,
    });

    window.dispatchEvent(
      new StorageEvent("storage", {
        key: storageKey,
        newValue: JSON.stringify({ mode: "dark", paletteId: null }),
      })
    );

    expect(manager.getState().mode).toBe("dark");
    expect(root().getAttribute("data-theme")).toBe("dark");
  });

  it("resets back to the system mode", () => {
    const manager = create({
      storageKey: nextKey(),
      mode: "dark",
      followSystem: false,
    });
    manager.reset();
    expect(manager.getState().mode).toBe("system");
    expect(manager.getState().paletteId).toBeNull();
    expect(manager.getState().custom).toBeUndefined();
  });

  it("themes a scoped target without touching the root", () => {
    const target = document.createElement("div");
    document.body.appendChild(target);
    const manager = create({
      storageKey: nextKey(),
      mode: "dark",
      target,
      followSystem: false,
    });

    expect(target.getAttribute("data-theme")).toBe("dark");
    expect(root().getAttribute("data-theme")).toBeNull();
    manager.destroy();
  });
});

describe("applyTheme", () => {
  it("removes variables that are no longer present", () => {
    const target = document.createElement("div");
    applyTheme(target, {
      dataTheme: "dark",
      vars: { "--ewcp-color-primary": "#123456" },
    });
    expect(target.style.getPropertyValue("--ewcp-color-primary")).toBe("#123456");

    applyTheme(target, { dataTheme: "light", vars: {} });
    expect(target.getAttribute("data-theme")).toBe("light");
    expect(target.style.getPropertyValue("--ewcp-color-primary")).toBe("");
  });
});