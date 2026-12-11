# TimePicker

时间选择器，基于 antd-mobile `DatePicker` 封装，固定使用时间精度（`hour` / `minute` / `second`）。

<demo react="../demos/time-picker.tsx" title="时间选择" description="precision=minute，format 写回字符串" />

## API

与 [DatePicker](./date-picker) 基本一致，区别在于：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `precision` | 时间精度 | `'hour' \| 'minute' \| 'second'` | `'minute'` |
| `format` | 声明后写回格式化字符串，否则写回 `Date` | `string` | 按精度取 `HH:mm` 等 |

## 说明

`TimePicker` 不引入独立的时间滚轮组件，而是复用 `DatePicker` 的 `precision` 能力，仅把精度限定在时间维度，显示与写回逻辑与 `DatePicker` 保持一致。
