import type { IFieldResetOptions, IFormFeedback } from '@formvk/core'
import { isForm } from '@formvk/core'
import { useParentForm } from '@formvk/react'
import { Button } from 'antd-mobile'
import type { ButtonProps } from 'antd-mobile'
import type { FC, MouseEvent, PropsWithChildren } from 'react'

import type { FormValue } from '../../shared'

export interface IResetProps extends IFieldResetOptions, Omit<ButtonProps, 'onClick'> {
  /** 返回 false 可阻止重置 */
  onClick?: (e: MouseEvent<Element>) => boolean | void
  onResetValidateSuccess?: (payload: FormValue) => void
  onResetValidateFailed?: (feedbacks: IFormFeedback[]) => void
}

export const Reset: FC<PropsWithChildren<IResetProps>> = props => {
  const { forceClear, validate, onResetValidateSuccess, onResetValidateFailed, onClick, ...restProps } = props
  const form = useParentForm()
  return (
    <Button
      {...restProps}
      onClick={e => {
        if (onClick?.(e) === false) return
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
