import type { Field } from '@formvk/core'
import { useField } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import { isArr, isValid } from '@formvk/shared'
import { Rate, Tag } from 'antd-mobile'
import cls from 'classnames'
import type { FC, HTMLAttributes, PropsWithChildren, ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { formatDayjsValue } from '../../shared'

export { Placeholder, PlaceholderContext, usePlaceholder } from '../../hooks'

export interface ITextProps extends HTMLAttributes<HTMLDivElement> {
  prefixCls?: string
  value?: any
}

const InternalText: ReactFC<ITextProps> = observer((props: PropsWithChildren<ITextProps>) => {
  const prefixCls = usePrefixCls('text', props)
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {usePlaceholder(props.value)}
    </div>
  )
})

export const Text = InternalText

/** Input / TextArea / Search / Stepper 等纯文本控件阅读态 */
export const TextInput: ReactFC<ITextProps> = observer(props => {
  const prefixCls = usePrefixCls('text', props)
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {usePlaceholder(props.value)}
    </div>
  )
})

interface IReadPrettyOption {
  label?: ReactNode
  value?: any
  [key: string]: any
}

interface ITextSelectProps extends HTMLAttributes<HTMLDivElement> {
  value?: any
  options?: IReadPrettyOption[]
  /** 多选（值为数组）时按多值处理 */
  multiple?: boolean
  fieldNames?: { label?: string; value?: string }
}

/**
 * 选择类控件（Selector / RadioGroup / CheckboxGroup / Picker / Cascader）阅读态：
 * 优先用字段 dataSource 还原标签，其次用透传的 options。
 */
export const TextSelect: FC<PropsWithChildren<ITextSelectProps>> = observer(props => {
  const field = useField<Field>()
  const prefixCls = usePrefixCls('text', props)
  const placeholder = usePlaceholder()
  const labelKey = props.fieldNames?.label || 'label'
  const valueKey = props.fieldNames?.value || 'value'

  const dataSource: IReadPrettyOption[] = field?.dataSource?.length
    ? field.dataSource
    : props.options?.length
      ? props.options
      : []

  const findLabel = (val: any): ReactNode => {
    const hit = dataSource.find(item => item[valueKey] === val)
    return hit?.[labelKey] ?? val ?? placeholder
  }

  const renderTags = (values: any[]) => {
    if (!values.length) return placeholder
    return (
      <div className={cls(`${prefixCls}-tags`, props.className)} style={props.style}>
        {values.map(val => (
          <Tag key={val}>{findLabel(val)}</Tag>
        ))}
      </div>
    )
  }

  const value = props.value
  if (isArr(value) || props.multiple) {
    const values = isArr(value) ? value : isValid(value) ? [value] : []
    return renderTags(values)
  }
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {isValid(value) && value !== '' ? findLabel(value) : placeholder}
    </div>
  )
})

interface ITreeOption {
  label?: ReactNode
  value?: any
  children?: ITreeOption[]
  [key: string]: any
}

interface ITextTreeSelectProps extends HTMLAttributes<HTMLDivElement> {
  value?: string[]
  options?: ITreeOption[]
  fieldNames?: { label?: string; value?: string; children?: string }
}

/** TreeSelect 阅读态：把树形 options 扁平化后按选中值还原标签，多值以 Tag 展示 */
export const TextTreeSelect: ReactFC<ITextTreeSelectProps> = observer(props => {
  const field = useField<Field>()
  const prefixCls = usePrefixCls('text', props)
  const placeholder = usePlaceholder()
  const labelKey = props.fieldNames?.label || 'label'
  const valueKey = props.fieldNames?.value || 'value'
  const childrenKey = props.fieldNames?.children || 'children'

  const treeData: ITreeOption[] = field?.dataSource?.length ? field.dataSource : (props.options ?? [])

  const flatten = (nodes: ITreeOption[]): ITreeOption[] =>
    nodes.reduce<ITreeOption[]>((buf, node) => {
      buf.push(node)
      const children = node[childrenKey]
      if (isArr(children)) buf.push(...flatten(children))
      return buf
    }, [])

  const flatOptions = flatten(treeData)
  const values = isArr(props.value) ? props.value : isValid(props.value) ? [props.value] : []
  if (!values.length) {
    return (
      <div className={cls(prefixCls, props.className)} style={props.style}>
        {placeholder}
      </div>
    )
  }

  return (
    <div className={cls(`${prefixCls}-tags`, props.className)} style={props.style}>
      {values.map(val => {
        const hit = flatOptions.find(item => item[valueKey] === val)
        return <Tag key={val}>{hit?.[labelKey] ?? val}</Tag>
      })}
    </div>
  )
})

export const TextSlider: ReactFC<ITextProps & { range?: boolean }> = props => {
  const prefixCls = usePrefixCls('text', props)
  const value = isArr(props.value) ? props.value.join('~') : props.value
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {usePlaceholder(value)}
    </div>
  )
}

export const TextRate: ReactFC<ITextProps & { count?: number; allowHalf?: boolean; character?: ReactNode }> = props => {
  const prefixCls = usePrefixCls('text', props)
  const placeholder = usePlaceholder()
  const content = isValid(props.value) ? (
    <Rate readOnly value={props.value} count={props.count} allowHalf={props.allowHalf} character={props.character} />
  ) : (
    placeholder
  )
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {content}
    </div>
  )
}

export const TextSwitch: ReactFC<
  ITextProps & { checked?: boolean; checkedText?: ReactNode; uncheckedText?: ReactNode }
> = observer(props => {
  const prefixCls = usePrefixCls('text', props)
  const checked = props.checked ?? !!props.value
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {checked ? (props.checkedText ?? '打开') : (props.uncheckedText ?? '关闭')}
    </div>
  )
})

export interface ITextDatePickerProps extends ITextProps {
  format?: string
}

export const TextDatePicker: ReactFC<ITextDatePickerProps> = props => {
  const prefixCls = usePrefixCls('text', props)
  const placeholder = usePlaceholder()
  const format = props.format || 'YYYY-MM-DD'
  const label = isValid(props.value) ? formatDayjsValue(props.value, format, placeholder) : placeholder
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {isArr(label) ? label.join('~') : label}
    </div>
  )
}

interface IImageUploadItem {
  url: string
  thumbnailUrl?: string
}

export const TextImageUploader: ReactFC<ITextProps & { value?: IImageUploadItem[] }> = observer(props => {
  const prefixCls = usePrefixCls('image-read-pretty', props)
  const placeholder = usePlaceholder()
  const items = isArr(props.value) ? props.value : []
  if (!items.length) {
    return (
      <div className={cls(usePrefixCls('text'), props.className)} style={props.style}>
        {placeholder}
      </div>
    )
  }
  return (
    <div className={cls(prefixCls, props.className)} style={props.style}>
      {items.map((item, index) => (
        <img key={item.url || index} src={item.thumbnailUrl || item.url} alt="" />
      ))}
    </div>
  )
})
