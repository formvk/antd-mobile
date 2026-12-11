# Checkbox

多选。`CheckboxGroup` 用于在一组选项中多选，单个 `Checkbox` 用于布尔字段。

<demo react="../demos/checkbox.tsx" title="多选组与布尔勾选" description="组的值为数组" />

## CheckboxGroup

选项通过 Schema 的 `enum` 声明，桥接层映射为 `options` 并渲染成一组 antd-mobile `Checkbox`：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `options` | 选项（一般由 `enum` 自动映射） | `{ label, value, disabled? }[]` |
| `disabled` | 整组禁用 | `boolean` |

值始终为数组（`Array<string | number>`），未选中时为空数组。

## Checkbox（单个）

用于布尔字段，`value` 映射到 `checked`，值为 `boolean`。

## 阅读态

`readPretty` 下渲染为 `TextSelect`（多值模式），按值批量还原选项文案并以标签展示。
