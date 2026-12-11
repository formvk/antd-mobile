# SchemaForm

最常用的表单容器，内部组合了 [Form](/components/form) 与 `SchemaField`，传入 `createForm` 实例与 Schema 即可渲染，组件由应用层 `OptionsProvider` 提供。

<demo react="../demos/schema-form.tsx" title="SchemaForm 与 scope 注入" description="scope 中的变量可在表达式里访问" />

## API

继承 [Form](/components/form) 的全部属性，新增：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `form` | `createForm` 创建的表单实例 | `Form` |
| `schema` | 表单 Schema | `ISchema` |
| `scope` | 表达式作用域，自定义变量以 `$` 开头且不与内置变量重名 | `Record<string, unknown>` |
| `components` | 自定义组件映射（一般用应用级 `OptionsProvider` 即可） | `SchemaReactComponents` |
| `children` | 追加在 SchemaField 之后的内容（如提交按钮） | `ReactNode` |

## 用法

```tsx
const form = createForm<FormValues>()
;<SchemaForm form={form} schema={schema} scope={{ $placeholder: '请输入' }}>
  <Submit>提交</Submit>
</SchemaForm>
```

## 说明

- `SchemaForm` 已内置 `Form`，无需再手写 `FormProvider` / `SchemaField`。
- 表达式里的自定义作用域变量统一通过 `scope` 注入，保持 Schema 声明静态、不依赖工厂函数重建。
