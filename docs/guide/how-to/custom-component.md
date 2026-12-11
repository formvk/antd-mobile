# 接入自定义组件

当内置控件不满足需求时，用与内置组件相同的 `connect / mapProps / mapReadPretty` 契约把业务组件桥接进 Schema 体系。

## 约定优先

只要业务组件遵循 `value` + `onChange` 协议，`connect` 会自动注入字段值与变更事件，无需任何额外映射：

```tsx
import { connect } from '@formvk/react'

interface MyInputProps {
  value?: string
  onChange?: (value: string) => void
}

const MyInput = (props: MyInputProps) => <input value={props.value ?? ''} onChange={e => props.onChange?.(e.target.value)} />

export const MyField = connect(MyInput)
```

## mapProps 适配非标准 props

当组件 props 与字段协议不一致时才需要映射。例如 antd-mobile `Switch` 用 `checked` 表达布尔值：

```tsx
import { connect, mapProps } from '@formvk/react'

export const Switch = connect(
  AmSwitch,
  mapProps(
    { value: 'checked' },
    props => {
      delete props.value
      return { ...props }
    }
  )
)
```

把 Schema 的 `enum`（字段 `dataSource`）映射到组件的 `options`：

```tsx
export const Segmented = connect(AmSegmented, mapProps({ dataSource: 'options' }))
```

## mapReadPretty 阅读态

第三个参数绑定阅读态组件，表单切换到 `readPretty` 时自动生效：

```tsx
import { connect, mapReadPretty } from '@formvk/react'
import { TextInput } from '@formvk/antd-mobile'

export const MyField = connect(MyInput, mapReadPretty(TextInput))
```

## 注册到 Schema

把自定义组件放进自己的 `createSchemaOptions` 注册表，或与内置命名空间合并：

```tsx
import { createSchemaOptions } from '@formvk/react'
import { arrayComponents, fieldComponents, voidComponents } from '@formvk/antd-mobile'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { ...fieldComponents, MyField },
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})
```

::: tip 保持 UI 与逻辑解耦
自定义组件只负责展示与回传值，校验、显隐、联动等逻辑统一写在 Schema 的 `validator` / `reactions` 上，不要在组件内手动 `setFeedback` 或清错。
:::
