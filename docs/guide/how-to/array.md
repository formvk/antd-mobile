# 数组字段操作

移动端数组组件都建立在 `ArrayBase` 上下文之上，增删、复制、上移下移由 `Addition` / `Remove` / `Copy` / `MoveUp` / `MoveDown` 等操作组件派发，字段数组本身由内核维护。

移动端提供四种形态：`ArrayItems`（卡片列表）、`ArrayTabs`（标签页）、`ArrayCards`（独立卡片）、`ArrayCollapse`（折叠面板），不提供桌面宽表格形态。

## 基本结构

数组字段的值是数组，`items` 描述每一项的 schema，对象数组用 `f.Object` 包裹：

```tsx
const schema = createSchema({
  users: f.ArrayItems(
    f.Object({
      name: f.Input({ title: '姓名', required: true }),
      email: f.Input({ title: '邮箱' }),
      remove: f.Remove(),
    }),
    {
      properties: {
        add: f.Addition({ componentProps: { children: '新增成员' } }),
      },
    }
  ),
})
```

## 原始值数组

非对象数组（如标签）直接把单个字段作为 `items`：

```tsx
const schema = createSchema({
  tags: f.ArrayItems(f.Input({ placeholder: '输入标签' }), {
    properties: { add: f.Addition({ componentProps: { children: '添加标签' } }) },
  }),
})
```

## 复制与排序

在数组项内放入 `Copy` / `MoveUp` / `MoveDown`，并可用 `Index` 展示序号：

```tsx
const schema = createSchema({
  users: f.ArrayCards(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '姓名' }),
      ops: f.FormItem({
        properties: {
          up: f.MoveUp(),
          down: f.MoveDown(),
          copy: f.Copy(),
          remove: f.Remove(),
        },
      }),
    })
  ),
})
```

## 新增方式

`Addition` 默认 `push` 到末尾，设置 `method: 'unshift'` 可插入到开头；`defaultValue` 自定义新增项的初始值：

```tsx
f.Addition({ componentProps: { children: '插入到开头', method: 'unshift', defaultValue: { name: '新成员' } } })
```

## 元组模式（items 为数组）

当 `items` 是 schema 数组（元组）时，超出元组长度的索引按 `itemSchemaMode` 取用 schema：

- `first`（默认）：回退到第一项 schema。
- `loop`：按索引循环取用。

```tsx
f.ArrayItems([f.Input({ title: '第一项' }), f.Switch({ title: '后续项' })], {
  componentProps: { itemSchemaMode: 'loop' },
})
```
