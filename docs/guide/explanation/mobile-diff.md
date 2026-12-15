# 与桌面版 @formvk/antd 的差异

两个包共享同一套 Formvk 内核与 `connect / mapProps / mapReadPretty` 桥接契约，差异只来自底层控件库（antd v6 vs antd-mobile v5）与移动端交互形态。

## 相同点

- Schema 写法、`createForm` / `createSchema` / `reactions` / `validator` 完全一致。
- 字段都符合 `value / onChange` 协议，阅读态都通过 `mapReadPretty` 切换。
- 数组组件都基于 `ArrayBase` 上下文与同一组操作组件。

## 移动端的替代关系

| 桌面版 | 移动端 | 说明 |
| --- | --- | --- |
| `Select` | `Picker` / `Selector` | 滚轮弹层或平铺选择 |
| `InputNumber` | `Stepper` | 加减按钮调节数值 |
| `Upload` | `ImageUploader` | 聚焦图片选择 / 拍照 |
| `ArrayTable` / `SelectTable` | `ArrayCards` / `ArrayTabs` / `ArrayCollapse` | 移动端无宽表格 |
| `ModalForm` / `DrawerForm` | `PopupForm` | 统一为底部弹层 |

## 移动端不提供的能力

以下能力依赖桌面端独有的交互或宽屏布局，移动端不移植：`AutoComplete`、`Mentions`、`ColorPicker`、`Transfer`、`CrudTable`、表格列渲染器 `renders`。多选场景用 `Selector` / `CheckboxGroup` 替代。

## 样式差异

- 桌面版基于 `@ant-design/cssinjs`，跟随 antd 主题，无需引入 CSS。
- 移动端使用 Less 编写、编译为普通 CSS，同时提供 `style.less` 与 `style.css` 两种产物；类名统一前缀 `adm-formvk`（可通过 Less 变量 + `setPrefixCls` 自定义），颜色 / 圆角 / 字号优先复用 antd-mobile 的 `--adm-*` 全局变量。

## 弹窗差异

桌面版 `PopupForm` 是 `ModalForm` / `DrawerForm` 的联合类型；移动端 `PopupForm` 只有底部弹层一种形态，直接消费 `PopupModel` 的 `visible / form / open / close / onSubmit`。
