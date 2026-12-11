# Stepper

数字步进器，桥接 antd-mobile `Stepper`，用于在一定范围内加减数值，替代桌面端的 `InputNumber`。

<demo react="../demos/stepper.tsx" title="数量步进" description="min / max / step 配置" />

## API

继承 antd-mobile `StepperProps`，通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `min` / `max` | 最小 / 最大值 | `number` |
| `step` | 步长 | `number` |
| `digits` | 保留小数位 | `number` |
| `allowEmpty` | 是否允许为空 | `boolean` |
| `inputReadOnly` | 输入框是否只读（仅按钮调节） | `boolean` |

## 阅读态

`readPretty` 下渲染为 `TextInput`，直接展示数值。
