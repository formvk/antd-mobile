# Shared 工具与类型

跨组件复用的纯函数与类型，从包根或 `shared` 入口导出。

## 数组

### getArrayItemSchema

按索引取数组项 schema，兼容单项 schema 与元组（schema 数组）。

```ts
getArrayItemSchema(items, index, mode = 'first'): Schema | undefined
```

- `items` 不是数组时直接返回。
- 元组模式下索引超出长度：`first`（默认）回退到第一项，`loop` 按 `index % length` 循环。

### 类型

| 类型 | 定义 |
| --- | --- |
| `ArrayItemSchemaMode` | `'first' \| 'loop'` |
| `ArrayTitleRender` | `(field: ArrayField, index: number) => ReactNode` |

## 组件判断

### isComponentOf

判断 schema 的 `component` 是否为指定组件，容器型布局用它识别 `Column` / `TabPane` / `Addition` 等标记组件。

```ts
isComponentOf(schema.component, 'Column') // boolean
```

## 日期处理

### dayjsable

把字符串 / Date / dayjs（或其数组）统一转换为 dayjs 实例，兼容字符串快照形式的取值。

```ts
dayjsable(value, format?) // Dayjs
dayjsable([v1, v2], format?) // Dayjs[]
```

### formatDayjsValue

按格式把日期值（或数组）格式化为字符串，空值回退到占位符。

```ts
formatDayjsValue(value, format, placeholder?) // string | string[]
```

## DOM 属性

### pickDataProps

从 props 中挑出 `data-*` 属性，用于把稳定的 `data-*` 标记透传到 DOM，避免依赖动态类名定位。

```ts
pickDataProps(props) // 仅包含 data-* 键的对象
```

## 类名前缀

`DEFAULT_PREFIX` 常量值为 `adm-formvk`，配合 `usePrefixCls` 生成全部组件类名；应用入口可调用 `setPrefixCls` 全局覆盖（需与 Less 变量 `@formvk-prefix` 保持一致，见[安装 - 自定义前缀](/guide/install#自定义前缀)）。

## 类型

| 类型 | 说明 |
| --- | --- |
| `FormValue` | 表单值别名：具体结构由使用方 schema 决定，桥接层在编译期无法收敛 |
| `PassthroughProps` | 透传型 props 别名，用于 schema `componentProps` 这类键值由目标组件决定的场景 |
