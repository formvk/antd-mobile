# EllipsisText

省略文本，基于 antd-mobile `Ellipsis`，内容溢出时自动截断并支持展开 / 收起。它是纯展示组件，不注册为字段，直接以 JSX 使用。

<demo react="../demos/ellipsis-text.tsx" title="单行与多行省略" description="rows 控制省略行数，expandText / collapseText 控制展开收起" />

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `children` | 文本内容 | `ReactNode` | - |
| `direction` | 省略方向 | `'start' \| 'end' \| 'middle'` | `'end'` |
| `rows` | 省略行数 | `number` | `1` |
| `expandText` | 展开文案 | `ReactNode` | - |
| `collapseText` | 收起文案 | `ReactNode` | - |
