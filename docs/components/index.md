# 组件总览

`@formvk/antd-mobile` 把 antd-mobile v5 控件桥接到 Formvk 的 Schema 体系，按职责分为四类。包内导出组件与分类映射（`fieldComponents` / `voidComponents` / `arrayComponents`），业务侧用 `createSchemaOptions` 注册后即可通过 `f` 在 Schema 中声明。

## 表单与布局

`Form`、`FormItem`、`FormLayout`、`FormGrid`、`FormButtonGroup`、`Submit`、`Reset`、`Space`，以及容器型布局 `FormTab`、`FormCollapse`、`FormStep`。

## 基础字段

文本录入（`Input` / `TextArea` / `Search` / `Password` / `OTP`）、数值与选择（`Stepper` / `Slider` / `Rate` / `Switch` / `Radio` / `Checkbox` / `Selector` / `Segmented`）、弹层选择（`Picker` / `DatePicker` / `TimePicker` / `Cascader` / `TreeSelect`）、`ImageUploader`、`Editable` 与省略文本 `EllipsisText`。

## 数组组件

基于 `ArrayBase` 的 `ArrayItems`、`ArrayTabs`、`ArrayCards`、`ArrayCollapse`，移动端不提供桌面宽表格形态。

## 阅读态

每个字段都通过 `mapReadPretty` 绑定了对应的 `Text*` 阅读态组件，表单切换到 `readPretty` 时自动生效，详见 [Text 阅读态](/components/preview-text)。
