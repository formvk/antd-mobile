import type { ArrayField } from '@formvk/core'
import { useField, useFieldSchema } from '@formvk/react'
import type { Schema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import { clone, isStr, isUndef, isValid } from '@formvk/shared'
import { Button } from 'antd-mobile'
import type { ButtonProps } from 'antd-mobile'
import cls from 'classnames'
import { useMemo } from 'react'
import type { FC, HTMLAttributes } from 'react'

import { ArrayBaseContext, ItemContext, useArray, useIndex } from '../../hooks'
import { usePrefixCls } from '../../shared'
import type { FormValue } from '../../shared/types'

export interface IAdditionProps extends ButtonProps {
  method?: 'push' | 'unshift'
  defaultValue?: FormValue
}

export interface IArrayBaseItemProps {
  index: number
  record: ((index: number) => Record<string, FormValue>) | Record<string, FormValue>
}

export interface IArrayBaseProps {
  disabled?: boolean
  onAdd?: (index: number) => void
  onCopy?: (index: number) => void
  onRemove?: (index: number) => void
  onMoveDown?: (index: number) => void
  onMoveUp?: (index: number) => void
}

export { useArray, useIndex, useRecord } from '../../hooks'
export type { IArrayBaseContext } from '../../hooks'

const getSchemaDefaultValue = (schema?: Schema): FormValue => {
  if (schema?.type === 'array') return []
  if (schema?.type === 'object') return {}
  if (schema?.type === 'void') {
    for (const key in schema.properties) {
      const value = getSchemaDefaultValue(schema.properties[key])
      if (isValid(value)) return value
    }
  }
}

const getDefaultValue = (defaultValue: FormValue, schema: Schema) => {
  if (isValid(defaultValue)) return clone(defaultValue)
  if (Array.isArray(schema?.items)) return getSchemaDefaultValue(schema?.items[0])
  return getSchemaDefaultValue(schema?.items)
}

const InternalArrayBase: ReactFC<IArrayBaseProps> = props => {
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  const contextValue = useMemo(
    () => ({ field: field as ArrayField, schema: schema as Schema, props }),
    [field, schema, props]
  )
  if (!field || !schema) return null
  return <ArrayBaseContext.Provider value={contextValue}>{props.children}</ArrayBaseContext.Provider>
}

export const ArrayBaseItem: ReactFC<IArrayBaseItemProps> = props => {
  const { children, ...restProps } = props
  return <ItemContext.Provider value={restProps}>{children}</ItemContext.Provider>
}

export const Index: FC<HTMLAttributes<HTMLSpanElement>> = props => {
  const index = useIndex()
  const prefixCls = usePrefixCls('array-base')
  return (
    <span {...props} className={cls(`${prefixCls}-index`, props.className)}>
      #{(index || 0) + 1}.
    </span>
  )
}
Index.displayName = 'Index'

export const Addition = observer<IAdditionProps>(
  props => {
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('array-base')
    if (!array) return null
    if (array.field?.pattern !== 'editable' && array.field?.pattern !== 'disabled') return null
    return (
      <Button
        block
        color="primary"
        fill="outline"
        size="small"
        {...props}
        className={cls(`${prefixCls}-addition`, props.className)}
        disabled={self?.disabled || props.disabled}
        onClick={e => {
          if (array.props?.disabled) return
          const defaultValue = getDefaultValue(props.defaultValue, array.schema)
          if (props.method === 'unshift') {
            array.field?.unshift?.(defaultValue)
            array.props?.onAdd?.(0)
          } else {
            array.field?.push?.(defaultValue)
            array.props?.onAdd?.((array.field?.value?.length ?? 0) - 1)
          }
          props.onClick?.(e)
        }}
      >
        {isUndef(props.children) ? '添加一项' : props.children}
      </Button>
    )
  },
  { displayName: 'Addition' }
)

export const Remove = observer<ButtonProps>(
  props => {
    const index = useIndex()
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('array-base')
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return (
      <Button
        size="small"
        color="danger"
        {...props}
        className={cls(prefixCls, props.className)}
        disabled={self?.disabled || props.disabled}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          if (props.onClick) {
            props.onClick(e)
            if (e.defaultPrevented) return
          }
          array.field?.remove?.(index)
          array.props?.onRemove?.(index)
        }}
      >
        {isUndef(props.children) ? '删除' : props.children}
      </Button>
    )
  },
  { displayName: 'Remove' }
)

export const MoveUp = observer<ButtonProps>(
  props => {
    const index = useIndex()
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('array-base')
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return (
      <Button
        size="small"
        {...props}
        className={cls(prefixCls, props.className)}
        disabled={self?.disabled || props.disabled || index === 0}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          props.onClick?.(e)
          array.field?.moveUp?.(index)
          array.props?.onMoveUp?.(index)
        }}
      >
        {isUndef(props.children) ? '上移' : props.children}
      </Button>
    )
  },
  { displayName: 'MoveUp' }
)

export const MoveDown = observer<ButtonProps>(
  props => {
    const index = useIndex()
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('array-base')
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    const total = array.field?.value?.length ?? 0
    return (
      <Button
        size="small"
        {...props}
        className={cls(prefixCls, props.className)}
        disabled={self?.disabled || props.disabled || index >= total - 1}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          props.onClick?.(e)
          array.field?.moveDown?.(index)
          array.props?.onMoveDown?.(index)
        }}
      >
        {isUndef(props.children) ? '下移' : props.children}
      </Button>
    )
  },
  { displayName: 'MoveDown' }
)

export const Copy = observer<ButtonProps & { copyRecord?: (record: FormValue, index: number) => FormValue }>(
  props => {
    const { copyRecord, ...restProps } = props
    const index = useIndex()
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('array-base')
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return (
      <Button
        size="small"
        {...restProps}
        className={cls(prefixCls, props.className)}
        disabled={self?.disabled || props.disabled}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          if (props.onClick) {
            props.onClick(e)
            if (e.defaultPrevented) return
          }
          const source = array.field?.value?.[index]
          const value = copyRecord ? copyRecord(source, index) : clone(source)
          const recordKey = array.field?.recordKey
          // 默认克隆会带上原记录的 key，移除字符串形式的 recordKey 字段避免副本重复
          if (!copyRecord && isStr(recordKey) && value && typeof value === 'object') {
            delete value[recordKey]
          }
          array.field?.insert?.(index + 1, value)
          array.props?.onCopy?.(index + 1)
        }}
      >
        {isUndef(props.children) ? '复制' : props.children}
      </Button>
    )
  },
  { displayName: 'Copy' }
)

export const ArrayBase = InternalArrayBase
