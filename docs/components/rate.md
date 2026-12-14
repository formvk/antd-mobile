# Rate

评分，桥接 antd-mobile `Rate`。

<demo react="../demos/rate.tsx" title="评分" description="allowHalf 支持半星" />

## API

继承 antd-mobile `RateProps`，通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `count` | 星星总数 | `number` |
| `allowHalf` | 是否允许半星 | `boolean` |
| `readOnly` | 是否只读 | `boolean` |
| `disabled` | 是否禁用（桥接层映射为 `readOnly`） | `boolean` |
| `character` | 自定义字符 | `ReactNode` |

## 桥接差异

antd-mobile `Rate` 没有 `disabled`，只有 `readOnly`。桥接层把字段 pattern 为 `disabled` 的状态、以及业务显式传入的 `disabled` 都映射到 `readOnly`，同时保留业务显式传入的 `readOnly`，因此禁用 / 只读模式下不可交互，业务侧无需自行处理。

## 阅读态

`readPretty` 下渲染为 `TextRate`，以分值文本展示。
