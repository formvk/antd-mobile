# OTP

验证码 / 密码格输入，桥接 antd-mobile `PasscodeInput`，`value` 与 `onChange` 均为字符串，直接对接字段协议。

<demo react="../demos/otp.tsx" title="验证码输入" description="6 位分格、格子间距展示" />

## API

即 antd-mobile `PasscodeInputProps`（`IOTPProps`），常用属性通过 `componentProps` 传入：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `length` | 格子数量 | `number` | `6` |
| `seperated` | 格子之间是否展示间距 | `boolean` | `false` |
| `plain` | 是否明文展示 | `boolean` | `false` |
| `error` | 是否错误态 | `boolean` | `false` |

## 阅读态

`readPretty` 下渲染为 `TextInput`。
