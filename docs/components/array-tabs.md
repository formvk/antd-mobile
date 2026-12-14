# ArrayTabs

标签页数组，基于 antd-mobile `Tabs` + `ArrayBase`，每个数组项对应一个标签页，项内校验错误数以 `Badge` 展示在标签上。

<demo react="../demos/array-tabs.tsx" title="标签页数组" description="错误数量以 Badge 标记在标签上" />

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `itemSchemaMode` | 元组模式 schema 取用策略 | `'first' \| 'loop'` | `'first'` |
| `renderTitle` | 自定义标签标题 | `ArrayTitleRender` | 字段 title + 序号 |

## 说明

- 标签标题缺省渲染为「字段标题 + 序号」，可用 `renderTitle` 自定义。
- 某项存在校验错误时，对应标签自动展示错误数量的徽标。
- 空数组时不渲染标签页，仅保留新增按钮；新增第一项后自动生成对应的标签页。
- 新增 / 删除等操作组件用法与 [ArrayItems](./array-items) 一致。
