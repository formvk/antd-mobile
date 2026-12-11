# Radio

单选。`RadioGroup` 用于在一组选项中单选，单个 `Radio` 用于布尔字段。

<demo react="../demos/radio.tsx" title="单选组与布尔单选" description="选项来自 schema enum" />

## RadioGroup

选项通过 Schema 的 `enum` 声明，桥接层映射为 `options` 并渲染成一组 antd-mobile `Radio`：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `options` | 选项（一般由 `enum` 自动映射，无需手写） | `{ label, value, disabled? }[]` |
| `disabled` | 整组禁用 | `boolean` |

值为选中项的 `value`（标量）。

## Radio（单个）

用于布尔字段，桥接层把字段 `value` 映射到 `checked`，值为 `boolean`。

## 阅读态

`readPretty` 下渲染为 `TextSelect`，按值还原选项文案。
