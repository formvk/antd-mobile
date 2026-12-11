# 移动端布局

移动端布局通过 `FormLayout`（表单级上下文）、`FormGrid`（栅格）与容器型布局（`FormTab` / `FormCollapse` / `FormStep`）组织。

## FormLayout 表单级布局

`FormLayout` 通过上下文向全部 `FormItem` 下发布局配置，字段级同名 props 仍可单独覆盖：

```tsx
const schema = createSchema({
  wrapper: f.FormLayout({
    componentProps: { layout: 'vertical', inset: true, bordered: true },
    properties: {
      name: f.Input({ title: '姓名' }),
      phone: f.Input({ title: '手机号' }),
    },
  }),
})
```

| 配置 | 说明 |
| --- | --- |
| `layout` | `horizontal`（标签在左，默认）/ `vertical`（标签在上） |
| `labelWidth` / `labelAlign` | 标签宽度与对齐 |
| `colon` | 标签后是否显示冒号 |
| `inset` | 卡片内嵌（圆角留白）布局 |
| `bordered` | 是否展示分隔边框 |
| `spaceGap` | 下发给 `Space` 的间距 |

## FormGrid 栅格

基于 antd-mobile `Grid`，默认两列，用 `Column` 标记声明每个子项占位列：

```tsx
const schema = createSchema({
  grid: f.FormGrid(
    { componentProps: { columns: 2 } },
    f.Column({ componentProps: { span: 2 }, properties: { title: f.Input({ title: '占两列' }) } }),
    f.Column({ properties: { first: f.Input({ title: '第一列' }) } }),
    f.Column({ properties: { second: f.Input({ title: '第二列' }) } })
  ),
})
```

也可以用 `createFormGrid` 创建受控栅格实例，在运行时通过 `setColumns` 调整列数。

## 容器型布局

- `FormTab` + `TabPane`：标签页分页，配合 `createFormTab` 控制 `activeKey`。
- `FormCollapse` + `CollapsePanel`：折叠面板，配合 `createFormCollapse` 维护展开项。
- `FormStep` + `StepPane`：分步表单，配合 `createFormStep`，`next()` 会先校验当前步再前进。

```tsx
const formTab = createFormTab()

const schema = createSchema({
  tabs: f.FormTab({
    componentProps: { formTab },
    properties: {
      pane1: f.TabPane({ title: '基本信息', properties: { name: f.Input({ title: '姓名' }) } }),
      pane2: f.TabPane({ title: '详细信息', properties: { bio: f.TextArea({ title: '简介' }) } }),
    },
  }),
})
```
