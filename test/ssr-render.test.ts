import { describe, it, expect, afterEach, vi } from "vitest";
import Button from "../packages/button/src/button";
import Input from "../packages/input/src/input";
import InputNumber from "../packages/input-number/src/input-number";
import Select from "../packages/select/src/select";
import Checkbox from "../packages/checkbox/src/checkbox";

// 这些属性由实例运行时生成，静态输出无需逐字对齐
const IGNORED_ATTRS = new Set(["id", "aria-controls", "aria-activedescendant"]);

type Snapshot = {
  tag: string;
  classes: string[];
  attrs: Record<string, string>;
  value?: string;
  checked?: boolean;
  text: string | null;
  children: Snapshot[];
};

// 把元素拍平成可比较的快照：class 排序、忽略运行时生成的 id
function snapshot(el: Element): Snapshot {
  const isInput = el.tagName === "INPUT";
  const attrs: Record<string, string> = {};

  Array.from(el.attributes).forEach((attr) => {
    if (attr.name === "class" || IGNORED_ATTRS.has(attr.name)) return;
    // 空值属性（布尔属性的两种写法）不参与比较
    if (attr.value === "") return;
    // input 的 value / checked 以属性 + 状态两种方式存在，统一走属性值比较
    if (isInput && (attr.name === "value" || attr.name === "checked")) return;
    attrs[attr.name] = attr.value;
  });

  const input = isInput ? (el as HTMLInputElement) : null;
  return {
    tag: el.tagName.toLowerCase(),
    classes: Array.from(el.classList).sort(),
    attrs,
    ...(input ? { value: input.value, checked: input.checked } : {}),
    text: el.children.length === 0 ? (el.textContent || "").trim() : null,
    children: Array.from(el.children).map(snapshot),
  };
}

// 静态输出解析后的结构应与真实实例的 DOM 完全一致
function expectSameMarkup(html: string, element: HTMLElement) {
  const holder = document.createElement("div");
  holder.innerHTML = html;
  const parsed = holder.firstElementChild;
  expect(parsed).not.toBeNull();
  expect(snapshot(parsed!)).toEqual(snapshot(element));
}

const instances: Array<{ destroy: () => void }> = [];

function track<T extends { destroy: () => void }>(instance: T): T {
  instances.push(instance);
  return instance;
}

afterEach(() => {
  instances.splice(0).forEach((instance) => instance.destroy());
});

describe("Button.renderStatic", () => {
  it("默认按钮与实例 DOM 一致", () => {
    const options = { text: "确定" };
    const instance = track(new Button(options));
    expectSameMarkup(Button.renderStatic(options), instance.getElement()!);
  });

  it("链接形态、禁用态、自定义类名与透传属性保持一致", () => {
    const options = {
      text: "文档",
      href: "https://example.com",
      target: "_blank",
      rel: "noopener",
      disabled: true,
      block: true,
      size: "lg" as const,
      className: ["extra"],
      attrs: { class: "from-attrs", "data-role": "link" },
    };
    const instance = track(new Button(options));
    expectSameMarkup(Button.renderStatic(options), instance.getElement()!);
  });

  it("文本默认转义，html 为 true 时原样输出", () => {
    const instance = track(new Button({ text: "<b>粗体</b>" }));
    expectSameMarkup(
      Button.renderStatic({ text: "<b>粗体</b>" }),
      instance.getElement()!
    );

    expect(Button.renderStatic({ text: "<b>x</b>" })).toContain(
      "&lt;b&gt;x&lt;/b&gt;"
    );
    expect(Button.renderStatic({ text: "<b>x</b>", html: true })).toContain(
      "<b>x</b>"
    );
  });
});

describe("Input.renderStatic", () => {
  it("普通输入框与实例 DOM 一致", () => {
    const options = {
      value: "hello",
      placeholder: "请输入",
      name: "keyword",
      maxLength: 12,
    };
    const instance = track(new Input(options));
    expectSameMarkup(Input.renderStatic(options), instance.getContainer()!);
  });

  it("clearable 时根节点为容器，且清除按钮按值决定显隐", () => {
    const withValue = { value: "abc", clearable: true };
    const inputWithValue = track(new Input(withValue));
    expectSameMarkup(
      Input.renderStatic(withValue),
      inputWithValue.getContainer()!
    );

    const empty = { value: "", clearable: true };
    const emptyInput = track(new Input(empty));
    expectSameMarkup(Input.renderStatic(empty), emptyInput.getContainer()!);
  });

  it("禁用、只读与 required 状态保持一致", () => {
    const options = { disabled: true, readonly: true, required: true };
    const instance = track(new Input(options));
    expectSameMarkup(Input.renderStatic(options), instance.getContainer()!);
  });
});

