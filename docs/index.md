---
layout: home

hero:
  name: '@formvk/antd-mobile'
  text: 'Schema 驱动的移动端表单'
  tagline: 基于 Formvk 内核与 Ant Design Mobile v5 的移动端组件桥接层
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/quick-start
    - theme: alt
      text: 组件总览
      link: /components/

features:
  - title: Schema 驱动
    details: 用一份 Schema 描述字段、布局与联动，字段状态、校验与生命周期由 Formvk 内核统一管理。
  - title: 移动端组件桥接
    details: 覆盖基础字段、选择器、日期级联、数组组件与底部弹层表单，行为与桌面版 @formvk/antd 契约对齐。
  - title: Less 样式 + 可定制前缀
    details: 样式用 Less 编写，同时提供 less 源码与编译后的 style.css，前缀可通过 Less 变量与 setPrefixCls 自定义。
  - title: TypeScript
    details: 完整类型声明；Schema 支持 createSchema + f 构建，并自动推导组件与布局属性。
---

## 最小示例

开始前请先完成[安装](/guide/install)。

```tsx
import { Form, Submit } from '@formvk/antd-mobile'
import { SchemaField, createForm, createSchema } from '@formvk/react'

import { OptionsProvider, f } from './form-components'

const form = createForm()

const schema = createSchema({
  username: f.Input({ title: '用户名' }),
})

// OptionsProvider 在应用最外层注入一次即可
export default () => (
  <OptionsProvider>
    <Form form={form}>
      <SchemaField schema={schema} />
      <Submit onSubmit={values => console.log(values)}>提交</Submit>
    </Form>
  </OptionsProvider>
)
```
