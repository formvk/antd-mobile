# FormLayout

表单级布局容器，通过 Context 向内部全部 `FormItem` 与 `Space` 下发布局配置。字段级同名 props 优先级更高，可单独覆盖。

<demo react="../demos/form-layout.tsx" title="垂直 + 内嵌卡片布局" description="vertical / inset / bordered / colon 组合" />

## 何时使用

- 需要统一控制整张表单的标签位置、内嵌卡片形态与边框时。
- 希望避免在每个字段上重复写布局 props 时。

## API

在 Schema 中通过 `componentProps` 传入：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `layout` | 标签位置 | `'horizontal' \| 'vertical'` | `horizontal` |
| `labelWidth` | 水平布局下的标签宽度 | `number \| string` | - |
| `labelAlign` | 标签对齐 | `'left' \| 'right'` | - |
| `colon` | 标签后是否显示冒号 | `boolean` | `false` |
| `size` | 控件尺寸，透传给支持的 antd-mobile 组件 | `'small' \| 'middle' \| 'large'` | - |
| `inset` | 卡片内嵌（圆角留白）布局 | `boolean` | `false` |
| `bordered` | 是否展示字段分隔边框 | `boolean` | `false` |
| `spaceGap` | 下发给内部 `Space` 的间距（px） | `number` | - |

## 优先级

显式传入的字段级 props（`FormItem.decoratorProps`）优先级最高，其次才是 `FormLayout` 下发的上下文值。
