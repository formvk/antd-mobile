# Schema 驱动与表单状态模型

## 为什么是 Schema 驱动

传统命令式表单把字段状态散落在各个 `useState` 中，联动与校验需要手动串联。Schema 驱动把「字段是什么、如何展示、如何联动、如何校验」声明在一份数据结构里，状态与生命周期交给 Formvk 内核统一管理，UI 组件保持纯展示。

## 三层职责

1. **内核（`@formvk/core` / `@formvk/react`）**：创建表单实例与字段模型，管理值、校验、订阅与生命周期。
2. **桥接层（本包）**：用 `connect / mapProps / mapReadPretty` 把 antd-mobile 控件适配到字段协议，不持有业务状态。
3. **Schema**：声明字段结构、组件、装饰器、联动与校验。

## connect 做了什么

`connect(Component)` 返回一个能在字段上下文中工作的组件：

- 自动把字段值注入到组件的 `value`，把组件的 `onChange` 接到字段的 `onInput`。
- 通过 `mapProps` 处理非标准 props（如 Switch 的 `value → checked`、`enum → options`）。
- 通过 `mapReadPretty` 在阅读态切换为文本组件。
- 透传 `componentProps` 中声明的其余属性给底层 antd-mobile 控件。

因此符合 `value / onChange` 协议的控件零配置接入，只有非标准控件才需要映射。

## 响应式

字段状态由 Formvk 响应式内核管理，组件经 `observer` 包裹后直接读取字段实时值驱动渲染，无需额外的 `useState` 中转。数组增删、联动显隐、校验反馈都会精确触发对应组件更新。
