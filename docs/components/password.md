# Password

密码输入框，基于 antd-mobile `Input`，内置明文 / 密文切换按钮，阅读态切换为 `TextInput`。

<demo react="../demos/password.tsx" title="密码显隐" description="visibilityToggle 控制切换按钮" />

## API

继承 antd-mobile `InputProps`（去掉 `type`），新增：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `visibilityToggle` | 是否展示明文 / 密文切换按钮 | `boolean` | `true` |

其余 `placeholder`、`maxLength`、`clearable` 等属性与 `Input` 一致，通过 `componentProps` 传入。
