import { createContext, useContext } from 'react'

/**
 * 移动端表单布局上下文。
 * 由 FormLayout 下发、FormItem / Space 等消费；字段级同名 props 优先级高于上下文。
 * 相比桌面端去掉了响应式断点数组与 antd ConfigProvider 联动，只保留移动端实际用到的布局项。
 */
export interface IFormLayoutContext {
  /** 布局方向：水平（标签在左）/ 垂直（标签在上） */
  layout?: 'horizontal' | 'vertical'
  /** 标签宽度，数值按像素处理 */
  labelWidth?: number | string
  /** 标签对齐方式 */
  labelAlign?: 'left' | 'right'
  /** 标签后是否显示冒号 */
  colon?: boolean
  /** 控件尺寸 */
  size?: 'small' | 'middle' | 'large'
  /** 是否使用卡片内嵌（圆角留白）布局 */
  inset?: boolean
  /** 是否展示边框 */
  bordered?: boolean
  /** 间距，供 Space 等消费 */
  spaceGap?: number
  /** 类名前缀 */
  prefixCls?: string
}

export const FormLayoutContext = createContext<IFormLayoutContext>({})

export const useFormLayout = (): IFormLayoutContext => useContext(FormLayoutContext)
