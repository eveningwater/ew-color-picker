import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { ApplyOrder } from "@ew-color-picker/utils";
import Select from "../src/select";
import type { SelectOption, SelectOptions } from "../src/types";
import SelectPlugin, { ewColorPickerSelectPlugin } from "../src/index";
import { createMockCore } from "../../../test/mockCore";

const ITEMS = [
  { label: "线性渐变", value: "linear" },
  { label: "径向渐变", value: "radial" },
  { label: "锥形渐变", value: "conic", disabled: true },
];

// 用例中的实例不会提前销毁，getElement() 不会返回 null
function getContainer(instance: Select): HTMLDivElement {
  return instance.getElement()!;
}

function createSelect(options: Partial<SelectOptions> = {}): Select {
  const select = new Select({ items: ITEMS, prefix: "ew-", ...options });
  document.body.appendChild(getContainer(select));
  return select;
}

function getTrigger(select: Select): HTMLButtonElement {
  return getContainer(select).querySelector(
    ".ew-select__trigger"
  ) as HTMLButtonElement;
}

describe("Select component", () => {
  let select: Select;

  afterEach(() => {
    select?.destroy();
  });

  it("renders a trigger with the placeholder when no value is set", () => {
    select = createSelect({ placeholder: "请选择渐变类型" });

    expect(getTrigger(select).getAttribute("aria-expanded")).toBe("false");
    expect(
      getContainer(select).querySelector(".ew-select__value")!.textContent
    ).toBe("请选择渐变类型");
    expect(select.isDropdownOpen()).toBe(false);
  });

  it("opens the dropdown when the trigger is clicked", () => {
    select = createSelect();

    getTrigger(select).click();

    expect(select.isDropdownOpen()).toBe(true);
    expect(
      getContainer(select).classList.contains("ew-select--open")
    ).toBe(true);
    expect(getTrigger(select).getAttribute("aria-expanded")).toBe("true");
  });

  it("selects an option, updates the label and fires onChange", () => {
    const onChange = vi.fn();
    select = createSelect({ onChange });

    getTrigger(select).click();
    const options = getContainer(select).querySelectorAll(".ew-select__option");
    (options[1] as HTMLElement).click();

    expect(select.getValue()).toBe("radial");
    expect(
      getContainer(select).querySelector(".ew-select__value")!.textContent
    ).toBe("径向渐变");
    expect(onChange).toHaveBeenCalledWith("radial", ITEMS[1]);
    expect(select.isDropdownOpen()).toBe(false);
  });

  it("ignores disabled options", () => {
    const onChange = vi.fn();
    select = createSelect({ onChange });

    getTrigger(select).click();
    const options = getContainer(select).querySelectorAll(".ew-select__option");
    (options[2] as HTMLElement).click();

    expect(select.getValue()).toBeUndefined();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("supports keyboard navigation and Enter to select", () => {
    const onChange = vi.fn();
    select = createSelect({ onChange });
    const trigger = getTrigger(select);

    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true })
    );
    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true })
    );
    trigger.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true })
    );

    expect(select.getValue()).toBe("radial");
    expect(onChange).toHaveBeenCalledWith("radial", ITEMS[1]);
  });

  it("closes the dropdown when clicking outside", () => {
    select = createSelect();
    getTrigger(select).click();

    document.body.dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true })
    );

    expect(select.isDropdownOpen()).toBe(false);
  });

  it("keeps an appendTo dropdown open on mousedown and closes after selecting", () => {
    const onChange = vi.fn();
    select = createSelect({ appendTo: document.body, onChange });

    getTrigger(select).click();
    const dropdown = document.querySelector(
      ".ew-select__dropdown"
    ) as HTMLElement;

    // appendTo 后浮层已移出组件根节点
    expect(dropdown).not.toBeNull();
    expect(getContainer(select)!.contains(dropdown)).toBe(false);
    expect(select.isDropdownOpen()).toBe(true);

    const option = dropdown.querySelectorAll(".ew-select__option")[1] as HTMLElement;
    option.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));

    // 点击浮层内部不应被 document 的 mousedown 关闭
    expect(select.isDropdownOpen()).toBe(true);

    option.click();

    expect(select.getValue()).toBe("radial");
    expect(onChange).toHaveBeenCalledWith("radial", ITEMS[1]);
    expect(select.isDropdownOpen()).toBe(false);
  });

  it("setValue can skip onChange", () => {
    const onChange = vi.fn();
    select = createSelect({ onChange });

    select.setValue("linear", false);
    expect(select.getValue()).toBe("linear");
    expect(onChange).not.toHaveBeenCalled();

    select.setValue("linear");
    expect(onChange).toHaveBeenCalledWith("linear", ITEMS[0]);
  });

  it("setItems refreshes the option list", () => {
    select = createSelect();
    select.setItems([{ label: "仅一项", value: "only" }]);

    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);
  });

  it("does not open when disabled", () => {
    select = createSelect({ disabled: true });

    getTrigger(select).click();

    expect(select.isDropdownOpen()).toBe(false);
    expect(
      getContainer(select).classList.contains("ew-select--disabled")
    ).toBe(true);
  });

  it("removes the DOM node on destroy", () => {
    select = createSelect();
    const element = getContainer(select);

    select.destroy();

    expect(element.parentNode).toBeNull();
  });

  it("clears the selected value when the clear icon is clicked", () => {
    const onClear = vi.fn();
    select = createSelect({ value: "linear", placeholder: "请选择", onClear });

    const clearNode = getContainer(select).querySelector(
      ".ew-select__clear"
    ) as HTMLElement;
    expect(clearNode.classList.contains("ew-select__clear--hidden")).toBe(false);

    clearNode.click();

    expect(select.getValue()).toBeUndefined();
    expect(
      getContainer(select).querySelector(".ew-select__value")!.textContent
    ).toBe("请选择");
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(select.isDropdownOpen()).toBe(false);
  });

  it("keeps the clear icon hidden when there is no value or clearable is false", () => {
    select = createSelect({ placeholder: "请选择" });
    let clearNode = getContainer(select).querySelector(
      ".ew-select__clear"
    ) as HTMLElement;
    expect(clearNode.classList.contains("ew-select__clear--hidden")).toBe(true);

    select.destroy();

    select = createSelect({ value: "linear", clearable: false });
    clearNode = getContainer(select).querySelector(
      ".ew-select__clear"
    ) as HTMLElement;
    expect(clearNode.classList.contains("ew-select__clear--hidden")).toBe(true);
  });

  it("does not open the dropdown when clearing an open select", () => {
    select = createSelect({ value: "linear" });
    getTrigger(select).click();
    expect(select.isDropdownOpen()).toBe(true);

    const clearNode = getContainer(select).querySelector(
      ".ew-select__clear"
    ) as HTMLElement;
    clearNode.click();

    expect(select.getValue()).toBeUndefined();
    expect(select.isDropdownOpen()).toBe(false);
  });

  it("clear() can skip onClear", () => {
    const onClear = vi.fn();
    select = createSelect({ value: "linear", onClear });

    select.clear(false);

    expect(select.getValue()).toBeUndefined();
    expect(onClear).not.toHaveBeenCalled();
  });
});

