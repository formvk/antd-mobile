# ArrayItems

卡片式数组列表，移动端最常用的数组形态，每项渲染为一张卡片，底部放置新增按钮。

<demo react="../demos/array-items.tsx" title="对象数组" description="对象项 + 新增 / 删除" />

## Schema 结构

- 数组字段用 `f.ArrayItems` 声明，`items` 描述每一项；对象数组用 `f.Object` 包裹。
- 新增按钮 `f.Addition` 放在容器的 `properties` 中，删除等操作放在数组项内。

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `itemSchemaMode` | 元组模式下超出长度的 schema 取用策略 | `'first' \| 'loop'` | `'first'` |
| `onAdd` / `onRemove` / `onCopy` / `onMoveUp` / `onMoveDown` | 数组操作回调 | `(index) => void` | - |

## 元组模式

当 `items` 是 schema 数组时，`itemSchemaMode` 决定索引超出元组长度后如何取用：`first` 回退到第一项，`loop` 按索引循环。
