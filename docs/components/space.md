# Space

间距容器，封装 antd-mobile `Space`。未显式设置间距时，回退使用 `FormLayout` 下发的 `spaceGap`，其余 props 与 antd-mobile 完全一致。

<demo react="../demos/space.tsx" title="垂直间距" description="通过 --gap 控制子项间距" />

## API

继承 antd-mobile `SpaceProps`：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `direction` | 排列方向 | `'horizontal' \| 'vertical'` | `horizontal` |
| `wrap` | 是否换行 | `boolean` | `false` |
| `block` | 是否占满整行 | `boolean` | `false` |
| `style.--gap` | 间距；缺省时取 `FormLayout.spaceGap` | `string` | - |

## 说明

间距通过 CSS 变量 `--gap` 设置，例如 `style: { '--gap': '16px' }`。