describe("Select search", () => {
  let select: Select;

  afterEach(() => {
    select?.destroy();
    vi.useRealTimers();
  });

  // 两种位置共用：trigger 模式是触发器内的输入框，dropdown 模式是浮层顶部搜索框
  function getSearchInput(): HTMLInputElement {
    return getContainer(select).querySelector(
      ".ew-select__input, .ew-select__search-input"
    ) as HTMLInputElement;
  }

  function typeQuery(query: string) {
    const input = getSearchInput();
    input.value = query;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  it("renders a search box only when filterable is enabled", () => {
    select = createSelect();
    expect(
      getContainer(select).querySelector(".ew-select__input")
    ).toBeNull();

    select.destroy();
    select = createSelect({ filterable: true });
    expect(getSearchInput()).not.toBeNull();
  });

  it("puts the search input in the trigger by default", () => {
    select = createSelect({ filterable: true });
    const input = getSearchInput();
    expect(input.classList.contains("ew-select__input")).toBe(true);
    // 触发器改成 div 容器，避免 button 里嵌套 input
    const wrapper = getContainer(select).querySelector(".ew-select__trigger");
    expect(wrapper!.tagName).toBe("DIV");
    expect(wrapper!.classList.contains("ew-select__trigger--input")).toBe(true);
    expect(
      getContainer(select).querySelector(".ew-select__search-input")
    ).toBeNull();
  });

  it("keeps the search box in the dropdown when searchPosition is dropdown", () => {
    select = createSelect({ filterable: true, searchPosition: "dropdown" });
    expect(getContainer(select).querySelector(".ew-select__input")).toBeNull();
    expect(
      getContainer(select).querySelector(".ew-select__search-input")
    ).not.toBeNull();
    expect(getTrigger(select).tagName).toBe("BUTTON");

    getTrigger(select).click();
    typeQuery("径");
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);
  });

  it("renders both search boxes and keeps them in sync when searchPosition is all", () => {
    select = createSelect({ filterable: true, searchPosition: "all" });
    const input = getContainer(select).querySelector(
      ".ew-select__input"
    ) as HTMLInputElement;
    const searchInput = getContainer(select).querySelector(
      ".ew-select__search-input"
    ) as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(searchInput).not.toBeNull();

    // 在触发器输入框里输入，浮层顶部的搜索框同步
    input.dispatchEvent(new Event("focus"));
    typeQuery("径");
    expect(searchInput.value).toBe("径");
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);

    // 反过来在浮层搜索框里输入，触发器同步
    searchInput.value = "线";
    searchInput.dispatchEvent(new Event("input", { bubbles: true }));
    expect(input.value).toBe("线");
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);
  });

  it("passes the raw keyword to filterMethod and skips blank queries", () => {
    const filterMethod = vi.fn(() => true);
    select = createSelect({ filterable: true, filterMethod });
    getSearchInput().dispatchEvent(new Event("focus"));

    typeQuery("  径  ");
    // 去空白等归一化交给调用方，组件只传原始关键词
    expect(filterMethod).toHaveBeenCalledWith("  径  ", expect.anything());

    filterMethod.mockClear();
    typeQuery("   ");
    // 全空白视为没有关键词，不做过滤
    expect(filterMethod).not.toHaveBeenCalled();
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(3);
  });

  it("opens and filters when typing directly in the trigger input", () => {
    select = createSelect({ filterable: true });
    const input = getSearchInput();
    input.dispatchEvent(new Event("focus"));

    expect(select.isDropdownOpen()).toBe(true);
    typeQuery("径");
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);
  });

  it("keeps literal angle brackets when the matched label is a node", () => {
    // 节点标签的 textContent 里的尖括号是字面内容，不能按 HTML 标签去掉
    // Angle brackets in a node label are literal text and must survive tag stripping
    const label = document.createElement("span");
    label.textContent = "颜色 <red>";
    select = createSelect({
      items: [{ label, value: "red-node" }],
      value: "red-node",
      filterable: true,
    });

    expect(getSearchInput().value).toBe("颜色 <red>");
  });

  it("restores the selected label in the trigger input after closing", () => {
    select = createSelect({ filterable: true, value: "radial" });
    const input = getSearchInput();
    expect(input.value).toBe("径向渐变");

    input.dispatchEvent(new Event("focus"));
    typeQuery("线");
    expect(input.value).toBe("线");

    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
    );
    expect(select.isDropdownOpen()).toBe(false);
    expect(input.value).toBe("径向渐变");
  });

  it("shows the chosen label in the trigger input after selecting", () => {
    select = createSelect({ filterable: true });
    const input = getSearchInput();
    input.dispatchEvent(new Event("focus"));
    typeQuery("径");
    (
      getContainer(select).querySelector(".ew-select__option") as HTMLElement
    ).click();

    expect(select.getValue()).toBe("radial");
    expect(input.value).toBe("径向渐变");
  });

  it("filters options by the typed keyword", () => {
    select = createSelect({ filterable: true });
    getTrigger(select).click();
    typeQuery("径");

    const options = getContainer(select).querySelectorAll(".ew-select__option");
    expect(options.length).toBe(1);
    expect(options[0].textContent).toBe("径向渐变");
  });

  it("supports a custom filterMethod", () => {
    select = createSelect({
      filterable: true,
      // 显式标注参数类型，避免 createSelect 的宽松 options 类型导致隐式 any
      filterMethod: (query: string, option: SelectOption) =>
        String(option.value).startsWith(query.trim()),
    });
    getTrigger(select).click();
    typeQuery("con");

    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);
  });

  it("shows the noMatchText when nothing matches", () => {
    select = createSelect({ filterable: true, noMatchText: "没有匹配项" });
    getTrigger(select).click();
    typeQuery("不存在");

    expect(
      getContainer(select).querySelector(".ew-select__empty")!.textContent
    ).toBe("没有匹配项");
  });

  it("supports keyboard search from the trigger", () => {
    select = createSelect({ filterable: true, searchPosition: "dropdown" });
    getTrigger(select).dispatchEvent(
      new KeyboardEvent("keydown", { key: "径", bubbles: true })
    );

    expect(select.isDropdownOpen()).toBe(true);
    expect(getSearchInput().value).toBe("径");
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);
  });

  it("selects a filtered option and keeps showing its label", () => {
    select = createSelect({ filterable: true, searchPosition: "dropdown" });
    getTrigger(select).click();
    typeQuery("径");
    (
      getContainer(select).querySelector(".ew-select__option") as HTMLElement
    ).click();

    expect(select.getValue()).toBe("radial");
    expect(
      getContainer(select).querySelector(".ew-select__value")!.textContent
    ).toBe("径向渐变");
  });

  it("resets the keyword after closing", () => {
    select = createSelect({ filterable: true });
    getTrigger(select).click();
    typeQuery("径");
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(1);

    getSearchInput().dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
    );

    expect(select.isDropdownOpen()).toBe(false);
    expect(select.getQuery()).toBe("");
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(3);
  });

  it("debounces onSearch and skips local filtering in remote mode", () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    select = createSelect({ filterable: true, remote: true, onSearch });
    getTrigger(select).click();
    typeQuery("线");

    expect(onSearch).not.toHaveBeenCalled();
    // 远程模式不做本地过滤
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(3);

    vi.advanceTimersByTime(300);
    expect(onSearch).toHaveBeenCalledWith("线");
  });

  it("renders the loading and empty text and can toggle loading", () => {
    select = createSelect({ loadingText: "正在加载" });
    select.setLoading(true);
    expect(
      getContainer(select).querySelector(".ew-select__loading")!.textContent
    ).toBe("正在加载");

    select.setLoading(false);
    expect(
      getContainer(select).querySelector(".ew-select__loading")
    ).toBeNull();
    expect(
      getContainer(select).querySelectorAll(".ew-select__option").length
    ).toBe(3);
  });
});

