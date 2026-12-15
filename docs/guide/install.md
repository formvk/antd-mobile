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

样式使用 Less 编写，同时提供两种产物：

| 产物 | 引入方式 | 适用场景 |
| --- | --- | --- |
| 编译后的 CSS | `import '@formvk/antd-mobile/style.css'` | 使用默认前缀，零配置 |
| Less 源码 | `@import '@formvk/antd-mobile/style.less';` | 需要自定义类名前缀或做样式微调 |

包入口已通过副作用导入注入编译后的样式，使用 Vite / Webpack 等打包器时无需手动引入。类名默认前缀为 `adm-formvk`，颜色 / 圆角 / 字号复用 antd-mobile 的 `--adm-*` 全局 CSS 变量。

### 自定义前缀

类名前缀由 Less 变量 `@formvk-prefix` 与 JS 侧 `setPrefixCls` 共同决定，两边必须保持一致：

```less
// 1. 引入 Less 源码。Less 变量按最后一次声明取值，覆盖必须写在 import 之后
@import '@formvk/antd-mobile/style.less';
@formvk-prefix: my-prefix;
```

```ts
// 2. 应用入口同步 JS 侧前缀
import { setPrefixCls } from '@formvk/antd-mobile'

setPrefixCls('my-prefix')
```

自定义前缀后需要由构建工具编译 Less（Vite / Webpack 需安装 `less`），不要再引入 `style.css`。

## 组件注册表

组件库只导出组件与分类映射，不内置 `OptionsProvider`。业务侧需要像桌面版一样，用 `createSchemaOptions` 注册一次内置组件，并把结果作为应用级入口统一导出：

```tsx
import { arrayComponents, fieldComponents, voidComponents } from '@formvk/antd-mobile'
import { createSchemaOptions } from '@formvk/react'

export const { OptionsProvider, fragment: f } = createSchemaOptions({
  // 字段组件（Input / Picker 等）
  components: fieldComponents,
  // 布局 / 装饰器组件（type: 'void'）
  voidComponents,
  // 数组组件（ArrayItems / ArrayCards 等）
  arrayComponents,
  // 声明了 title 且未显式指定 decorator 时，自动补 FormItem
  defaultDecorator: 'FormItem',
})
```

继续阅读[快速开始](/guide/quick-start)了解完整流程。
