# Picker

滚轮选择器，桥接 antd-mobile `Picker`，通过受控弹层在 `onConfirm` 时写回，替代桌面端的 `Select`。

<demo react="../demos/picker.tsx" title="单列选择" description="columns 配置滚轮列，确认后写回" />

## API

继承 antd-mobile `PickerProps`，通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `columns` | 滚轮列数据，每列为 `{ label, value }[]` | `PickerColumn[]` |
| `placeholder` | 未选择时的占位文案 | `string` |
| `title` | 弹层标题 | `ReactNode` |
| `cascade` | 是否级联列 | `boolean` |

## 值的形态

字段值为数组，每个元素对应一列的选中 `value`。触发区文案按各列选中项以 ` / ` 连接还原。

## 说明

- 弹层显隐由组件内部管理，`visible` / `onCancel` / `onClose` 不作为字段属性透传；需要通过 `componentProps` 覆盖的行为请使用其余 Picker 属性。

## 阅读态

`readPretty` 下按 `columns` 还原文案，空值展示占位符。
