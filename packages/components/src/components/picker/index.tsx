import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Picker as AmPicker } from 'antd-mobile'
import type { PickerProps } from 'antd-mobile'
import type { PickerColumn, PickerValue } from 'antd-mobile/es/components/picker'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { PickerTrigger } from './trigger'

export interface IPickerProps extends Omit<
  PickerProps,
  'value' | 'onConfirm' | 'columns' | 'children' | 'visible' | 'onCancel' | 'onClose'
> {
  columns: PickerColumn[]
  value?: PickerValue[]
  onChange?: (value: PickerValue[]) => void
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

/** 按当前 value 从各列还原已选文案 */
export const getPickerLabels = (columns: PickerColumn[], value?: PickerValue[]): ReactNode[] => {
  if (!Array.isArray(value)) return []
  return value.reduce<ReactNode[]>((labels, val, index) => {
    const column = columns[index]
    const hit = column?.find(item => typeof item === 'object' && item.value === val)
    if (hit && typeof hit === 'object' && hit.label !== undefined) labels.push(hit.label)
    return labels
  }, [])
}

const BasePicker: ReactFC<IPickerProps> = props => {
  const { columns, value, onChange, placeholder, disabled, children, ...rest } = props
  const [visible, setVisible] = useState(false)

  const triggerLabel = useMemo(() => {
    const labels = getPickerLabels(columns, value)
    return labels.length ? labels.join(' / ') : null
  }, [columns, value])

  return (
    <AmPicker
      {...rest}
      columns={columns}
      value={value}
      visible={visible}
      onConfirm={next => {
        onChange?.(next)
        setVisible(false)
      }}
      onCancel={() => setVisible(false)}
      onClose={() => setVisible(false)}
    >
      {/* antd-mobile 把 children 当渲染函数调用，必须传函数而不是元素 */}
      {() =>
        children ?? (
          <PickerTrigger
            valueLabel={triggerLabel}
            placeholder={placeholder}
            disabled={disabled}
            onClick={() => setVisible(true)}
          />
        )
      }
    </AmPicker>
  )
}

const ReadPrettyPicker: ReactFC<IPickerProps> = props => {
  const prefixCls = usePrefixCls('text')
  const placeholder = usePlaceholder()
  const labels = getPickerLabels(props.columns, props.value)
  return <div className={prefixCls}>{labels.length ? labels.join(' / ') : placeholder}</div>
}

export const Picker = connect(BasePicker, mapReadPretty(ReadPrettyPicker))
