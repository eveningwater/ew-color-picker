import { afterEach, describe, expect, it } from "vitest";
import { createApp, h, nextTick, type App } from "vue";
import {
  useThemeSwitcher,
  type UseThemeSwitcherReturn,
} from "../src/index";
import { createThemeTabs } from "../../theme/src/tabs/index";

describe("@ew-color-picker/theme-vue", () => {
  const apps: App[] = [];

  afterEach(() => {
    apps.forEach((app) => app.unmount());
    apps.length = 0;
    document.body.innerHTML = "";
    localStorage.clear();
  });

  function mountComposable(
    options: Parameters<typeof useThemeSwitcher>[0]
  ): { host: HTMLElement; api: () => UseThemeSwitcherReturn } {
    const host = document.createElement("div");
    document.body.appendChild(host);
    let current!: UseThemeSwitcherReturn;
    const app = createApp({
      setup() {
        current = useThemeSwitcher(options);
        return () => h("div", { ref: current.el });
      },
    });
    apps.push(app);
    app.mount(host);
    return { host, api: () => current };
  }

  it("mounts the switcher and bridges state", async () => {
    const { host, api } = mountComposable({
      storageKey: "theme-vue-basic",
      mode: "light",
      modes: ["light", "dark"],
      followSystem: false,
    });
    await nextTick();

    expect(host.querySelector(".ew-theme-switcher")).toBeTruthy();
    expect(api().state.value?.mode).toBe("light");

    api().setMode("dark");
    expect(api().state.value?.mode).toBe("dark");
    expect(
      host.querySelector(".ew-theme-switcher__mode.is-active")?.textContent
    ).toContain("深色");
  });

  it("accepts a sub-entry factory through create", async () => {
    const { host } = mountComposable({
      storageKey: "theme-vue-tabs",
      create: createThemeTabs,
      modes: ["light", "dark"],
      mode: "light",
      followSystem: false,
    });
    await nextTick();

    expect(host.querySelector(".ew-theme-switcher--tabs")).toBeTruthy();
  });

  it("destroys the switcher on unmount", async () => {
    const { host } = mountComposable({
      storageKey: "theme-vue-unmount",
      mode: "light",
      followSystem: false,
    });
    await nextTick();
    expect(host.querySelector(".ew-theme-switcher")).toBeTruthy();

    apps.pop()!.unmount();
    expect(host.querySelector(".ew-theme-switcher")).toBeNull();
  });
});