describe("InputNumber.renderStatic", () => {
  it("默认结构、值与实例 DOM 一致", () => {
    const options = { value: 5, min: 0, max: 10 };
    const instance = track(new InputNumber(options));
    expectSameMarkup(InputNumber.renderStatic(options), instance.getElement()!);
  });

  it("前缀、后缀、前置与后置内容保持一致", () => {
    const options = {
      value: 1.5,
      precision: 2,
      prefixContent: "¥",
      suffixContent: "元",
      addonBefore: "价格",
      addonAfter: "起",
    };
    const instance = track(new InputNumber(options));
    expectSameMarkup(InputNumber.renderStatic(options), instance.getElement()!);
  });

  it("横向步进与允许清除时保持一致", () => {
    const options = {
      value: 3,
      controlsPosition: "horizontal" as const,
      allowClear: true,
      size: "small" as const,
    };
    const instance = track(new InputNumber(options));
    expectSameMarkup(InputNumber.renderStatic(options), instance.getElement()!);
  });

  it("边界值会禁用对应方向的步进按钮", () => {
    const options = { value: 10, min: 0, max: 10 };
    const instance = track(new InputNumber(options));
    expectSameMarkup(InputNumber.renderStatic(options), instance.getElement()!);
  });
});

describe("Select.renderStatic", () => {
  const ITEMS = [
    { label: "线性渐变", value: "linear" },
    { label: "径向渐变", value: "radial" },
    { label: "锥形渐变", value: "conic", disabled: true },
  ];

  it("空值与实例 DOM 一致", () => {
    const options = { items: ITEMS, placeholder: "请选择" };
    const instance = track(new Select(options));
    expectSameMarkup(Select.renderStatic(options), instance.getElement()!);
  });

  it("选中值、禁用态与透传属性保持一致", () => {
    const options = {
      items: ITEMS,
      value: "radial",
      name: "gradient",
      required: true,
      attrs: { "aria-label": "渐变类型" },
    };
    const instance = track(new Select(options));
    expectSameMarkup(Select.renderStatic(options), instance.getElement()!);
  });

  it("可搜索、加载态与空数据保持一致", () => {
    const filterable = { items: ITEMS, filterable: true, placeholder: "搜索" };
    const selectable = track(new Select(filterable));
    expectSameMarkup(Select.renderStatic(filterable), selectable.getElement()!);

    const loading = { items: [], loading: true, loadingText: "加载中..." };
    const loadingSelect = track(new Select(loading));
    expectSameMarkup(Select.renderStatic(loading), loadingSelect.getElement()!);

    const empty = { items: [], emptyText: "没有数据" };
    const emptySelect = track(new Select(empty));
    expectSameMarkup(Select.renderStatic(empty), emptySelect.getElement()!);
  });

  it("选项文字与占位文字都会被转义", () => {
    const html = Select.renderStatic({
      items: [{ label: "<img src=x>", value: "x" }],
      placeholder: "<script>",
    });
    expect(html).toContain("&lt;img src=x&gt;");
    expect(html).toContain("&lt;script&gt;");
  });
});

describe("Checkbox.renderStatic", () => {
  it("默认状态与实例 DOM 一致", () => {
    const options = { label: "同意协议" };
    const instance = track(new Checkbox(options));
    expectSameMarkup(Checkbox.renderStatic(options), instance.getElement()!);
  });

  it("选中、半选与禁用状态保持一致", () => {
    const checked = { checked: true, label: "已选中" };
    const checkedBox = track(new Checkbox(checked));
    expectSameMarkup(Checkbox.renderStatic(checked), checkedBox.getElement()!);

    const indeterminate = { indeterminate: true, label: "半选" };
    const indeterminateBox = track(new Checkbox(indeterminate));
    expectSameMarkup(
      Checkbox.renderStatic(indeterminate),
      indeterminateBox.getElement()!
    );

    const disabled = { disabled: true, name: "agree", value: "1" };
    const disabledBox = track(new Checkbox(disabled));
    expectSameMarkup(Checkbox.renderStatic(disabled), disabledBox.getElement()!);
  });
});

describe("SSR 环境", () => {
  it("没有 document 时构造不报错，并仍能输出静态标记", () => {
    // 模拟服务端环境：没有 document
    vi.stubGlobal("document", undefined);

    try {
      const button = new Button({ text: "确定" });
      const input = new Input({ value: "abc" });
      const inputNumber = new InputNumber({ value: 2 });
      const select = new Select({
        items: [{ label: "选项", value: "a" }],
        value: "a",
      });
      const checkbox = new Checkbox({ checked: true, label: "同意" });

      expect(button.getElement()).toBeNull();
      expect(input.getElement()).toBeNull();
      expect(inputNumber.getElement()).toBeNull();
      expect(select.getElement()).toBeNull();
      expect(checkbox.getElement()).toBeNull();

      expect(Button.renderStatic({ text: "确定" })).toContain("确定</button>");
      expect(Input.renderStatic({ value: "abc" })).toContain('value="abc"');
      expect(InputNumber.renderStatic({ value: 2 })).toContain('value="2"');
      expect(
        Select.renderStatic({
          items: [{ label: "选项", value: "a" }],
          value: "a",
        })
      ).toContain("选项");
      expect(
        Checkbox.renderStatic({ checked: true, label: "同意" })
      ).toContain("同意");
    } finally {
      vi.unstubAllGlobals();
    }
  });
});