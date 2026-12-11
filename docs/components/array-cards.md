# ArrayCards

独立卡片数组，基于 antd-mobile `Card` + `ArrayBase`，每个数组项是一张独立卡片，适合项内字段较多、需要明显分隔的场景。

<demo react="../demos/array-cards.tsx" title="卡片数组" description="序号、复制与删除" />

## API

继承 antd-mobile `CardProps`，新增：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `itemSchemaMode` | 元组模式 schema 取用策略 | `'first' \| 'loop'` | `'first'` |
| `renderTitle` | 自定义卡片标题 | `ArrayTitleRender` | 字段 title |

## 说明

- 卡片标题区会渲染数组项内的 `Index` 组件，正文渲染其余字段。
- 空数组时展示 antd-mobile `Empty` 占位。
- 操作组件（`Copy` / `Remove` / `MoveUp` / `MoveDown`）放在数组项 schema 内。
