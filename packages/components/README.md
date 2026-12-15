# @formvk/antd-mobile

Formvk 的 Ant Design Mobile v5 组件桥接层，用 Schema 驱动移动端表单开发。

与桌面版 [`@formvk/antd`](../../antd) 共享同一套 `connect / mapProps / mapReadPretty` 桥接契约与 Formvk 内核，差异只在底层控件换成 antd-mobile v5 的移动端组件。

## 特性

- **Schema 驱动**：一份 Schema 描述字段、布局与联动，状态、校验与生命周期由 Formvk 内核统一管理
- **移动端组件桥接**：覆盖基础字段、阅读态、数组组件、布局容器与底部弹层表单
- **应用级一次接入**：业务侧用 `createSchemaOptions` 注册包导出的组件映射，产出的 `OptionsProvider` 与 `f` 构造器在入口注入一次即可
- **Less 样式 + 可定制前缀**：样式用 Less 编写，提供 `style.less` 源码与编译后的 `style.css`，前缀可通过 Less 变量与 `setPrefixCls` 自定义
- **TypeScript**：完整类型声明，`createSchema` + `f` 自动推导组件与布局属性

## 安装

环境要求：React >= 18、antd-mobile ^5.0.0。

```bash
# pnpm
pnpm add @formvk/antd-mobile @formvk/core @formvk/react @formvk/schema antd-mobile react react-dom

# npm
npm install @formvk/antd-mobile @formvk/core @formvk/react @formvk/schema antd-mobile react react-dom
```

表单实例、`SchemaField` 工厂等内核能力由 `@formvk/react` 提供，需与本包一起安装。

## 快速开始

包内只导出组件与分类映射，`OptionsProvider` 与 `f` 需要业务侧调用一次 `createSchemaOptions` 创建（建议放在应用入口统一导出）：

```tsx
import { arrayComponents, fieldComponents, voidComponents } from '@formvk/antd-mobile'
import { createSchemaOptions } from '@formvk/react'

export const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})
```

```tsx
import { Form, Submit } from '@formvk/antd-mobile'
import { createForm, createSchema, SchemaField } from '@formvk/react'

import { OptionsProvider, f } from './form-components'

const form = createForm()

const schema = createSchema({
  username: f.Input({ title: '用户名', required: true }),
  level: f.Segmented({
    title: '优先级',
    enum: [
      { label: '低', value: 'low' },
      { label: '高', value: 'high' },
    ],
  }),
})

// OptionsProvider 只需在应用最外层注入一次，内部所有表单自动继承
export default () => (
  <OptionsProvider>
    <Form form={form}>
      <SchemaField schema={schema} />
      <Submit onSubmit={values => console.log(values)}>提交</Submit>
    </Form>
  </OptionsProvider>
)
```

也可以直接用容器组件 `SchemaForm`，内部已组合 `Form + SchemaField`：

```tsx
import { SchemaForm } from '@formvk/antd-mobile'

;<SchemaForm form={form} schema={schema} />
```

## 组件概览

| 类别            | 导出                                                                                                                                                                                                                               |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 字段组件        | `Input`、`TextArea`、`Search`、`Password`、`OTP`、`Stepper`、`Slider`、`Rate`、`Switch`、`Radio`、`Checkbox`、`Selector`、`Picker`、`DatePicker`、`TimePicker`、`Cascader`、`TreeSelect`、`Segmented`、`ImageUploader`、`Editable` |
| 阅读态          | `Text`、`TextInput`、`TextSelect`、`TextTreeSelect`、`TextDatePicker`、`TextSlider`、`TextSwitch`、`TextImageUploader` 等                                                                                                          |
| 布局 / 装饰组件 | `FormItem`、`FormLayout`、`FormGrid`、`FormTab`、`FormCollapse`、`FormStep`、`Space`，以及结构标记 `TabPane`、`CollapsePanel`、`StepPane`、`Column`                                                                                |
| 数组组件        | `ArrayItems`、`ArrayTabs`、`ArrayCards`、`ArrayCollapse`（基于 `ArrayBase` 的 `Addition`/`Remove`/`Copy`/`MoveUp`/`MoveDown`/`Index` 操作）                                                                                        |
| 表单容器        | `Form`、`SchemaForm`、`Submit`、`Reset`、`FormButtonGroup`                                                                                                                                                                         |
| 弹窗表单        | `PopupForm`（底部弹层，配合 `@formvk/models` 的 `PopupModel`）                                                                                                                                                                     |
| 纯展示          | `EllipsisText`（省略文本）                                                                                                                                                                                                         |

