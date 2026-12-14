# DatePicker

日期选择器，桥接 antd-mobile `DatePicker`，支持字符串快照与原生 `Date` 两种存储方式。

<demo react="../demos/date-picker.tsx" title="日期选择" description="format 声明后写回格式化字符串" />

## API

继承 antd-mobile `DatePickerProps`，新增 / 常用：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `precision` | 精度：`year` / `month` / `day` / `hour` / `minute` / `second` | `string` |
| `format` | **声明后写回表单的是格式化字符串；不声明则写回原生 `Date`** | `string` |
| `min` / `max` | 可选范围 | `Date` |
| `placeholder` | 占位文案 | `string` |

## 字符串快照

内部用 `dayjsable` 解析字段值，因此字符串（如 `"2026-01-01"`）与 `Date` 都能正确回显。显示格式缺省时按 `precision` 自动选择（`day` → `YYYY-MM-DD`）。

## 说明

- 弹层显隐由组件内部管理，`visible` / `onCancel` / `onClose` 不作为字段属性透传。

## 阅读态

`readPretty` 下按 `format`（或精度默认格式）格式化展示。
