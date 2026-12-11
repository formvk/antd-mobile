# 字段联动

字段联动通过 Schema 的 `reactions` 声明，逻辑由内核统一调度，UI 组件保持纯展示。

## 根据其他字段控制显隐

`$self` 指向当前字段，`$form` 指向表单实例，`$values` 是当前表单值。

```tsx
const schema = createSchema({
  needInvoice: f.Switch({ title: '需要发票' }),
  invoiceTitle: f.Input({
    title: '发票抬头',
    reactions: {
      fulfill: {
        state: {
          display: '{{ $values.needInvoice ? "visible" : "hidden" }}',
        },
      },
    },
  }),
})
```

## 动态修改组件属性

把表达式写到 `componentProps`，例如勾选后才允许编辑：

```tsx
const schema = createSchema({
  lock: f.Switch({ title: '锁定备注' }),
  remark: f.Input({
    title: '备注',
    componentProps: {
      disabled: '{{ $values.lock }}',
    },
  }),
})
```

## 联动选项数据

通过 `enum` 注册的选择器（`Selector` / `RadioGroup` / `CheckboxGroup` / `Segmented`）选项来自字段 `dataSource`，在 `reactions` 中改写即可：

```tsx
const schema = createSchema({
  vip: f.Switch({ title: 'VIP 用户' }),
  level: f.Selector({
    title: '等级',
    reactions: {
      fulfill: {
        run:
          '$self.dataSource = $values.vip ? [{ label: "黄金", value: "gold" }, { label: "铂金", value: "platinum" }] : [{ label: "普通", value: "normal" }]',
      },
    },
  }),
})
```

`Picker` / `Cascader` 的列数据通过 `componentProps.columns` / `componentProps.options` 传入，联动时改写对应的 `componentProps` 表达式即可。

::: tip 表达式作用域
作用域变量统一以 `$` 开头（`$self`、`$form`、`$values`、`$record`、`$index` 等），自定义变量不要与内置变量重名。
:::
