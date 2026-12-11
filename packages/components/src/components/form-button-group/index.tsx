import cls from 'classnames'
import type { FC, PropsWithChildren } from 'react'

import { usePrefixCls } from '../../shared'

export interface IFormButtonGroupProps {
  className?: string
  style?: React.CSSProperties
}

/** 移动端底部操作按钮行：子按钮等宽排列 */
export const FormButtonGroup: FC<PropsWithChildren<IFormButtonGroupProps>> = props => {
  const prefixCls = usePrefixCls('button-group', props)
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {props.children}
    </div>
  )
}
