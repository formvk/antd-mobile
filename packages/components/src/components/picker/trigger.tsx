import cls from 'classnames'
import type { CSSProperties, ReactNode } from 'react'

import { usePrefixCls } from '../../hooks'

export interface PickerTriggerProps {
  valueLabel?: ReactNode
  placeholder?: string
  disabled?: boolean
  onClick?: () => void
  className?: string
  style?: CSSProperties
}

/** Picker / DatePicker / Cascader 共用的点击触发器，展示已选文案或占位提示 */
export const PickerTrigger = (props: PickerTriggerProps) => {
  const prefixCls = usePrefixCls('picker-trigger')
  const hasValue = props.valueLabel !== undefined && props.valueLabel !== null && props.valueLabel !== ''
  return (
    <div
      className={cls(prefixCls, props.className, { [`${prefixCls}-disabled`]: props.disabled })}
      style={props.style}
      onClick={() => {
        if (!props.disabled) props.onClick?.()
      }}
    >
      <span
        className={cls(`${prefixCls}-value`, {
          [`${prefixCls}-placeholder`]: !hasValue,
        })}
      >
        {hasValue ? props.valueLabel : (props.placeholder ?? '请选择')}
      </span>
      <span className={`${prefixCls}-arrow`}>›</span>
    </div>
  )
}
