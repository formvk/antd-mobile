# TextArea

多行文本输入，桥接 antd-mobile `TextArea`。值在非空时统一转为字符串，阅读态切换为 `TextInput` 纯文本。

<demo react="../demos/text-area.tsx" title="多行输入" description="行数、最大长度与字数统计" />

## API

继承 antd-mobile `TextAreaProps`，常用属性通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `rows` | 可见行数 | `number` |
| `maxLength` | 最大字数 | `number` |
| `showCount` | 是否展示字数统计 | `boolean` |
| `placeholder` | 占位提示 | `string` |
| `autoSize` | 自适应高度 | `boolean \| { minRows, maxRows }` |

## 阅读态

`readPretty` 下渲染为 `TextInput`，空值展示 `Form` 下发的占位符。
