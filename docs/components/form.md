# Form

表单容器，提供 `FormProvider` 上下文并接管原生 `submit`，配合 `createForm` 创建的表单实例工作。`SchemaForm` 已内置 `Form`，多数场景无需单独使用。

<demo react="../demos/form.tsx" title="基础表单" description="提交拦截、校验失败滚动到首个错误、阅读态占位" />

## 何时使用

- 需要手写 `SchemaField` 布局、或在表单中混合非 Schema 内容时。
- 需要统一处理提交成功 / 失败回调、空值占位时。

## API

继承 antd-mobile 容器的基础 HTML 属性，新增：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `form` | `createForm` 创建的表单实例 | `Form` | - |
| `component` | 渲染的标签或组件 | `ElementType` | `form` |
| `onAutoSubmit` | 原生提交且校验通过后的回调 | `(values) => any` | - |
| `onAutoSubmitFailed` | 提交校验失败回调 | `(feedbacks) => void` | - |
| `scrollToFirstError` | 校验失败时滚动到第一个错误字段 | `boolean` | `false` |
| `previewTextPlaceholder` | 阅读态空值占位，经 Context 下发 | `ReactNode` | - |

## 说明

- `Form` 会拦截原生 `submit` 并调用 `form.submit`，避免页面刷新。
- 错误定位依赖字段上的 `data-formvk-help` 稳定标记，不依赖动态类名。
- `Form` 本身没有 `layout` 属性，布局请使用 [FormLayout](./form-layout)。
