# 阅读态 Text 渲染机制

## 一份字段，两种形态

同一个字段在编辑态是可交互控件，在 `readPretty` 模式下应渲染为纯文本。桥接层不为详情页另建组件，而是给每个字段通过 `mapReadPretty` 绑定一个 `Text*` 阅读态组件，内核根据字段 `pattern` 决定渲染哪一个。

```tsx
export const Input = connect(AmInput, mapReadPretty(TextInput))
```

## Text 组件族

所有阅读态组件集中在 `preview-text` 模块，前缀统一为 `formvk-mobile-text`：

- `TextInput`：直接展示值，用于文本、数字、验证码等。
- `TextSelect`：按值从 `dataSource` 还原选项文案，多值以 `Tag` 展示。
- `TextTreeSelect`：把树形 `options` 扁平化后还原选中标签。
- `TextDatePicker` / 时间类：按字段 `format` 用 dayjs 格式化。
- `TextSlider`：区间值用 `~` 连接。
- `TextSwitch` / `TextRate`：布尔与分值的文本化。
- `TextImageUploader`：缩略图列表。

## 空值占位

阅读态组件通过 `usePlaceholder` 读取占位符。占位符由 `Form` 的 `previewTextPlaceholder` 经 Context 下发，字段为空时展示，保证详情页排版不塌陷。

## 选项还原

`TextSelect` / `TextTreeSelect` 优先读取字段 `dataSource`（即 Schema `enum`），按选中值查找 `label`；找不到时回退展示原始值。这保证阅读态与编辑态使用同一份选项数据，无需重复维护。
