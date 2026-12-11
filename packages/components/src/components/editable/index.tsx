import { isVoidField } from '@formvk/core'
import type { Field } from '@formvk/core'
import { useField } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import cls from 'classnames'
import { useLayoutEffect, useRef } from 'react'
import type { MouseEvent } from 'react'

import { useClickAway, usePrefixCls } from '../../shared'
import { BaseItem } from '../form-item'
import type { IFormItemProps } from '../form-item'

const useParentPattern = () => {
  const field = useField<Field>()
  return field?.parent?.pattern || field?.form?.pattern
}

const useEditable = (): [boolean, (payload: boolean) => void] => {
  const pattern = useParentPattern()
  const field = useField<Field>()
  useLayoutEffect(() => {
    if (pattern === 'editable') {
      field?.setPattern('readPretty')
    }
  }, [pattern, field])
  return [
    field?.pattern === 'editable',
    (payload: boolean) => {
      if (pattern !== 'editable') return
      field?.setPattern(payload ? 'editable' : 'readPretty')
    },
  ]
}

const useFormItemProps = (): IFormItemProps => {
  const field = useField()
  if (isVoidField(field) || !field) return {}
  const takeMessage = () => {
    if (field.selfErrors.length) return field.selfErrors
    if (field.selfWarnings.length) return field.selfWarnings
    if (field.selfSuccesses.length) return field.selfSuccesses
  }
  return {
    feedbackStatus: field.validateStatus === 'validating' ? 'pending' : field.validateStatus,
    feedbackText: takeMessage() as any,
    extra: field.description,
  }
}

/**
 * 内联可编辑：默认阅读态，点击区域进入编辑态并聚焦输入框，
 * 点击外部且无校验错误时自动退回阅读态。
 */
const InternalEditable: ReactFC<IFormItemProps> = observer(props => {
  const [editable, setEditable] = useEditable()
  const pattern = useParentPattern()
  const itemProps = useFormItemProps()
  const field = useField<Field>()
  const prefixCls = usePrefixCls('editable')
  const editableRef = useRef<boolean | undefined>(undefined)
  const innerRef = useRef<HTMLDivElement>(null)

  const recover = () => {
    if (editableRef.current && !field?.errors?.length) {
      setEditable(false)
    }
  }

  useClickAway(() => {
    recover()
  }, innerRef)

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    const close = innerRef.current?.querySelector(`.${prefixCls}-close-btn`) || null
    if (target?.contains(close) || close?.contains(target)) {
      recover()
    } else if (!editableRef.current) {
      setTimeout(() => {
        setEditable(true)
        setTimeout(() => {
          innerRef.current?.querySelector('input')?.focus()
        })
      })
    }
  }

  editableRef.current = editable

  return (
    <div className={prefixCls} ref={innerRef} onClick={onClick}>
      <div className={`${prefixCls}-content`}>
        <BaseItem {...props} {...itemProps}>
          {props.children}
        </BaseItem>
        {pattern === 'editable' ? (
          <button
            type="button"
            className={cls(`${prefixCls}-btn`, editable ? `${prefixCls}-close-btn` : `${prefixCls}-edit-btn`)}
          >
            {editable ? '完成' : '编辑'}
          </button>
        ) : null}
      </div>
    </div>
  )
})

export const Editable = InternalEditable
