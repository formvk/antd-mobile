# FormItem

字段装饰器，负责渲染 label、必填星号、额外说明与校验反馈，并消费 `FormLayout` 下发的布局配置。它是 `createSchemaOptions` 的默认装饰器，普通字段无需手动声明。

<demo react="../demos/form-item.tsx" title="标签、说明与反馈" description="extra 说明、feedback 状态、字段级垂直布局" />

## 何时使用

- 需要自定义 label、额外说明或手动指定反馈状态时。
- 需要让某个字段覆盖表单级布局（如单独使用垂直布局）时。

## API

在 Schema 中通过 `decoratorProps` 传入：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `label` | 标签，缺省读取字段 `title` | `ReactNode` | - |
| `asterisk` | 是否展示必填星号 | `boolean` | 跟随 `required` |
| `extra` | 标签旁的额外说明 | `ReactNode` | - |
| `feedbackStatus` | 反馈状态 | `'error' \| 'warning' \| 'success' \| 'pending'` | - |
| `feedbackText` | 反馈文案 | `ReactNode` | - |
| `layout` | 字段级布局，覆盖 `FormLayout` | `'horizontal' \| 'vertical'` | 上下文值 |
| `labelWidth` / `labelAlign` | 标签宽度 / 对齐 | `number \| string` / `'left' \| 'right'` | 上下文值 |
| `colon` | 标签后冒号 | `boolean` | 上下文值 |
| `inset` / `bordered` | 内嵌卡片 / 分隔边框 | `boolean` | 上下文值 |

## DOM 标记

- 根节点带 `data-formvk-item`，错误提示节点带 `data-formvk-help`，供滚动定位与测试选择器使用，不依赖动态类名。
