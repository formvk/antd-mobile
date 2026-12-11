import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Picker as AmPicker } from 'antd-mobile'
import type { PickerProps } from 'antd-mobile'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { PickerTrigger } from './trigger'

type PickerColumnItem = { label?: ReactNode; value: string | number | null }
type PickerColumn = PickerColumnItem[]

export interface IPickerProps extends Omit<PickerProps, 'value' | 'onConfirm' | 'columns' | 'children'> {
  columns: PickerColumn[]
  value?: Array<string | number | null>
  onChange?: (value: Array<string | number | null>) => void
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

/** 按当前 value 从各列还原已选文案 */
export const getPickerLabels = (columns: PickerColumn[], value?: Array<string | number | null>): ReactNode[] => {
  if (!Array.isArray(value)) return []
  return value.reduce<ReactNode[]>((labels, val, index) => {
    const column = columns[index]
    const hit = column?.find(item => item.value === val)
    if (hit?.label !== undefined) labels.push(hit.label)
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
      {...(rest as any)}
      columns={columns as any}
      value={value as any}
      visible={visible}
      onConfirm={(next: Array<string | number | null>) => {
        onChange?.(next)
        setVisible(false)
      }}
      onCancel={() => setVisible(false)}
      onClose={() => setVisible(false)}
    >
      {children ?? (
        <PickerTrigger
          valueLabel={triggerLabel}
          placeholder={placeholder}
          disabled={disabled}
          onClick={() => setVisible(true)}
        />
      )}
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
