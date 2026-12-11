# Schema 参考

Schema 是一份描述字段、装饰器、布局与联动的纯数据结构，由 `createSchema` 创建、`f` 构造器辅助生成。字段不再带 `x-` 前缀，使用 `component`、`decorator`、`componentProps`、`reactions` 等字段。

## 常用字段

| 字段 | 说明 |
| --- | --- |
| `type` | 数据类型：`string` / `number` / `boolean` / `array` / `object` / `void` |
| `title` | 字段标题，`FormItem` 默认读取并渲染为 label |
| `required` | 是否必填 |
| `validator` | 校验器：内置格式字符串、函数或异步函数 |
| `enum` | 选项数据，映射到字段 `dataSource`，供选择器类控件消费 |
| `component` / `componentProps` | 渲染组件及其 props |
| `decorator` / `decoratorProps` | 装饰器（默认 `FormItem`）及其 props |
| `reactions` | 联动声明 |
| `pattern` | 字段模式：`editable` / `disabled` / `readPretty` / `readOnly` |
| `display` | 展示状态：`visible` / `hidden` / `none` |
| `properties` | 子字段集合 |

## componentProps 与表达式

组件专属属性写在 `componentProps`，支持 `{{ }}` 表达式，作用域内可访问 `$self`、`$form`、`$values` 等：

```tsx
f.Input({
  title: '备注',
  componentProps: {
    disabled: '{{ $values.lock }}',
    placeholder: '请输入',
  },
})
```

## 选择器的数据来源

- 通过 `enum` 声明时，内核写入字段 `dataSource`，`Selector` / `RadioGroup` / `CheckboxGroup` / `Segmented` / `TreeSelect` 经 `mapProps({ dataSource: 'options' })` 自动消费。
- `Picker` 的滚轮列通过 `componentProps.columns` 传入；`Cascader` 的树形数据通过 `componentProps.options` 传入。

```tsx
f.Selector({
  title: '渠道',
  enum: [
    { label: 'App', value: 'app' },
    { label: 'Web', value: 'web' },
  ],
})

f.Picker({
  title: '城市',
  componentProps: {
    columns: [[{ label: '北京', value: 'bj' }, { label: '上海', value: 'sh' }]],
  },
})
```

## 表达式安全

直接读取 Schema 上的配置（如 `componentProps`、`title`）时，需先判断该配置是否为未编译的 `{{ }}` 表达式，避免把表达式字符串当字面量透传给底层组件。优先复用内核提供的 `schema.get` 取值，而不是自研过滤逻辑。

## 作用域变量约定

内置作用域变量以 `$` 开头：`$self`、`$form`、`$values`、`$record`、`$records`、`$index`、`$props`、`$effect`、`$memo`、`$observable`。自定义变量同样以 `$` 开头，且不得与内置变量重名。
