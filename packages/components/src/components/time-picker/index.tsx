import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { DatePicker as AmDatePicker } from 'antd-mobile'
import type { DatePickerProps } from 'antd-mobile'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'
import type { ReactNode } from 'react'

import { dayjsable } from '../../shared'
import { PickerTrigger } from '../picker/trigger'
import { TextDatePicker } from '../preview-text'

type TimePrecision = 'hour' | 'minute' | 'second'

const PRECISION_FORMAT: Record<TimePrecision, string> = {
  hour: 'HH',
  minute: 'HH:mm',
  second: 'HH:mm:ss',
}

type TimePickerValue = Date | string | number | Dayjs | null

export interface ITimePickerProps extends Omit<
  DatePickerProps,
  'value' | 'onConfirm' | 'precision' | 'children' | 'visible' | 'onCancel' | 'onClose'
> {
  value?: TimePickerValue
  onChange?: (value: Date | string) => void
  /** 声明后写回表单的是格式化字符串，否则写回原生 Date */
  format?: string
  precision?: TimePrecision
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

const toDate = (value?: TimePickerValue): Date | null => {
  if (!value) return null
  if (value instanceof Date) return value
  if (dayjs.isDayjs(value)) return value.toDate()
  // dayjs 默认无法解析纯时间字符串（如 13:45），补一个基准日期再解析，保证字符串快照能回显
  if (typeof value === 'string' && /^\d{1,2}:\d{2}(:\d{2})?$/.test(value)) {
    return dayjs(`1970-01-01 ${value}`).toDate()
  }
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
      {...rest}
      precision={precision}
      value={dateValue}
      visible={visible}
      onConfirm={date => {
        onChange?.(format ? dayjs(date).format(format) : date)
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
    </AmDatePicker>
  )
}

const ReadPrettyTimePicker: ReactFC<ITimePickerProps> = props => (
  <TextDatePicker value={props.value} format={props.format ?? PRECISION_FORMAT[props.precision ?? 'minute']} />
)

export const TimePicker = connect(BaseTimePicker, mapReadPretty(ReadPrettyTimePicker))
