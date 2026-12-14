import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { DatePicker as AmDatePicker } from 'antd-mobile'
import type { DatePickerProps } from 'antd-mobile'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { dayjsable } from '../../shared'
import { PickerTrigger } from '../picker/trigger'
import { TextDatePicker } from '../preview-text'

const PRECISION_FORMAT: Record<string, string> = {
  year: 'YYYY',
  month: 'YYYY-MM',
  day: 'YYYY-MM-DD',
  hour: 'YYYY-MM-DD HH',
  minute: 'YYYY-MM-DD HH:mm',
  second: 'YYYY-MM-DD HH:mm:ss',
}

type DatePickerValue = Date | string | number | Dayjs | null

export interface IDatePickerProps extends Omit<
  DatePickerProps,
  'value' | 'onConfirm' | 'children' | 'visible' | 'onCancel' | 'onClose'
> {
  value?: DatePickerValue
  onChange?: (value: Date | string) => void
  /** 声明后写回表单的是格式化字符串，否则写回原生 Date，便于字符串快照与 Date 两种存储方式 */
  format?: string
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

const toDate = (value?: DatePickerValue): Date | null => {
  if (!value) return null
  if (value instanceof Date) return value
  if (dayjs.isDayjs(value)) return value.toDate()
  return dayjsable(value)?.toDate?.() ?? null
}

const BaseDatePicker: ReactFC<IDatePickerProps> = props => {
  const { value, onChange, format, placeholder, precision, disabled, children, ...rest } = props
  const [visible, setVisible] = useState(false)

  const displayFormat = format ?? PRECISION_FORMAT[String(precision)] ?? PRECISION_FORMAT.day
  const dateValue = useMemo(() => toDate(value), [value])
  const triggerLabel = useMemo(
    () => (dateValue ? dayjs(dateValue).format(displayFormat) : null),
    [dateValue, displayFormat]
  )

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

const ReadPrettyDatePicker: ReactFC<IDatePickerProps> = props => (
  <TextDatePicker
    value={props.value}
    format={props.format ?? PRECISION_FORMAT[String(props.precision)] ?? PRECISION_FORMAT.day}
  />
)

export const DatePicker = connect(BaseDatePicker, mapReadPretty(ReadPrettyDatePicker))
