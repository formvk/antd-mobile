# Cascader

级联选择器，桥接 antd-mobile `Cascader`，用于树形数据的逐级选择，受控弹层在 `onConfirm` 时写回。

<demo react="../demos/cascader.tsx" title="地区级联" description="options 树形数据，值为选中路径" />

## API

继承 antd-mobile `CascaderProps`，通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `options` | 树形选项，节点含 `label` / `value` / `children` | `CascaderOption[]` |
| `fieldNames` | 自定义 `label` / `value` / `children` 字段名 | `object` |
| `placeholder` | 占位文案 | `string` |

## 值的形态

字段值为选中路径上各节点 `value` 组成的数组（如 `['zj', 'hz', 'xh']`）。触发区文案沿选中路径逐级查找并以 ` / ` 连接。

## 说明

- 弹层显隐由组件内部管理，`visible` / `onCancel` / `onClose` 不作为字段属性透传。

## 阅读态

`readPretty` 下沿 `options` 树还原文案，空值展示占位符。
