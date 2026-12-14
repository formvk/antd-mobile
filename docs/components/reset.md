# Reset

重置按钮，基于 antd-mobile `Button`，点击调用表单实例的 `reset`，把字段恢复到初始值并可选择重新校验。

<demo react="../demos/reset.tsx" title="重置并清空" description="forceClear 时连值一并清空" />

## API

继承 antd-mobile `ButtonProps` 与内核 `IFieldResetOptions`：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `forceClear` | 重置时是否清空值（而不仅是恢复初始值） | `boolean` | `false` |
| `validate` | 重置后是否重新校验 | `boolean` | `false` |
| `onResetValidateSuccess` | 重置后校验成功回调 | `(payload) => void` | - |
| `onResetValidateFailed` | 重置后校验失败回调 | `(feedbacks) => void` | - |
| `onClick` | 点击事件，返回 `false` 可阻止重置 | `(e) => boolean \| void` | - |