describe("Select plugin", () => {
  let container: HTMLElement;
  let mockCore: any;
  let plugin: SelectPlugin | null = null;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    mockCore = createMockCore(container, { selectItems: ITEMS });
  });

  afterEach(() => {
    plugin?.destroy();
    plugin = null;
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  it("renders nothing when selectItems is not provided", () => {
    mockCore.options.selectItems = undefined;
    plugin = new SelectPlugin(mockCore);

    expect(container.querySelector(".ew-select")).toBeNull();
  });

  it("renders nothing when showSelect is false", () => {
    mockCore.options.showSelect = false;
    plugin = new SelectPlugin(mockCore);

    expect(container.querySelector(".ew-select")).toBeNull();
  });

  it("renders the select into the bottom row", () => {
    mockCore.getMountPoint("panelContainer");
    const bottomRow = mockCore.getMountPoint("bottom-row");
    plugin = new SelectPlugin(mockCore);

    const selectEl = container.querySelector(".ew-select") as HTMLElement;
    expect(selectEl).not.toBeNull();
    expect(bottomRow.contains(selectEl)).toBe(true);
  });

  it("forwards onSelectChange", () => {
    const onSelectChange = vi.fn();
    mockCore.options.onSelectChange = onSelectChange;
    plugin = new SelectPlugin(mockCore);

    const trigger = container.querySelector(
      ".ew-select__trigger"
    ) as HTMLButtonElement;
    trigger.click();
    (container.querySelectorAll(".ew-select__option")[1] as HTMLElement).click();

    expect(onSelectChange).toHaveBeenCalledWith("radial", ITEMS[1]);
  });

  it("re-renders when updateOptions provides new items", () => {
    plugin = new SelectPlugin(mockCore);
    expect(container.querySelectorAll(".ew-select__option").length).toBe(3);

    mockCore.options.selectItems = [{ label: "新增项", value: "new" }];
    plugin.updateOptions();

    expect(container.querySelectorAll(".ew-select__option").length).toBe(1);
  });

  it("removes the select on destroy", () => {
    plugin = new SelectPlugin(mockCore);
    expect(container.querySelector(".ew-select")).not.toBeNull();

    plugin.destroy();
    plugin = null;

    expect(container.querySelector(".ew-select")).toBeNull();
  });

  it("exposes the plugin name and order", () => {
    expect(ewColorPickerSelectPlugin.pluginName).toBe("ewColorPickerSelect");
    expect(ewColorPickerSelectPlugin.applyOrder).toBe(ApplyOrder.Post);
  });

  it("forwards onSelectClear when the clear icon is clicked", () => {
    const onSelectClear = vi.fn();
    mockCore.options.selectValue = "linear";
    mockCore.options.onSelectClear = onSelectClear;
    plugin = new SelectPlugin(mockCore);

    const clearNode = container.querySelector(
      ".ew-select__clear"
    ) as HTMLElement;
    expect(clearNode.classList.contains("ew-select__clear--hidden")).toBe(false);

    clearNode.click();

    expect(onSelectClear).toHaveBeenCalledTimes(1);
  });

  it("hides the clear icon when selectClearable is false", () => {
    mockCore.options.selectValue = "linear";
    mockCore.options.selectClearable = false;
    plugin = new SelectPlugin(mockCore);

    const clearNode = container.querySelector(
      ".ew-select__clear"
    ) as HTMLElement;
    expect(clearNode.classList.contains("ew-select__clear--hidden")).toBe(true);
  });
});

