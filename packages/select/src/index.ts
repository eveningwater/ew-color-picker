import { ApplyOrder, extend, getPrefix, isArray, isFunction, insertNode, $ } from "@ew-color-picker/utils";
import Select from "./select";
import type { SelectOptions, SelectOption } from "./select";
import ewColorPicker from "@ew-color-picker/core";

export interface SelectPluginOptions {
  /** 默认 true，仅在提供了 selectItems 时才渲染 / Defaults to true; renders only when selectItems is provided */
  showSelect?: boolean;
  selectItems?: SelectOption[];
  selectValue?: string | number;
  selectPlaceholder?: string;
  /** 默认 true，选中值后显示清空图标 / Defaults to true; shows a clear icon once a value is selected */
  selectClearable?: boolean;
  /** 默认 true，文字被截断时悬浮展示完整内容 / Defaults to true; shows the full text in a tooltip when truncated */
  selectTooltip?: boolean;
  onSelectChange?: (value: string | number, option: SelectOption) => void;
  onSelectClear?: () => void;
}

export class ewColorPickerSelectPlugin {
  static pluginName = "ewColorPickerSelect";
  static applyOrder = ApplyOrder.Post;

  options: SelectPluginOptions & Record<string, any> = {};
  private instance: Select | null = null;
  private ewColorPicker: ewColorPicker | null;

  constructor(ewColorPicker: ewColorPicker) {
    this.ewColorPicker = ewColorPicker;
    this.handleOptions();
    this.run();
  }

  install(ewColorPicker: ewColorPicker) {
    this.ewColorPicker = ewColorPicker;
    this.handleOptions();
    this.run();
  }

  handleOptions() {
    const options = this.ewColorPicker?.options;
    if (options) {
      this.options = extend({}, this.options, options);
    }
  }

  // 热更新：items / value / placeholder / clearable / tooltip / disabled 走 setter
  updateOptions(changedKeys: string[] = []) {
    this.handleOptions();

    const items = this.options.selectItems;
    const shouldRender =
      this.options.showSelect !== false &&
      isArray(items) &&
      items.length > 0;

    if (!shouldRender) {
      this.removeInstance();
      return;
    }
    if (!this.instance) {
      this.run();
      return;
    }
    // 直接调用（无变更键）时保持旧的整块重建语义
    if (!isArray(changedKeys) || changedKeys.length === 0) {
      this.run();
      return;
    }

    if (changedKeys.includes("selectItems")) {
      this.instance.setItems(items as SelectOption[]);
    }
    if (changedKeys.includes("selectValue")) {
      this.instance.setValue(this.options.selectValue, false);
    }
    if (changedKeys.includes("selectPlaceholder")) {
      this.instance.setPlaceholder(this.options.selectPlaceholder || "");
    }
    if (changedKeys.includes("selectClearable")) {
      this.instance.setClearable(this.options.selectClearable !== false);
    }
    if (changedKeys.includes("selectTooltip")) {
      this.instance.setTooltipEnabled(this.options.selectTooltip !== false);
    }
    if (changedKeys.includes("disabled")) {
      this.instance.setDisabled(this.options.disabled === true);
    }
  }

  run() {
    if (!this.ewColorPicker) return;
    this.removeInstance();

    const items = this.options.selectItems;
    if (
      this.options.showSelect === false ||
      !isArray(items) ||
      items.length === 0
    ) {
      return;
    }

    const prefix = getPrefix(this.ewColorPicker);
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) return;

    this.instance = this.createSelect({
      items,
      value: this.options.selectValue,
      placeholder: this.options.selectPlaceholder,
      prefix,
      clearable: this.options.selectClearable !== false,
      tooltip: this.options.selectTooltip !== false,
      onChange: (value, option) => {
        if (isFunction(this.options.onSelectChange)) {
          this.options.onSelectChange(value, option);
        }
      },
      onClear: () => {
        if (isFunction(this.options.onSelectClear)) {
          this.options.onSelectClear();
        }
      },
    });

    const bottomRow = $(
      `.${prefix}color-picker-bottom-row`,
      panelContainer
    ) as HTMLElement | null;
    const selectEl = this.instance.getElement();
    if (selectEl) {
      insertNode(bottomRow || panelContainer, selectEl);
    }
  }

  createSelect(options: SelectOptions = {}): Select {
    return new Select(options);
  }

  private removeInstance() {
    if (this.instance) {
      this.instance.destroy();
      this.instance = null;
    }
  }

  destroy() {
    this.removeInstance();
    this.ewColorPicker = null;
  }
}

export { Select };
export type { SelectOptions, SelectOption };
export default ewColorPickerSelectPlugin;
