import { describe, expect, it, vi } from "vitest";
import {
  createStorage,
  getStorageManager,
  globalStorage,
  readStorage,
  StoreType,
  useStorage,
  writeStorage,
} from "../src/storage";

let seed = 0;
const key = (name: string) => `${name}-${++seed}`;

describe("storage helpers", () => {
  it("falls back to the initial value", () => {
    const store = createStorage<string[]>(key("recent"), []);
    expect(store.get()).toEqual([]);
  });

  it("persists values as JSON", () => {
    const name = key("recent");
    const store = createStorage<string[]>(name, []);
    store.set(["#4096ef", "#22c55e"]);

    expect(store.get()).toEqual(["#4096ef", "#22c55e"]);
    expect(JSON.parse(window.localStorage.getItem(name) || "null")).toEqual([
      "#4096ef",
      "#22c55e",
    ]);
  });

  it("shares one manager per key", () => {
    const name = key("shared");
    const first = createStorage<string[]>(name, []);
    const second = createStorage<string[]>(name, []);

    first.set(["#6366f1"]);
    expect(second.get()).toEqual(["#6366f1"]);
  });

  it("notifies subscribers", () => {
    const store = createStorage<number>(key("count"), 0);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    store.set(1);
    store.update((previous) => previous + 1);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(store.get()).toBe(2);

    unsubscribe();
    store.set(3);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("removes the key and falls back", () => {
    const name = key("remove");
    const store = createStorage<string[]>(name, []);
    store.set(["#000"]);
    store.remove();

    expect(store.get()).toEqual([]);
    expect(window.localStorage.getItem(name)).toBeNull();
  });

  it("supports session storage", () => {
    const name = key("session");
    const store = createStorage<string>(name, "", {
      storage: "session",
      parse: "auto",
    });
    store.set("dark");

    expect(window.sessionStorage.getItem(name)).toBe("dark");
    expect(window.localStorage.getItem(name)).toBeNull();
  });

  it("reads legacy raw strings with parse: auto", () => {
    const name = key("legacy");
    window.localStorage.setItem(name, "dark");
    expect(readStorage(name, "light", { parse: "auto" })).toBe("dark");
  });

  it("writes once through writeStorage", () => {
    const name = key("once");
    writeStorage(name, { mode: "dark" });
    expect(JSON.parse(window.localStorage.getItem(name) || "null")).toEqual({
      mode: "dark",
    });
  });
});

describe("ew-responsive-store passthrough", () => {
  it("re-exports the store API", () => {
    expect(typeof useStorage).toBe("function");
    expect(typeof getStorageManager).toBe("function");
    expect(typeof globalStorage.getStorage).toBe("function");
    expect(typeof StoreType).toBe("object");
  });

  it("shares the manager registry with createStorage", () => {
    const name = key("registry");
    useStorage<string[]>(name, []).setValue(["#4096ef"]);

    expect(readStorage<string[]>(name, [])).toEqual(["#4096ef"]);
    expect(getStorageManager<string[]>(name, []).getValue()).toEqual([
      "#4096ef",
    ]);
  });
});