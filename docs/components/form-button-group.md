# FormButtonGroup

底部操作按钮行，让子按钮等宽排列，常用于放置 `Submit` / `Reset`。

<demo react="../demos/form-button-group.tsx" title="按钮组" description="提交与重置等宽排列" />

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `className` | 类名 | `string` | - |
| `style` | 内联样式 | `CSSProperties` | - |

子元素通常为 [Submit](./submit) 与 [Reset](./reset)，间距与宽度由组件内部样式统一控制。
