import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Checkbox as AmCheckbox } from 'antd-mobile'
import type { CheckboxProps } from 'antd-mobile'
import type { ReactNode } from 'react'

import { TextSelect } from '../preview-text'

export interface CheckboxGroupOption {
  label: ReactNode
  value: string | number
  disabled?: boolean
}

export interface ICheckboxGroupProps {
  options?: CheckboxGroupOption[]
  value?: Array<string | number>
  onChange?: (value: Array<string | number>) => void
  disabled?: boolean
}

/**
 * antd-mobile Checkbox.Group 只接受 Checkbox 子元素，
 * 这里把 schema enum 映射来的 options 渲染成一组 Checkbox，值为数组。
 */
const BaseCheckboxGroup: ReactFC<ICheckboxGroupProps> = props => {
  return (
    <AmCheckbox.Group value={props.value} onChange={props.onChange as any} disabled={props.disabled}>
      {(props.options ?? []).map(option => (
        <AmCheckbox key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </AmCheckbox>
      ))}
    </AmCheckbox.Group>
  )
}

export const CheckboxGroup = connect(
  BaseCheckboxGroup,
  mapProps({ dataSource: 'options' }),
  mapReadPretty(TextSelect, { multiple: true })
)

/** 单个 Checkbox 用于布尔字段：value -> checked */
export const Checkbox: ReactFC<CheckboxProps> = connect(
  AmCheckbox,
  mapProps({ value: 'checked' }, props => {
    delete props['value']
    return { ...props }
  })
)
