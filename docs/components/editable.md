# Editable

内联可编辑装饰器。字段默认呈现阅读态，点击区域进入编辑态并自动聚焦输入框，点击外部且无校验错误时自动退回阅读态。适合详情页内的少量快速编辑。

<demo react="../demos/editable.tsx" title="内联编辑" description="点击进入编辑，失焦且校验通过后恢复阅读态" />

## 用法

在字段上把装饰器指定为 `Editable`（替代默认的 `FormItem`）：

```tsx
f.Input({ title: '姓名', decorator: 'Editable' })
```

## 行为说明

- 仅当表单 / 父级处于 `editable` 模式时才允许进入编辑；整体为阅读态时始终展示文本。
- 退回阅读态前会检查字段错误，存在校验错误时保持编辑态，避免错误被隐藏。
- 校验状态、说明文案复用 `FormItem` 的 `feedbackStatus` / `feedbackText` / `extra` 渲染。

## 与桌面版的差异

桌面版另有悬浮层编辑的 `EditablePopover`，依赖 hover / 浮层交互，移动端不移植，仅保留内联 `Editable`。
