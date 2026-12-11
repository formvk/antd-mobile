# PopupForm 弹层表单

底部弹层表单，把桌面端的 `ModalForm` / `DrawerForm` 合并为移动端单一的底部弹出形态。UI 与状态分离：显隐、表单实例与提交由 `@formvk/models` 的 `PopupModel` 管理，`PopupForm` 只负责渲染。

<demo react="../demos/popup.tsx" title="底部弹层表单" description="PopupModel 控制显隐，提交成功后自动关闭" />

## PopupModel

```ts
const popup = new PopupModel<FormValues>(
  async values => {
    await save(values)
    // 返回 false 可阻止自动关闭
  },
  { /* 可选：IFormProps，如 initialValues / validateFirst */ }
)

popup.open(values?, initialValues?) // 打开并可用传入值重建 form
popup.close() // 关闭
await popup.onSubmit() // 触发提交，成功后自动关闭
```

| 成员 | 说明 |
| --- | --- |
| `visible` | 当前是否可见（响应式） |
| `form` | 内部维护的表单实例 |
| `open(values?, initialValues?)` | 打开，可用值重建表单 |
| `close()` | 关闭 |
| `onSubmit()` | 提交，成功后自动关闭 |

## PopupForm API

继承 antd-mobile `PopupProps`（去掉 `visible` / `onClose`）与 `SchemaFormProps`（去掉 `form` 等），新增：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `popup` | `PopupModel` 实例 | `PopupModel` | - |
| `position` | 弹出方向 | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'` |
| `okText` / `cancelText` | 确定 / 取消文案 | `ReactNode` | `确定` / `取消` |
| `onOk` | 点击确定的前置钩子，返回 `false` 阻止提交 | `() => boolean \| void \| Promise<...>` | - |
| `onCancel` | 点击取消 / 遮罩的前置钩子，返回 `false` 阻止关闭 | 同上 | - |

## 说明

- 弹层 `destroyOnClose`，关闭后内容销毁，下次打开重新挂载。
- 确定按钮的 loading 自动取 `popup.form.submitting`。
