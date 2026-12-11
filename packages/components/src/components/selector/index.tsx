import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Selector as AmSelector } from 'antd-mobile'
import type { SelectorOption } from 'antd-mobile'

import { TextSelect } from '../preview-text'

export interface ISelectorProps {
  options?: SelectorOption<string | number>[]
  value?: string | number | Array<string | number> | null
  onChange?: (value: any) => void
  /** 多选时字段值为数组；单选（默认）时在标量与 Selector 要求的单元素数组间转换 */
  multiple?: boolean
  disabled?: boolean
  columns?: number | number[]
  showCheckMark?: boolean
}

const BaseSelector: ReactFC<ISelectorProps> = props => {
  const { multiple, value, onChange, options = [], ...rest } = props
  const selectorValue = multiple ? (Array.isArray(value) ? value : []) : value == null ? [] : [value]

  const handleChange = (next: Array<string | number>) => {
    onChange?.(multiple ? next : (next[0] ?? null))
  }

  return (
    <AmSelector
      options={options}
      value={selectorValue}
      onChange={handleChange}
      multiple={multiple}
      {...(rest as any)}
    />
  )
}

export const Selector = connect(BaseSelector, mapProps({ dataSource: 'options' }), mapReadPretty(TextSelect))
