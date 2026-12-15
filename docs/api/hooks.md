# Hooks

包内使用或对外导出的 React Hooks 与 Context，主要用于编写自定义组件 / 自定义数组操作。

## 布局与样式

### useFormLayout

读取 `FormLayout` 下发的布局上下文。

```ts
const layout = useFormLayout() // IFormLayoutContext
// layout: { layout?, labelWidth?, labelAlign?, colon?, inset?, bordered?, spaceGap? }
```

### usePrefixCls

生成带统一前缀的类名，默认前缀 `adm-formvk`。

```ts
usePrefixCls('item') // 'adm-formvk-item'
usePrefixCls('item', props) // props.prefixCls 存在时优先使用
```

### setPrefixCls

全局覆盖类名前缀，通常只在应用入口调用一次。需与 Less 变量 `@formvk-prefix` 保持一致，详见[安装 - 自定义前缀](/guide/install#自定义前缀)。

```ts
setPrefixCls('my-prefix')
getPrefixCls('item') // 'my-prefix-item'
```

`DEFAULT_PREFIX` 为默认前缀常量，可用于重置：

```ts
setPrefixCls(DEFAULT_PREFIX)
```

### useOverflow

基于 `ResizeObserver` 测量内容是否溢出容器，返回 ref 与溢出状态；对容器 / 内容尺寸变化实时响应。

```ts
const { overflow, containerRef, contentRef } = useOverflow<HTMLDivElement, HTMLSpanElement>()
```

| 返回值 | 说明 |
| --- | --- |
| `overflow` | `scrollWidth > clientWidth` 时为 `true` |
| `containerRef` | 挂到容器节点 |
| `contentRef` | 挂到内容节点 |

## 阅读态

### usePlaceholder

读取 `Form` 下发的空值占位符，值为空时返回占位内容。

```ts
const display = usePlaceholder(value) // 空值时返回 PlaceholderContext 的值
```

配套导出 `Placeholder`（即 `PlaceholderContext.Provider`）与 `PlaceholderContext`，默认值为 `'N/A'`。

## 点击外部

### useClickAway

监听点击是否发生在目标元素外部，回调 ref 自动更新，无需手工补依赖。

```ts
useClickAway(() => setEditable(false), innerRef, 'click')
```

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `onClickAway` | 点击外部时触发 | `(event) => void` | - |
| `target` | 一个或多个目标 ref / DOM | `BasicTarget \| BasicTarget[]` | - |
| `eventName` | 监听的事件名 | `string` | `'click'` |

## 数组上下文

### useArray / useIndex / useRecord

在 `ArrayBase` 上下文内读取数组字段、当前项索引与记录。

```ts
const array = useArray() // IArrayBaseContext：{ field, schema, props }
const index = useIndex() // 当前项索引（从 0 开始）
const record = useRecord() // 当前项数据
```

配套导出 `ArrayBaseContext` 与 `ItemContext`。
