import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Cascader as AmCascader } from 'antd-mobile'
import type { CascaderProps } from 'antd-mobile'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { PickerTrigger } from '../picker/trigger'

type CascaderOption = {
  label?: ReactNode
  value?: string | number
  children?: CascaderOption[]
  disabled?: boolean
  [key: string]: any
}

export interface ICascaderProps extends Omit<CascaderProps, 'value' | 'onConfirm' | 'options' | 'children'> {
  options: CascaderOption[]
  value?: Array<string | number>
  onChange?: (value: Array<string | number>) => void
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

/** 按选中值路径在 options 树中逐级还原文案 */
export const getCascaderLabels = (
  options: CascaderOption[],
  value?: Array<string | number>,
  fieldNames?: { label?: string; value?: string; children?: string }
): ReactNode[] => {
  if (!Array.isArray(value) || !options?.length) return []
  const labelKey = fieldNames?.label || 'label'
  const valueKey = fieldNames?.value || 'value'
  const childrenKey = fieldNames?.children || 'children'

  const labels: ReactNode[] = []
  let level: CascaderOption[] | undefined = options
  for (const val of value) {
    const hit: CascaderOption | undefined = level?.find(item => item[valueKey] === val)
    if (!hit) break
    labels.push(hit[labelKey])
    level = hit[childrenKey] as CascaderOption[] | undefined
  }
  return labels
}

const BaseCascader: ReactFC<ICascaderProps> = props => {
  const { options, value, onChange, placeholder, fieldNames, disabled, children, ...rest } = props
  const [visible, setVisible] = useState(false)

  const triggerLabel = useMemo(() => {
    const labels = getCascaderLabels(options, value, fieldNames)
    return labels.length ? labels.join(' / ') : null
  }, [options, value, fieldNames])

  return (
    <AmCascader
      {...(rest as any)}
      options={options as any}
      fieldNames={fieldNames as any}
      value={value as any}
      visible={visible}
      onConfirm={(next: Array<string | number>) => {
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
    </AmCascader>
  )
}

const ReadPrettyCascader: ReactFC<ICascaderProps> = props => {
  const prefixCls = usePrefixCls('text')
  const placeholder = usePlaceholder()
  const labels = getCascaderLabels(props.options, props.value, props.fieldNames)
  return <div className={prefixCls}>{labels.length ? labels.join(' / ') : placeholder}</div>
}

export const Cascader = connect(BaseCascader, mapReadPretty(ReadPrettyCascader))
