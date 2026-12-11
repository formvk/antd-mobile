# Text 阅读态

一组纯文本阅读态组件，由各字段通过 `mapReadPretty` 自动绑定。把表单或字段切到 `readPretty` 模式后，控件自动换成对应的 `Text*`，无需为详情页另写组件。

<demo react="../demos/preview-text.tsx" title="整表阅读态" description="不同控件切换为对应文本，空值展示占位符" />

## 组件清单

| 阅读态组件 | 适用编辑态 | 展示方式 |
| --- | --- | --- |
| `Text` / `TextInput` | Input / TextArea / Search / Password / OTP / Stepper | 纯文本 |
| `TextSelect` | Selector / RadioGroup / CheckboxGroup / Segmented | 按值还原文案，多值以 `Tag` 展示 |
| `TextTreeSelect` | TreeSelect | 树形 options 扁平化后还原 |
| `TextSlider` | Slider | 区间用 `~` 连接 |
| `TextSwitch` | Switch | 布尔文案 |
| `TextRate` | Rate | 分值文本 |
| `TextDatePicker` | DatePicker / TimePicker | 按 `format` 格式化 |
| `TextImageUploader` | ImageUploader | 缩略图列表 |

## 选项还原

`TextSelect` / `TextTreeSelect` 优先读取字段 `dataSource`（即 Schema `enum`）按值查找 `label`，找不到时回退展示原始值，保证阅读态与编辑态共用同一份选项。

## 空值占位

通过 `Form` / `SchemaForm` 的 `previewTextPlaceholder` 经 Context 下发，空值时统一展示，避免详情页排版塌陷。

## 通用 API

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `value` | 字段值，由桥接层注入 | `any` |
| `options` / `dataSource` | 选项数据（一般自动取字段 `dataSource`） | 选项数组 |
| `multiple` | 是否按多值（标签）渲染 | `boolean` |
| `fieldNames` | 自定义 `label` / `value` / `children` 字段名 | `object` |
