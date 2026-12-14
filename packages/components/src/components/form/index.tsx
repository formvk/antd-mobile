import type { Form as FormType, IFormFeedback, ObjectField } from '@formvk/core'
import { FormProvider, useParentForm } from '@formvk/react'
import type { ElementType, FC, FormEvent, PropsWithChildren, ReactNode } from 'react'

import { Placeholder } from '../../hooks'
import type { FormValue } from '../../shared'

export interface FormProps {
  form?: FormType
  component?: ElementType
  onAutoSubmit?: (values: FormValue) => void | Promise<unknown>
  onAutoSubmitFailed?: (feedbacks: IFormFeedback[]) => void
  /** 提交校验失败时滚动到第一个错误字段 */
  scrollToFirstError?: boolean
  previewTextPlaceholder?: ReactNode
  className?: string
  style?: React.CSSProperties
  children?: ReactNode
}

export const Form: FC<PropsWithChildren<FormProps>> = props => {
  const {
    form,
    component = 'form',
    onAutoSubmit,
    onAutoSubmitFailed,
    scrollToFirstError,
    previewTextPlaceholder,
    children,
    ...restProps
  } = props

  const top = useParentForm()

  const handleScrollToFirstError = (container: HTMLElement) => {
    if (!scrollToFirstError) return
    requestAnimationFrame(() => {
      const errorHelp = container.querySelector<HTMLElement>('[data-formvk-help="error"]')
      ;(errorHelp?.parentElement ?? errorHelp)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    })
  }

  const handleSubmit = (innerForm: FormType | ObjectField) => (e: FormEvent<HTMLElement>) => {
    e?.stopPropagation?.()
    e?.preventDefault?.()
    const formElement = e.currentTarget
    innerForm.submit(onAutoSubmit).catch(feedbacks => {
      onAutoSubmitFailed?.(feedbacks)
      handleScrollToFirstError(formElement)
    })
  }

  const renderContent = (innerForm: FormType | ObjectField) => {
    const Tag = component as ElementType
    return (
      <Placeholder value={previewTextPlaceholder}>
        <Tag {...restProps} onSubmit={handleSubmit(innerForm)}>
          {children}
        </Tag>
      </Placeholder>
    )
  }

  if (form) return <FormProvider form={form}>{renderContent(form)}</FormProvider>
  if (!top) throw new Error('must pass form instance by createForm')
  return renderContent(top)
}
