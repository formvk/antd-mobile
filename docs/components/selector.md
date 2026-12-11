# Selector

平铺选择器，桥接 antd-mobile `Selector`，适合选项较少、可一屏展示的选择场景，可单选或多选。

<demo react="../demos/selector.tsx" title="单选与多选" description="multiple 控制多选，columns 控制列数" />

## API

选项通过 Schema 的 `enum` 声明，其余通过 `componentProps` 传入：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `multiple` | 是否多选 | `boolean` | `false` |
| `columns` | 列数 | `number \| number[]` | - |
| `showCheckMark` | 是否展示勾选标记 | `boolean` | `true` |
| `disabled` | 是否禁用 | `boolean` | `false` |

## 值的处理

- 多选（`multiple`）：字段值为数组。
- 单选（默认）：antd-mobile Selector 内部要求数组值，桥接层在标量与单元素数组之间自动转换，字段上始终是标量，空值为 `null`。

## 阅读态

`readPretty` 下渲染为 `TextSelect`。
