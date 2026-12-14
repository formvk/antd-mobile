import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Selector as AmSelector } from 'antd-mobile'
import type { SelectorOption, SelectorProps } from 'antd-mobile'

import { TextSelect } from '../preview-text'

/** 单选（默认）时在标量与 Selector 要求的单元素数组间转换；多选时字段值为数组 */
export interface ISelectorProps extends Omit<SelectorProps<string | number>, 'options' | 'value' | 'onChange'> {
  options?: SelectorOption<string | number>[]
  value?: string | number | Array<string | number> | null
  onChange?: (value: string | number | Array<string | number> | null) => void
}

const BaseSelector: ReactFC<ISelectorProps> = props => {
  const { multiple, value, onChange, options = [], ...rest } = props
  const selectorValue: Array<string | number> = multiple
    ? Array.isArray(value)
      ? value
      : []
    : value == null
      ? []
      : Array.isArray(value)
        ? value.slice(0, 1)
        : [value]

  const handleChange = (next: Array<string | number>) => {
    onChange?.(multiple ? next : (next[0] ?? null))
  }

  return <AmSelector options={options} value={selectorValue} onChange={handleChange} multiple={multiple} {...rest} />
}

export const Selector = connect(BaseSelector, mapProps({ dataSource: 'options' }), mapReadPretty(TextSelect))
