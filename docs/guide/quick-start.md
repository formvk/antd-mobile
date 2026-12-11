# 快速开始

一个完整的表单由四部分组成：表单实例（`createForm`）、Schema 选项工厂（`createSchemaOptions`）、Schema（`createSchema` + `f`）与渲染容器。

## 1. 创建表单实例

```tsx
import { createForm } from '@formvk/react'

const form = createForm({
  values: {
    username: 'alice',
  },
})
```

## 2. 注册组件并创建 Schema 选项

组件库只导出组件与分类映射，`OptionsProvider` 与 `f` 由业务侧调用一次 `createSchemaOptions` 创建，建议收敛到应用入口统一导出（如 `src/form-components.tsx`）：

```tsx
import { arrayComponents, fieldComponents, voidComponents } from '@formvk/antd-mobile'
import { createSchemaOptions } from '@formvk/react'

export const { OptionsProvider, fragment: f } = createSchemaOptions({
  // 字段组件（Input / Select 等）
  components: fieldComponents,
  // 布局 / 装饰器组件（type: 'void'）
  voidComponents,
  // 数组组件（ArrayItems / ArrayTable 等）
  arrayComponents,
  // 声明了 title 且未显式指定 decorator 时，自动补 FormItem
  defaultDecorator: 'FormItem',
})
```

::: tip 应用级注入一次
`OptionsProvider` 是应用级上下文，只需在应用最外层（如根组件、路由布局）注入一次。内部的 `Form`、`SchemaField` 以及 `SchemaForm` / `PopupForm` 等容器都会自动继承，不需要在每个表单里重复包裹。
:::

## 3. 使用 f 描述 Schema

`f` 由注册表推导而来：注册了 `Input` 就有 `f.Input`，注册了 `ArrayItems` 就有 `f.ArrayItems`。字段的选择项通过 `enum` 声明，会自动映射到对应控件的 `options` / `columns`。

```tsx
import { createSchema } from '@formvk/react'

import { f } from './form-components'

const schema = createSchema({
  username: f.Input({ title: '用户名' }),
  channel: f.Selector({
    title: '渠道',
    enum: [
      { label: 'App', value: 'app' },
      { label: 'Web', value: 'web' },
    ],
  }),
})
```

## 4. 渲染表单

```tsx
import { Form, Reset, Submit } from '@formvk/antd-mobile'
import { SchemaField, createForm } from '@formvk/react'

import { OptionsProvider } from './form-components'

const form = createForm()

// 应用顶层注入一次，内部所有表单共用
export default () => (
  <OptionsProvider>
    <Form form={form}>
      <SchemaField schema={schema} />
      <Submit onSubmit={values => console.log(values)}>提交</Submit>
      <Reset>重置</Reset>
    </Form>
  </OptionsProvider>
)
```

<demo react="../demos/basic-form.tsx" title="完整示例" description="修改字段后点击提交，可在控制台查看表单收集到的值" />

## 5. 更简洁的 SchemaForm

`SchemaForm` 内部已组合 `Form + SchemaField`，适合不需要自定义表单结构的场景：

```tsx
import { SchemaForm } from '@formvk/antd-mobile'

<SchemaForm form={form} schema={schema} />
```

## 下一步

- [字段联动](/guide/how-to/linkage)：根据其他字段的值控制显隐与组件属性
- [表单校验](/guide/how-to/validation)：必填、内置格式与自定义校验器
- [数组字段操作](/guide/how-to/array)：增删、复制与四种移动端数组形态
- [移动端布局](/guide/how-to/layout)：FormLayout、FormGrid 与容器型布局
- [阅读态与详情页](/guide/how-to/read-pretty)：一键切换只读展示
