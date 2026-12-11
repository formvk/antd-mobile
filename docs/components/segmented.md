# Segmented

分段控制器，桥接 antd-mobile `Segmented`，用于在少量互斥选项间切换。

<demo react="../demos/segmented.tsx" title="分段选择" description="选项来自 schema enum" />

## API

继承 antd-mobile `SegmentedProps`。选项通过 Schema 的 `enum` 声明，桥接层用 `mapProps({ dataSource: 'options' })` 映射到组件 `options`，因此 **不要在 `componentProps` 里重复写 `options`**。

值为选中项的 `value`（标量）。

## 与桌面版差异

桌面版 antd 的 Segmented 使用 `dataSource`，本包对齐 antd-mobile 的 `options` 命名，转换由桥接层完成，Schema 侧仍统一写 `enum`。

## 阅读态

`readPretty` 下渲染为 `TextSelect`。
