# FormGrid

栅格布局容器，基于 antd-mobile `Grid`，默认两列。子项用 `Column` 标记声明，通过 `span` 控制占位，也可配合 `createFormGrid` 在运行时调整列数。

<demo react="../demos/form-grid.tsx" title="两列栅格与跨列" description="Column 的 span 控制占位，默认两列" />

## 何时使用

- 需要在一行内并排展示多个短字段（如省 / 市、姓 / 名）时。

## FormGrid API

通过 `componentProps` 传入：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `grid` | `createFormGrid` 创建的受控栅格实例 | `IFormGridState` | 内部自建 |
| `columns` | 列数（优先级高于 grid 实例） | `number` | `2` |
| `columnGap` / `rowGap` | 列 / 行间距 | `number \| string` | `8` |

## Column API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 占用列数，对应 `Grid.Item` 的 span | `number` | `1` |
| `gridSpan` | 兼容桌面端命名，等价于 `span` | `number` | - |

## createFormGrid

```ts
const formGrid = createFormGrid({ columns: 2, columnGap: 8, rowGap: 8 })
formGrid.setColumns(3) // 运行时改列数，响应式生效
```