describe("Select tooltip", () => {
  let select: Select;

  afterEach(() => {
    select?.destroy();
    document
      .querySelectorAll(".ew-tooltip")
      .forEach((node) => node.remove());
  });

  // jsdom 不做真实排版，需手动模拟文字是否溢出
  function mockOverflow(el: HTMLElement, overflow: boolean) {
    Object.defineProperty(el, "scrollWidth", {
      configurable: true,
      value: overflow ? 200 : 50,
    });
    Object.defineProperty(el, "clientWidth", {
      configurable: true,
      value: 100,
    });
    Object.defineProperty(el, "offsetWidth", {
      configurable: true,
      value: 100,
    });
  }

  function getValueText(): HTMLElement {
    return getTrigger(select).querySelector(
      ".ew-select__value"
    ) as HTMLElement;
  }

  it("shows a tooltip with the full text when the value is truncated", () => {
    select = createSelect({ value: "linear" });
    const trigger = getTrigger(select);
    mockOverflow(getValueText(), true);

    trigger.dispatchEvent(new MouseEvent("mouseenter"));

    const tooltip = document.querySelector(
      ".ew-tooltip"
    ) as HTMLElement;
    expect(tooltip).not.toBeNull();
    expect(tooltip.textContent).toBe("线性渐变");
    expect(
      tooltip.classList.contains("ew-tooltip--visible")
    ).toBe(true);

    trigger.dispatchEvent(new MouseEvent("mouseleave"));
    expect(
      tooltip.classList.contains("ew-tooltip--visible")
    ).toBe(false);
  });

  it("does not show a tooltip when the text fits", () => {
    select = createSelect({ value: "linear" });
    const trigger = getTrigger(select);
    mockOverflow(getValueText(), false);

    trigger.dispatchEvent(new MouseEvent("mouseenter"));

    const tooltip = document.querySelector(
      ".ew-tooltip"
    ) as HTMLElement;
    expect(tooltip).toBeNull();
  });

  it("can be disabled with tooltip: false", () => {
    select = createSelect({ value: "linear", tooltip: false });
    const trigger = getTrigger(select);
    mockOverflow(getValueText(), true);

    trigger.dispatchEvent(new MouseEvent("mouseenter"));

    expect(document.querySelector(".ew-tooltip")).toBeNull();
  });

  it("removes the tooltip node on destroy", () => {
    select = createSelect({ value: "linear" });
    const trigger = getTrigger(select);
    mockOverflow(getValueText(), true);

    trigger.dispatchEvent(new MouseEvent("mouseenter"));
    expect(document.querySelector(".ew-tooltip")).not.toBeNull();

    select.destroy();
    expect(document.querySelector(".ew-tooltip")).toBeNull();
  });
});

