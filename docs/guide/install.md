# 安装

环境要求：React >= 18、antd-mobile ^5.0.0。

## 包管理器安装

```bash
# pnpm
pnpm add @formvk/antd-mobile @formvk/core @formvk/react @formvk/schema antd-mobile react react-dom

# npm
npm install @formvk/antd-mobile @formvk/core @formvk/react @formvk/schema antd-mobile react react-dom

# yarn
yarn add @formvk/antd-mobile @formvk/core @formvk/react @formvk/schema antd-mobile react react-dom
```

表单实例、`SchemaField` 工厂等内核能力由 `@formvk/react` 提供，需要与本包一起安装。

## 样式

样式不使用 cssinjs，全部落在普通 CSS 文件，类名统一前缀 `formvk-mobile`，并复用 antd-mobile 的全局 CSS 变量。

包入口已通过副作用导入注入样式，使用 Vite / Webpack 等打包器时无需手动引入；也可以显式引入：

```ts
import '@formvk/antd-mobile/style.css'
```

## 组件注册表

组件库只导出组件与分类映射，不内置 `OptionsProvider`。业务侧需要像桌面版一样，用 `createSchemaOptions` 注册一次内置组件，并把结果作为应用级入口统一导出：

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

继续阅读[快速开始](/guide/quick-start)了解完整流程。
