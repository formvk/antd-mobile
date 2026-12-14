import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Cascader as AmCascader } from 'antd-mobile'
import type { CascaderProps } from 'antd-mobile'
import type { CascaderOption, CascaderValue } from 'antd-mobile/es/components/cascader'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { PickerTrigger } from '../picker/trigger'

export interface ICascaderProps extends Omit<
  CascaderProps,
  'value' | 'onConfirm' | 'options' | 'children' | 'visible' | 'onCancel' | 'onClose'
> {
  options: CascaderOption[]
  value?: CascaderValue[]
  onChange?: (value: CascaderValue[]) => void
  placeholder?: string
  disabled?: boolean
  children?: ReactNode
}

/** 按选中值路径在 options 树中逐级还原文案 */
export const getCascaderLabels = (
  options: CascaderOption[],
  value?: CascaderValue[],
  fieldNames?: { label?: string; value?: string; children?: string }
): ReactNode[] => {
  if (!Array.isArray(value) || !options?.length) return []
  const labelKey = fieldNames?.label || 'label'
  const valueKey = fieldNames?.value || 'value'
  const childrenKey = fieldNames?.children || 'children'

  const labels: ReactNode[] = []
  let level: CascaderOption[] | undefined = options
  for (const val of value) {
    const hit = level?.find(item => item[valueKey] === val)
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
      {...rest}
      options={options}
      fieldNames={fieldNames}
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
