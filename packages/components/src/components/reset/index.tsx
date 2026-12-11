import type { IFieldResetOptions, IFormFeedback } from '@formvk/core'
import { isForm } from '@formvk/core'
import { useParentForm } from '@formvk/react'
import { isFn } from '@formvk/shared'
import { Button } from 'antd-mobile'
import type { ButtonProps } from 'antd-mobile'
import type { FC, MouseEvent, PropsWithChildren } from 'react'

export interface IResetProps extends IFieldResetOptions, ButtonProps {
  onClick?: (e: MouseEvent<Element>) => any
  onResetValidateSuccess?: (payload: any) => void
  onResetValidateFailed?: (feedbacks: IFormFeedback[]) => void
}

export const Reset: FC<PropsWithChildren<IResetProps>> = props => {
  const { forceClear, validate, onResetValidateSuccess, onResetValidateFailed, ...restProps } = props
  const form = useParentForm()
  return (
    <Button
      {...restProps}
      onClick={e => {
        if (isFn(props.onClick) && props.onClick(e as MouseEvent<Element>) === false) return
        if (!form) return
        // Form.reset 接收 (pattern, options)；字段级 reset 已固化模式，只接收 options
        const task = isForm(form) ? form.reset('*', { forceClear, validate }) : form.reset({ forceClear, validate })
        task.then(onResetValidateSuccess).catch(onResetValidateFailed)
      }}
    >
      {props.children}
    </Button>
  )
}
