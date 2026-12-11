# Input

单行文本输入组件，基于 antd-mobile `Input` 封装。`value` / `onChange` 由表单内核自动注入；阅读态自动切换为 `TextInput`。

<demo react="../demos/input.tsx" title="Input 与 TextArea" description="基础输入、清除按钮、字数限制、禁用与多行文本，含 readPretty 阅读态" />

## 何时使用

- 需要录入单行文本，如姓名、标题、简短描述。
- 需要多行文本时使用同包导出的 [TextArea](/components/text-area)。
- 需要密码录入与显隐切换时使用 [Password](/components/password)。

## 属性

继承 antd-mobile [`InputProps`](https://mobile.ant.design/zh/components/input)，未列出的属性原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `value` | `string` | 字段值，由内核注入，无需手动传入 |
| `onChange` | `(value: string) => void` | 值变化回调，由内核注入，回传原始字符串 |
| `clearable` | `boolean` | 是否展示清除按钮 |
| `maxLength` | `number` | 最大输入长度 |
| `placeholder` | `string` | 占位提示 |
| `disabled` | `boolean` | 禁用输入 |

## 阅读态

表单或字段处于 `readPretty` 模式时自动切换为 `TextInput`，以纯文本展示值；空值展示 `Form` 的 `previewTextPlaceholder`。
