# FormTab

标签页布局，基于 antd-mobile `Tabs`。子面板用 `TabPane` 声明，配合 `createFormTab` 控制激活项。

<demo react="../demos/form-tab.tsx" title="标签页分组" description="createFormTab 控制 activeKey" />

## 何时使用

- 字段较多、需要按主题分页，减少单屏长度时。

## FormTab API

继承 antd-mobile `TabsProps`，新增：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `formTab` | `createFormTab` 创建的受控实例 | `IFormTab` |

## TabPane

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `title` | 面板标题；`componentProps.title` 优先，缺省回退到 schema `title` | `ReactNode` |

## createFormTab

```ts
const formTab = createFormTab('base') // 初始 activeKey
formTab.setActiveKey('more')
formTab.activeKey // 当前激活项
```
