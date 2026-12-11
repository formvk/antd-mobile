# 阅读态与详情页

每个字段组件都通过 `mapReadPretty` 绑定了对应的纯文本阅读态。把表单或字段切到 `readPretty` 模式，控件自动换成文本展示，无需为详情页单独写一套组件。

## 整表切换

```tsx
const form = createForm({ pattern: 'readPretty', values: { name: 'alice' } })
```

## 单字段切换

在 Schema 上声明 `readPretty`，或运行时通过字段实例切换：

```tsx
const schema = createSchema({
  name: f.Input({ title: '姓名', readPretty: true }),
})

// 运行时
field.setPattern('readPretty')
field.setPattern('editable')
```

## 空值占位

`Form` 的 `previewTextPlaceholder` 统一设置空值占位，阅读态为空时展示该占位符：

```tsx
<Form form={form} previewTextPlaceholder="—">
  <SchemaField schema={schema} />
</Form>
```

## 各控件的阅读态映射

| 编辑态 | 阅读态 | 展示方式 |
| --- | --- | --- |
| `Input` / `TextArea` / `Search` / `Password` / `OTP` / `Stepper` | `TextInput` | 纯文本 |
| `Selector` / `RadioGroup` / `CheckboxGroup` / `Segmented` | `TextSelect` | 按值还原选项文案，多值以 Tag 展示 |
| `TreeSelect` | `TextTreeSelect` | 树形 options 扁平化后还原标签 |
| `DatePicker` / `TimePicker` | `TextDatePicker` 等 | 按 `format` 格式化时间 |
| `Slider` | `TextSlider` | 区间用 `~` 连接 |
| `Switch` | `TextSwitch` | 布尔文案 |
| `Rate` | `TextRate` | 分值文本 |
| `ImageUploader` | `TextImageUploader` | 缩略图列表 |
| `Picker` / `Cascader` | 对应 `Text*` | 按选中路径还原，`/` 连接 |

## Editable 内联编辑

`Editable` 装饰器让字段默认呈现阅读态，点击后就地切换为编辑态，点击外部且无校验错误时自动退回，适合详情页内的少量快速编辑场景。详见 [Editable](/components/editable)。
