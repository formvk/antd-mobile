# FormCollapse

折叠面板布局，基于 antd-mobile `Collapse`。子面板用 `CollapsePanel` 声明，配合 `createFormCollapse` 维护展开项。

<demo react="../demos/form-collapse.tsx" title="折叠分组" description="默认展开第一个面板" />

## 何时使用

- 次要字段默认收起、按需展开，缩短表单长度时。

## FormCollapse API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `formCollapse` | `createFormCollapse` 创建的受控实例 | `IFormCollapse` | 内部自建 |
| `accordion` | 是否手风琴模式（同时仅展开一项） | `boolean` | `false` |

## CollapsePanel

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `title` | 面板标题 | `ReactNode` |

## createFormCollapse

```ts
const formCollapse = createFormCollapse(['base']) // 初始展开的 key
formCollapse.toggleActiveKey('more')
formCollapse.setActiveKeys(['base', 'more'])
```

| 方法 | 说明 |
| --- | --- |
| `hasActiveKey(key)` | 是否展开 |
| `setActiveKeys(keys)` | 设置展开项 |
| `addActiveKey(key)` / `removeActiveKey(key)` | 展开 / 收起单项 |
| `toggleActiveKey(key)` | 切换单项 |
