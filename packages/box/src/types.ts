import type ewColorPickerBoxPlugin from ".";

/** 色块渲染参数 / Swatch rendering props */
export interface BoxProps {
  width?: string | number;
  height?: string | number;
  defaultColor: string;
  container: HTMLElement;
  boxNoColorIcon: string;
  boxHasColorIcon: string;
  onClick: (v: InstanceType<typeof ewColorPickerBoxPlugin>) => void;
  disabled?: boolean;
  readonly?: boolean;
  className?: string;
  style?: string | Record<string, string>;
  onMouseEnter?: (v: InstanceType<typeof ewColorPickerBoxPlugin>) => void;
  onMouseLeave?: (v: InstanceType<typeof ewColorPickerBoxPlugin>) => void;
}

export type PartialBoxProps = Partial<BoxProps>;

export type ewColorPickerBoxPluginOptions = PartialBoxProps;

/** 盒子尺寸：预设字符串 / 像素数值 / 宽高对象 / Box size: a preset string, a pixel number or a width/height object */
export type BoxSize =
  | number
  | string
  | { width?: number | string; height?: number | string };
