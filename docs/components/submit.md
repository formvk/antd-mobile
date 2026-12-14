# Submit

提交按钮，基于 antd-mobile `Button`（`color="primary"`、`block`），自动读取 `form.submitting` 作为 loading，并接管表单提交与校验。

<demo react="../demos/submit.tsx" title="提交与 loading" description="异步提交期间按钮自动进入 loading" />

## 何时使用

- 触发表单提交。放在 `Form` / `SchemaForm` 内即可通过 Context 拿到表单实例。

## API

继承 antd-mobile `ButtonProps`，新增：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `onSubmit` | 传入后点击走 `form.submit(onSubmit)`，校验通过才执行 | `(values) => any` |
| `onSubmitSuccess` | 提交成功回调 | `(payload) => void` |
| `onSubmitFailed` | 校验失败回调 | `(feedbacks) => void` |
| `loading` | 手动控制 loading；不传时自动取 `form.submitting` | `boolean` |
| `onClick` | 点击事件，返回 `false` 可阻止提交 | `(e) => boolean \| void` |

## 说明

- 未传 `onSubmit` 时按钮 `type="submit"`，触发 `Form` 的原生提交拦截。
- 传入 `onSubmit` 时 `type="button"`，由组件主动调用 `form.submit`。
