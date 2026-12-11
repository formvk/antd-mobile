# TreeSelect

树形选择，桥接 antd-mobile `TreeSelect`，选项通过 Schema `enum` 声明（映射到 `options`）。

<demo react="../demos/tree-select.tsx" title="树形多选" description="值恒为 string[]" />

## API

继承 antd-mobile `TreeSelectProps`（`options` 由 `enum` 自动映射，无需在 `componentProps` 重复声明）：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `fieldNames` | 自定义字段名 | `object` |

## 值的形态

antd-mobile `TreeSelect` 的值恒为 `string[]`，即使单选也是单元素数组，使用时需按数组处理。

## 桥接说明

包装层对 `options` 做了空数组兜底，规避 `connect` 泛型对可选 `options` 的不兼容；`enum` 经 `mapProps({ dataSource: 'options' })` 注入。

## 阅读态

`readPretty` 下渲染为 `TextTreeSelect`，把树形 `options` 扁平化后按值还原标签。
