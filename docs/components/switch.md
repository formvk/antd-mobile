# Switch

开关，桥接 antd-mobile `Switch`，字段值为布尔。

<demo react="../demos/switch.tsx" title="开关" description="值为 boolean" />

## API

继承 antd-mobile `SwitchProps`，通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `checkedText` / `uncheckedText` | 开 / 关文案 | `ReactNode` |
| `loading` | 加载态 | `boolean` |
| `disabled` | 是否禁用 | `boolean` |

## 桥接差异

antd-mobile `Switch` 用 `checked` 表达布尔值。桥接层通过 `mapProps` 把字段 `value` 映射到 `checked`，其 `onChange(checked: boolean)` 直接回传布尔值并写入字段，业务侧按普通布尔字段使用即可。

## 阅读态

`readPretty` 下渲染为 `TextSwitch`，展示布尔对应文案。
