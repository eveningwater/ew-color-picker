import { ApplyOrder, extend, getPrefix, isArray, isFunction, isString, insertNode, $ } from "@ew-color-picker/utils";
import Checkbox from "./checkbox";
import type { CheckboxOptions } from "./checkbox";
import ewColorPicker from "@ew-color-picker/core";

export interface CheckboxPluginOptions {
  /** 默认 true，仅在提供了 checkboxLabel 时才渲染 / Defaults to true; renders only when checkboxLabel is provided */
  showCheckbox?: boolean;
  checkboxLabel?: string;
  checkboxChecked?: boolean;
  checkboxIndeterminate?: boolean;
  checkboxIndeterminateIcon?: string | HTMLElement;
  checkboxDisabled?: boolean;
  onCheckboxChange?: (checked: boolean) => void;
}

export class ewColorPickerCheckboxPlugin {
  static pluginName = "ewColorPickerCheckbox";
  static applyOrder = ApplyOrder.Post;

  options: CheckboxPluginOptions & Record<string, any> = {};
  private instance: Checkbox | null = null;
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

  // 热更新：label / checked / disabled 走实例 setter，不销毁重建
  updateOptions(changedKeys: string[] = []) {
    this.handleOptions();

    const label = this.options.checkboxLabel;
    const shouldRender =
      this.options.showCheckbox !== false &&
      isString(label) &&
      label !== "";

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

    if (changedKeys.includes("checkboxLabel")) {
      this.instance.setLabel(label as string);
    }
    if (changedKeys.includes("checkboxChecked")) {
      this.instance.setChecked(this.options.checkboxChecked === true, false);
    }
    if (changedKeys.includes("checkboxIndeterminate")) {
      this.instance.setIndeterminate(
        this.options.checkboxIndeterminate === true
      );
    }
    if (changedKeys.includes("checkboxDisabled")) {
      this.instance.setDisabled(this.options.checkboxDisabled === true);
    }
  }

  // 透传半选态，供宿主在表格全选等场景直接调用
  setIndeterminate(value: boolean): void {
    this.options.checkboxIndeterminate = Boolean(value);
    this.instance?.setIndeterminate(Boolean(value));
  }

  run() {
    if (!this.ewColorPicker) return;
    this.removeInstance();

    const label = this.options.checkboxLabel;
    if (
      this.options.showCheckbox === false ||
      !isString(label) ||
      label === ""
    ) {
      return;
    }

    const prefix = getPrefix(this.ewColorPicker);
    const panelContainer = this.ewColorPicker.getMountPoint("panelContainer");
    if (!panelContainer) return;

    this.instance = this.createCheckbox({
      label,
      checked: this.options.checkboxChecked === true,
      indeterminate: this.options.checkboxIndeterminate === true,
      indeterminateIcon: this.options.checkboxIndeterminateIcon,
      disabled: this.options.checkboxDisabled === true,
      prefix,
      onChange: (checked) => {
        if (isFunction(this.options.onCheckboxChange)) {
          this.options.onCheckboxChange(checked);
        }
      },
    });

    const bottomRow = $(
      `.${prefix}color-picker-bottom-row`,
      panelContainer
    ) as HTMLElement | null;
    const checkboxEl = this.instance.getElement();
    if (checkboxEl) {
      insertNode(bottomRow || panelContainer, checkboxEl);
    }
  }

  createCheckbox(options: CheckboxOptions = {}): Checkbox {
    return new Checkbox(options);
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

export { Checkbox };
export type { CheckboxOptions };
export default ewColorPickerCheckboxPlugin;

declare module "@ew-color-picker/core" {
  interface CustomOptions {
    ewColorPickerCheckbox: CheckboxPluginOptions;
  }
}
