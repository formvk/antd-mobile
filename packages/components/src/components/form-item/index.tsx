import { isVoidField } from '@formvk/core'
import { connect, mapProps } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import cls from 'classnames'
import type { CSSProperties, FC, PropsWithChildren, ReactNode } from 'react'

import { useFormLayout } from '../../hooks'
import { pickDataProps, usePrefixCls } from '../../shared'

export type FormItemFeedbackStatus = 'error' | 'warning' | 'success' | 'pending'

export interface IFormItemProps {
  label?: ReactNode
  asterisk?: boolean
  extra?: ReactNode
  feedbackStatus?: FormItemFeedbackStatus
  feedbackText?: ReactNode
  /** 水平：标签在左；垂直：标签在上。缺省时取 FormLayout 下发值 */
  layout?: 'horizontal' | 'vertical'
  labelWidth?: number | string
  labelAlign?: 'left' | 'right'
  colon?: boolean
  inset?: boolean
  bordered?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
  [key: string]: any
}

const joinMessages = (messages: any[]) => {
  return messages.reduce<ReactNode[]>((buf, text, index) => {
    if (!text) return buf
    return index < messages.length - 1 ? buf.concat([text, ', ']) : buf.concat([text])
  }, [])
}

const toCssSize = (value?: number | string) => (typeof value === 'number' ? `${value}px` : value)

export const BaseItem: FC<PropsWithChildren<IFormItemProps>> = props => {
  const layoutCtx = useFormLayout()
  const {
    children,
    label,
    asterisk,
    extra,
    feedbackStatus,
    feedbackText,
    layout = layoutCtx.layout ?? 'horizontal',
    labelWidth = layoutCtx.labelWidth,
    labelAlign = layoutCtx.labelAlign,
    colon = layoutCtx.colon,
    inset = layoutCtx.inset,
    bordered = layoutCtx.bordered,
    ...restProps
  } = props
  const prefixCls = usePrefixCls('item', restProps)
  const labelStyle: CSSProperties = {
    width: toCssSize(labelWidth),
    textAlign: labelAlign,
  }

  return (
    <div
      {...pickDataProps(restProps)}
      data-formvk-item
      className={cls(prefixCls, `${prefixCls}-layout-${layout}`, props.className, {
        [`${prefixCls}-${feedbackStatus}`]: !!feedbackStatus,
        [`${prefixCls}-feedback-has-text`]: !!feedbackText,
        [`${prefixCls}-inset`]: !!inset,
        [`${prefixCls}-bordered`]: !!bordered,
      })}
      style={props.style}
    >
      {label !== undefined && label !== null && label !== '' && (
        <div className={`${prefixCls}-label`} style={labelStyle}>
          {asterisk && <span className={`${prefixCls}-label-asterisk`}>*</span>}
          <label>{label}</label>
          {colon ? <span className={`${prefixCls}-label-colon`}>:</span> : null}
        </div>
      )}
      <div className={`${prefixCls}-control`}>{children}</div>
      {feedbackText ? (
        <div data-formvk-help={feedbackStatus || 'error'} aria-hidden="false" className={`${prefixCls}-help`}>
          {feedbackText}
        </div>
      ) : null}
      {extra ? <div className={`${prefixCls}-extra`}>{extra}</div> : null}
    </div>
  )
}

const InnerFormItem: ReactFC<IFormItemProps> = connect(
  BaseItem,
  mapProps((props, field) => {
    if (isVoidField(field)) {
      return {
        ...props,
        label: field.title || props.label,
        extra: props.extra || field.description,
      }
    }
    if (!field) return props

    const takeFeedbackStatus = (): FormItemFeedbackStatus | undefined => {
      if (field.validating) return 'pending'
      return (
        (field.decoratorProps?.feedbackStatus as FormItemFeedbackStatus) ||
        (field.validateStatus as FormItemFeedbackStatus)
      )
    }

    const takeMessage = () => {
      if (field.validating) return undefined
      if (props.feedbackText) return props.feedbackText
      if (field.selfErrors.length) return joinMessages(field.selfErrors)
      if (field.selfWarnings.length) return joinMessages(field.selfWarnings)
      if (field.selfSuccesses.length) return joinMessages(field.selfSuccesses)
      return undefined
    }

    const takeAsterisk = () => {
      if ('asterisk' in props) return props.asterisk
      return !!(field.required && field.pattern !== 'readPretty')
    }

    return {
      ...props,
      label: props.label ?? field.title,
      feedbackStatus: takeFeedbackStatus(),
      feedbackText: takeMessage(),
      asterisk: takeAsterisk(),
      extra: props.extra ?? field.description,
    }
  })
)

export const FormItem = InnerFormItem
