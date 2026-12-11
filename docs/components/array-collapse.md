# ArrayCollapse

折叠面板数组，基于 antd-mobile `Collapse` + `ArrayBase`，每个数组项是一个可折叠面板，默认展开前若干项，适合数组项多、单屏较长的场景。

<demo react="../demos/array-collapse.tsx" title="折叠数组" description="默认展开前两项，支持排序与删除" />

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `defaultOpenPanelCount` | 初始默认展开的面板数量 | `number` | `5` |
| `accordion` | 是否手风琴模式 | `boolean` | `false` |
| `itemSchemaMode` | 元组模式 schema 取用策略 | `'first' \| 'loop'` | `'first'` |
| `renderTitle` | 自定义面板标题 | `ArrayTitleRender` | 字段 title |

## 说明

- 面板 key 使用数组项的 record key，新增 / 删除时保持展开状态稳定。
- 未手动修改展开状态前，新增数据会按 `defaultOpenPanelCount` 自动展开对应面板。
- 操作组件用法与其他数组形态一致。
