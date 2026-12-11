# Search

搜索框，桥接 antd-mobile `SearchBar`，值在非空时转为字符串，阅读态切换为 `TextInput`。

<demo react="../demos/search.tsx" title="搜索框" description="占位提示与取消按钮" />

## API

继承 antd-mobile `SearchBarProps`，常用属性通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `placeholder` | 占位提示 | `string` |
| `showCancelButton` | 是否展示取消按钮 | `boolean \| ((focus) => ReactNode)` |
| `maxLength` | 最大字数 | `number` |
| `clearable` | 是否可清空 | `boolean` |

## 阅读态

`readPretty` 下渲染为 `TextInput`。
