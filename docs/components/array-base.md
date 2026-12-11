# ArrayBase

数组上下文基座，`ArrayItems` / `ArrayTabs` / `ArrayCards` / `ArrayCollapse` 都建立在它之上。它通过 Context 向数组项与操作组件提供当前数组字段、schema 与事件回调，一般不直接使用，而是配合具体形态组件。

<demo react="../demos/array-items.tsx" title="数组项与操作" description="ArrayItems 内部即由 ArrayBase 驱动增删改" />

## 操作组件

均为无值组件，放在数组项 schema 或数组容器的 `properties` 中：

| 组件 | 说明 |
| --- | --- |
| `Addition` | 新增一项，`method` 支持 `push`（默认）/ `unshift`，可设 `defaultValue` |
| `Remove` | 删除当前项（默认文案「删除」） |
| `Copy` | 复制当前项，可用 `copyRecord` 自定义复制逻辑 |
| `MoveUp` / `MoveDown` | 上移 / 下移，边界自动禁用 |
| `Index` | 展示从 1 开始的序号 |
| `ArrayBaseItem` | 标记单个数组项，注入 `index` / `record` 上下文 |

## 事件回调

数组容器（如 `ArrayItems`）通过 `componentProps` 接收 `IArrayBaseProps` 回调：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `onAdd` | 新增后触发 | `(index: number) => void` |
| `onRemove` | 删除后触发 | `(index: number) => void` |
| `onCopy` | 复制后触发 | `(index: number) => void` |
| `onMoveUp` / `onMoveDown` | 移动后触发 | `(index: number) => void` |
| `disabled` | 为 `true` 时禁用新增 | `boolean` |

## Hooks

`useArray()` 读取数组上下文（字段、schema、回调），`useIndex()` 读取当前项索引，`useRecord()` 读取当前项数据，供自定义数组操作组件使用。
