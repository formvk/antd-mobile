# Slider

滑块，桥接 antd-mobile `Slider`，支持单值与区间（`range`）。

<demo react="../demos/slider.tsx" title="区间滑块" description="range 模式值为二元组" />

## API

继承 antd-mobile `SliderProps`，通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `min` / `max` | 最小 / 最大值 | `number` |
| `step` | 步长 | `number` |
| `range` | 是否双滑块区间，开启后值为 `[number, number]` | `boolean` |
| `ticks` | 是否展示刻度 | `boolean` |
| `icon` | 拖拽手柄图标 | `ReactNode` |

## 阅读态

`readPretty` 下渲染为 `TextSlider`，区间值用 `~` 连接两个端点。
