import { Ellipsis } from 'antd-mobile'
import type { FC, ReactNode } from 'react'

export interface IEllipsisTextProps {
  children?: ReactNode
  /** 省略方向，默认尾部省略 */
  direction?: 'start' | 'end' | 'middle'
  /** 省略行数，默认单行 */
  rows?: number
  /** 展开文案 */
  expandText?: ReactNode
  /** 收起文案 */
  collapseText?: ReactNode
  className?: string
  style?: React.CSSProperties
}

/**
 * 单行 / 多行省略文本，基于 antd-mobile Ellipsis：
 * 内容溢出时自动截断，并支持展开 / 收起。
 */
export const EllipsisText: FC<IEllipsisTextProps> = props => {
  const { children, direction = 'end', rows = 1, expandText, collapseText, ...rest } = props
  const content = children === undefined || children === null ? '' : String(children)
  return (
    <Ellipsis
      {...rest}
      content={content}
      direction={direction}
      rows={rows}
      expandText={expandText}
      collapseText={collapseText}
    />
  )
}
