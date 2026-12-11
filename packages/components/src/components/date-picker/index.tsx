import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { DatePicker as AmDatePicker } from 'antd-mobile'
import type { DatePickerProps } from 'antd-mobile'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { dayjsable } from '../../shared'
import { PickerTrigger } from '../picker/trigger'

const PRECISION_FORMAT: Record<string, string> = {
  year: 'YYYY',
  month: 'YYYY-MM',
  day: 'YYYY-MM-DD',
  hour: 'YYYY-MM-DD HH',
  minute: 'YYYY-MM-DD HH:mm',
  second: 'YYYY-MM-DD HH:mm:ss',
}

export interface IDatePickerProps extends Omit<DatePickerProps, 'value' | 'onConfirm' | 'children'> {
  value?: any
  onChange?: (value: any) => void
  /** 声明后写回表单的是格式化字符串，否则写回原生 Date，便于字符串快照与 Date 两种存储方式 */
  format?: string
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

const toDate = (value: any): Date | null => {
  if (!value) return null
  if (value instanceof Date) return value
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
      {...(rest as any)}
      precision={precision as any}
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

const ReadPrettyDatePicker: ReactFC<IDatePickerProps> = props => {
  const prefixCls = usePrefixCls('text')
  const placeholder = usePlaceholder()
  const displayFormat = props.format ?? PRECISION_FORMAT[String(props.precision)] ?? PRECISION_FORMAT.day
  const date = toDate(props.value)
  return <div className={prefixCls}>{date ? dayjs(date).format(displayFormat) : placeholder}</div>
}

export const DatePicker = connect(BaseDatePicker, mapReadPretty(ReadPrettyDatePicker))
