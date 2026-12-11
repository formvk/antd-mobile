# 容器

容器组件把表单实例、Schema 与移动端弹层等组合成开箱即用的业务单元。

| 容器 | 说明 |
| --- | --- |
| [SchemaForm](./schema-form) | `Form` + `SchemaField` 的组合，传入 `form` 与 `schema` 即可渲染整张表单 |
| [PopupForm](./popup) | 底部弹层表单，消费 `PopupModel` 的显隐与提交，替代桌面端的 ModalForm / DrawerForm |

## 与组件的区别

- 组件（`components/`）负责单个字段或布局，遵循字段协议。
- 容器（`containers/`）负责组织表单实例与渲染入口，通常在页面顶层使用。
