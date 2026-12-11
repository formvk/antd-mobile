import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { DatePicker as AmDatePicker } from 'antd-mobile'
import type { DatePickerProps } from 'antd-mobile'
import dayjs from 'dayjs'
import { useState } from 'react'
import type { ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { dayjsable } from '../../shared'
import { PickerTrigger } from '../picker/trigger'

type TimePrecision = 'hour' | 'minute' | 'second'

const PRECISION_FORMAT: Record<TimePrecision, string> = {
  hour: 'HH',
  minute: 'HH:mm',
  second: 'HH:mm:ss',
}

export interface ITimePickerProps extends Omit<DatePickerProps, 'value' | 'onConfirm' | 'precision' | 'children'> {
  value?: any
  onChange?: (value: any) => void
  /** 声明后写回表单的是格式化字符串，否则写回原生 Date */
  format?: string
  precision?: TimePrecision
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

const toDate = (value: any): Date | null => {
  if (!value) return null
  if (value instanceof Date) return value
  return dayjsable(value)?.toDate?.() ?? null
}

const BaseTimePicker: ReactFC<ITimePickerProps> = props => {
  const { value, onChange, format, precision = 'minute', placeholder, disabled, children, ...rest } = props
  const [visible, setVisible] = useState(false)
  const displayFormat = format ?? PRECISION_FORMAT[precision]
  const dateValue = toDate(value)
  const triggerLabel = dateValue ? dayjs(dateValue).format(displayFormat) : null

  return (
    <AmDatePicker
      {...(rest as any)}
      precision={precision}
      value={dateValue}
      visible={visible}
      onConfirm={(date: Date) => {
        onChange?.(format ? dayjs(date).format(format) : date)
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
    </AmDatePicker>
  )
}

const ReadPrettyTimePicker: ReactFC<ITimePickerProps> = props => {
  const prefixCls = usePrefixCls('text')
  const placeholder = usePlaceholder()
  const precision = props.precision ?? 'minute'
  const displayFormat = props.format ?? PRECISION_FORMAT[precision]
  const date = toDate(props.value)
  return <div className={prefixCls}>{date ? dayjs(date).format(displayFormat) : placeholder}</div>
}

export const TimePicker = connect(BaseTimePicker, mapReadPretty(ReadPrettyTimePicker))
