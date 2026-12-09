# ew-color-picker

> **即将弃用 / Deprecating soon**
>
> 本包只用于兼容 v1 的包名，后续仅随新版本同步导出、不再新增能力，计划在未来大版本移除，请尽早迁移。
> 新项目请安装 `@ew-color-picker/ew-color-picker`；CDN 改用 `https://unpkg.com/@ew-color-picker/ew-color-picker/dist/index.min.js`。
> This package exists only for the legacy v1 name. It is kept in sync but no longer grows and will be
> removed in a future major release; migrate to `@ew-color-picker/ew-color-picker` (CDN: the aggregate
> package's `dist/index.min.js`).

ew-color-picker v2 的聚合入口包，兼容 v1 的包名。

```bash
npm i ew-color-picker
```

内部等价于安装 `@ew-color-picker/ew-color-picker` 与 `@ew-color-picker/style`。

```ts
import ewColorPicker from "ew-color-picker"
import "@ew-color-picker/style/dist/index.css"
import "@ew-color-picker/style/dist/input-number.css"
```

## UMD 全量引入

包内提供 UMD 全量包，已内置全部插件，可直接通过 script 标签或 CDN 引入：

```html
<link rel="stylesheet" href="https://unpkg.com/@ew-color-picker/style/dist/index.css" />
<script src="https://unpkg.com/ew-color-picker/dist/index.min.js"></script>
<script>
  const picker = new ewColorPicker({
    el: "#app",
    defaultColor: "#4096efff",
  });
</script>
```

也可以从 `node_modules/ew-color-picker/dist/index.min.js` 直接引用本地文件。

文档：https://eveningwater.github.io/ew-color-picker/