受控实例工厂 `createFormTab` / `createFormCollapse` / `createFormStep` / `createFormGrid` 从包根直接导出，不属于组件映射。

## 与桌面版 @formvk/antd 的差异与缺失对照

移动端交互形态与桌面端不同，本包只移植在移动端有合理对应物的能力。桌面版中依赖表格、悬浮层、复杂编辑器等的组件不做移植，按下表选用移动端替代方案。

### 桌面独有、移动端不提供（C 类）

| 桌面版组件 / 能力          | 移动端处理 | 替代方案 / 说明                                                                 |
| -------------------------- | ---------- | ------------------------------------------------------------------------------- |
| `Select` 下拉选择          | 不移植     | 用 `Picker`（滚轮弹层选择）或 `Selector`（平铺选择），枚举通过 `enum` 注入      |
| `InputNumber` 数字输入     | 不移植     | 用 `Stepper` 步进器，移动端以加减按钮调节数值                                   |
| `Upload` 通用文件上传      | 不移植     | 用 `ImageUploader`，覆盖移动端最常见的图片选择 / 拍照上传场景                   |
| `AutoComplete` 自动补全    | 不提供     | antd-mobile 无对应控件，移动端通常改用 `Picker` / 远程搜索 `Search`             |
| `Mentions` 提及            | 不提供     | antd-mobile 无对应控件                                                          |
| `ColorPicker` 颜色选择     | 不提供     | antd-mobile 无对应控件                                                          |
| `Transfer` 穿梭框          | 不提供     | 多选场景用 `Selector` / `CheckboxGroup` 平铺替代                                |
| `ArrayTable` 表格数组      | 不移植     | 移动端无宽表格形态，用 `ArrayCards` / `ArrayTabs` / `ArrayCollapse` 承载数组项  |
| `SelectTable` 表格选择     | 不移植     | 用 `Picker` / `Selector`                                                        |
| `CrudTable` 容器           | 不提供     | 桌面 CRUD 场景；移动端按需用 `SchemaForm` + `PopupForm` + 列表自行组合          |
| `renders` 表格列渲染器     | 不提供     | 依附于表格场景，阅读态回显由各字段的 `mapReadPretty` 文本组件承担               |
| `ModalForm` / `DrawerForm` | 合并       | 移动端统一为底部弹出的 `PopupForm`（antd-mobile `Popup`），不再区分模态框与抽屉 |

### 移动端独有（桌面版没有）

| 组件            | 说明                                                        |
| --------------- | ----------------------------------------------------------- |
| `Picker`        | 滚轮弹层选择，对应桌面 `Select` 的移动端交互                |
| `Selector`      | 平铺选项选择，支持单选 / 多选，自动处理标量与单元素数组转换 |
| `Stepper`       | 步进器，对应桌面 `InputNumber`                              |
| `ImageUploader` | 图片选择 / 拍照上传，对应桌面通用 `Upload` 的图片子集       |

### 弹窗容器差异

- 桌面版 `PopupForm` 是 `ModalForm` / `DrawerForm` 的联合类型，通过 `type` 切换。
- 移动端 `PopupForm` 只有一种底部弹层形态（`position` 默认 `bottom`），内部直接消费 `PopupModel` 的 `visible / form / open / close / onSubmit`，确定按钮对接 `popup.onSubmit()` 并读取 `form.submitting` 展示加载态。

## 样式说明

- 样式使用 Less 编写，产物同时包含编译后的 `style.css` 与未编译的 `style.less`，类名默认前缀 `adm-formvk`。
- 包入口已通过副作用导入注入样式，使用打包器（Vite / Webpack 等）时无需手动引入；也可显式 `import '@formvk/antd-mobile/style.css'`。
- 自定义前缀时改为引入 `style.less`，并在 import 之后覆盖 Less 变量（Less 变量按最后一次声明取值）：

```less
@import '@formvk/antd-mobile/style.less';
@formvk-prefix: my-prefix;
```

同时在应用入口调用 `setPrefixCls('my-prefix')`，保证 JS 生成的类名与编译后的选择器一致。

- 颜色、圆角、字号等优先复用 antd-mobile 的全局 CSS 变量（如 `--adm-color-primary`、`--adm-radius-m`），仅在变量缺失处给出兜底值。

## License

MIT
