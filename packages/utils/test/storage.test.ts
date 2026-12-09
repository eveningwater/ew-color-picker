import { describe, expect, it, vi } from "vitest";
import { isFunction } from "@ew-color-picker/utils";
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

  it("serializes with a custom serializer", () => {
    const name = key("serializer");
    const store = createStorage<number>(name, 0, {
      serializer: (value) => `n:${value}`,
    });
    store.set(42);

    expect(window.localStorage.getItem(name)).toBe("n:42");
  });

  it("deserializes with a custom deserializer", () => {
    const name = key("deserializer");
    window.localStorage.setItem(name, "n:7");

    expect(
      readStorage<number>(name, 0, {
        deserializer: (raw) => Number(raw.slice(2)),
      })
    ).toBe(7);
  });

  it("migrates a value written by an older version", () => {
    const name = key("migrate");
    window.localStorage.setItem(name, JSON.stringify({ mode: "dark" }));
    window.localStorage.setItem(`${name}::__rds_version__`, "1");

    const store = createStorage<{ mode: string; upgraded: number }>(
      name,
      { mode: "light", upgraded: 0 },
      {
        version: 2,
        migrate: (oldValue, oldVersion) => ({
          ...(oldValue as { mode: string }),
          upgraded: oldVersion,
        }),
      }
    );

    expect(store.get()).toEqual({ mode: "dark", upgraded: 1 });
  });
});

describe("ew-responsive-store passthrough", () => {
  it("re-exports the store API", () => {
    expect(isFunction(useStorage)).toBe(true);
    expect(isFunction(getStorageManager)).toBe(true);
    expect(isFunction(globalStorage.getStorage)).toBe(true);
    expect(StoreType).toBeTypeOf("object");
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