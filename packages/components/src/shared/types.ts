/**
 * 表单值：具体结构由使用方 schema 决定，桥接层在编译期无法收敛，
 * 与内核 @formvk/core 的 ValueType 口径保持一致。
 * 全仓仅在此处关闭 no-explicit-any，其余位置统一复用该别名。
 */
// oxlint-disable-next-line typescript/no-explicit-any
export type FormValue = any

/**
 * Schema `componentProps` 等透传型 props：键值由目标 antd-mobile 组件决定，
 * 桥接层不感知，因此同样沿用 any 口径。
 */
// oxlint-disable-next-line typescript/no-explicit-any
export type PassthroughProps = Record<string, any>