describe("Select dropdown positioning (appendTo)", () => {
  let select: Select;

  afterEach(() => {
    select?.destroy();
  });

  // 模拟触发器在视口中的位置
  const rectOf = (rect: Partial<DOMRect> = {}): DOMRect =>
    ({
      x: 100,
      y: 100,
      left: 100,
      top: 100,
      right: 220,
      bottom: 132,
      width: 120,
      height: 32,
      toJSON: () => ({}),
      ...rect,
    } as DOMRect);

  function mockTriggerRect(target: Select, rect: Partial<DOMRect> = {}): void {
    vi.spyOn(getTrigger(target), "getBoundingClientRect").mockReturnValue(
      rectOf(rect)
    );
  }

  const nextFrame = () =>
    new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

  // 固定浮层高度（jsdom 中 offsetHeight 恒为 0）
  function mockDropdownHeight(target: Select, height: number): HTMLElement {
    // 已 teleport 的浮层不在容器里，按文档再找一次
    const dropdown = (getContainer(target).querySelector(
      ".ew-select__dropdown"
    ) || document.querySelector(".ew-select__dropdown")) as HTMLElement;
    Object.defineProperty(dropdown, "offsetHeight", {
      configurable: true,
      value: height,
    });
    return dropdown;
  }

  it("opens below the trigger when there is enough space", () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 200);
    mockTriggerRect(select, { left: 100, top: 100, bottom: 132 });

    select.open();

    expect(dropdown.style.top).toBe("132px");
    expect(dropdown.style.left).toBe("100px");
  });

  it("flips above the trigger when the space below is insufficient", () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 200);
    // jsdom 视口高度 768：632 + 200 超出，上方 600 - 200 足够
    mockTriggerRect(select, { left: 100, top: 600, bottom: 632 });

    select.open();

    expect(dropdown.style.top).toBe("400px");
  });

  it("clamps horizontally when the trigger is near the right edge", () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 200);
    // 视口宽 1024，宽度 120，左侧最大可用位置为 1024 - 5 - 120
    mockTriggerRect(select, { left: 980, right: 1100 });

    select.open();

    expect(dropdown.style.left).toBe("899px");
  });

  it("shrinks into the larger side when neither side fits", () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 700);
    // jsdom 视口高 768：上方 295、下方 431 都放不下 700，选更大的下方并限高
    mockTriggerRect(select, { top: 300, bottom: 332 });

    select.open();

    expect(dropdown.style.maxHeight).toBe("431px");
    expect(dropdown.style.top).toBe("332px");
  });

  it("shrinks above the trigger when the space above is larger", () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 700);
    // 上方 595、下方 131，翻转上去并限高到 595
    mockTriggerRect(select, { top: 600, bottom: 632 });

    select.open();

    expect(dropdown.style.maxHeight).toBe("595px");
    expect(dropdown.style.top).toBe("5px");
  });

  it("repositions on scroll and stops listening once closed", async () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 100);
    const spy = vi.spyOn(getTrigger(select), "getBoundingClientRect");

    spy.mockReturnValue(rectOf({ top: 100, bottom: 132 }));
    select.open();
    expect(dropdown.style.top).toBe("132px");

    // 模拟页面滚动：触发器整体上移 50px
    spy.mockReturnValue(rectOf({ top: 50, bottom: 82 }));
    window.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(dropdown.style.top).toBe("82px");

    // 关闭后不再跟随
    const removeSpy = vi.spyOn(window, "removeEventListener");
    select.close();
    expect(removeSpy).toHaveBeenCalledWith("scroll", expect.any(Function), {
      capture: true,
    });

    spy.mockReturnValue(rectOf({ top: 8, bottom: 40 }));
    window.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(dropdown.style.top).toBe("82px");
    removeSpy.mockRestore();
  });

  it("repositions an initially open dropdown after mount", () => {
    select = createSelect({ appendTo: document.body, open: true });
    const dropdown = mockDropdownHeight(select, 100);

    // 构造时触发器还没有布局，不能被判成离屏而永久隐藏
    expect(dropdown.style.visibility).not.toBe("hidden");

    const host = document.createElement("div");
    document.body.appendChild(host);
    mockTriggerRect(select, { top: 100, bottom: 132 });
    select.mount(host);

    expect(dropdown.style.visibility).toBe("visible");
    expect(dropdown.style.top).toBe("132px");
  });

  it("hides the dropdown while the trigger is outside the viewport", async () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 200);
    const spy = vi.spyOn(getTrigger(select), "getBoundingClientRect");

    // jsdom 视口高 768：触发器已经滚到视口下方
    spy.mockReturnValue(rectOf({ top: 900, bottom: 932 }));
    select.open();
    expect(dropdown.style.visibility).toBe("hidden");

    // 滚回视口后恢复显示并重新定位
    spy.mockReturnValue(rectOf({ top: 200, bottom: 232 }));
    window.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(dropdown.style.visibility).toBe("visible");
    expect(dropdown.style.top).toBe("232px");
  });

  it("ignores scrolls coming from inside the dropdown", async () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 100);
    const spy = vi.spyOn(getTrigger(select), "getBoundingClientRect");

    spy.mockReturnValue(rectOf({ top: 100, bottom: 132 }));
    select.open();
    expect(dropdown.style.top).toBe("132px");

    // 浮层内部列表滚动不应该触发重定位
    spy.mockReturnValue(rectOf({ top: 50, bottom: 82 }));
    dropdown.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(dropdown.style.top).toBe("132px");

    // 页面滚动才重定位
    window.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(dropdown.style.top).toBe("82px");
  });

  it("stops repositioning after destroy", async () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 100);
    const spy = vi.spyOn(getTrigger(select), "getBoundingClientRect");

    spy.mockReturnValue(rectOf({ top: 100, bottom: 132 }));
    select.open();
    expect(dropdown.style.top).toBe("132px");

    select.destroy();
    spy.mockReturnValue(rectOf({ top: 50, bottom: 82 }));
    window.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(dropdown.style.top).toBe("132px");
  });

  it("keeps the last height limit cleared before measuring", () => {
    select = createSelect({ appendTo: document.body });
    const dropdown = mockDropdownHeight(select, 700);
    const spy = vi.spyOn(getTrigger(select), "getBoundingClientRect");

    spy.mockReturnValue(rectOf({ top: 600, bottom: 632 }));
    select.open();
    expect(dropdown.style.maxHeight).toBe("595px");

    // 内容变矮后重新定位，上一轮写入的限高不能继续生效
    Object.defineProperty(dropdown, "offsetHeight", {
      configurable: true,
      value: 200,
    });
    spy.mockReturnValue(rectOf({ top: 200, bottom: 232 }));
    select.close();
    select.open();

    expect(dropdown.style.maxHeight).toBe("");
    expect(dropdown.style.top).toBe("232px");
  });
});
