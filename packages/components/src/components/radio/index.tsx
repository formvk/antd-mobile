import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Radio as AmRadio } from 'antd-mobile'
import type { RadioProps } from 'antd-mobile'
import type { ReactNode } from 'react'

import { TextSelect } from '../preview-text'

export interface RadioGroupOption {
  label: ReactNode
  value: string | number
  disabled?: boolean
}

export interface IRadioGroupProps {
  options?: RadioGroupOption[]
  value?: string | number | null
  onChange?: (value: string | number) => void
  disabled?: boolean
}

/**
 * antd-mobile Radio.Group 只接受 Radio 子元素，没有 options 入参，
 * 这里把 schema enum 映射来的 options 渲染成一组 Radio。
 */
const BaseRadioGroup: ReactFC<IRadioGroupProps> = props => {
  return (
    <AmRadio.Group value={props.value as any} onChange={props.onChange} disabled={props.disabled}>
      {(props.options ?? []).map(option => (
        <AmRadio key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </AmRadio>
      ))}
    </AmRadio.Group>
  )
}

export const RadioGroup = connect(BaseRadioGroup, mapProps({ dataSource: 'options' }), mapReadPretty(TextSelect))

/** 单个 Radio 用于布尔字段：value -> checked */
export const Radio: ReactFC<RadioProps> = connect(
  AmRadio,
  mapProps({ value: 'checked' }, props => {
    delete props['value']
    return { ...props }
  })
)
