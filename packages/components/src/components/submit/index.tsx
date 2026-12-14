import type { IFormFeedback } from '@formvk/core'
import { useParentForm } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import { Button } from 'antd-mobile'
import type { ButtonProps } from 'antd-mobile'
import type { FC, MouseEvent, PropsWithChildren } from 'react'

import type { FormValue } from '../../shared'

export interface ISubmitProps extends Omit<ButtonProps, 'onClick'> {
  /** 返回 false 可阻止提交 */
  onClick?: (e: MouseEvent<Element>) => boolean | void
  onSubmit?: (values: FormValue) => void | Promise<unknown>
  onSubmitSuccess?: (payload: FormValue) => void
  onSubmitFailed?: (feedbacks: IFormFeedback[]) => void
}

export const Submit: FC<PropsWithChildren<ISubmitProps>> = observer(
  props => {
    const { onSubmit, onSubmitFailed, onSubmitSuccess, onClick, ...restProps } = props
    const form = useParentForm()
    return (
      <Button
        type={onSubmit ? 'button' : 'submit'}
        color="primary"
        block
        {...restProps}
        loading={props.loading !== undefined ? props.loading : !!form?.submitting}
        onClick={e => {
          if (onClick?.(e) === false) return
          if (onSubmit && form) {
            form.submit(onSubmit).then(onSubmitSuccess).catch(onSubmitFailed)
          }
        }}
      >
        {props.children}
      </Button>
    )
  },
  { forwardRef: false }
)
