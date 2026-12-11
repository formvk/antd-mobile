import type { IFormFeedback } from '@formvk/core'
import { useParentForm } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import { Button } from 'antd-mobile'
import type { ButtonProps } from 'antd-mobile'
import type { FC, MouseEvent, PropsWithChildren } from 'react'

export interface ISubmitProps extends ButtonProps {
  onClick?: (e: MouseEvent<Element>) => any
  onSubmit?: (values: any) => any
  onSubmitSuccess?: (payload: any) => void
  onSubmitFailed?: (feedbacks: IFormFeedback[]) => void
}

export const Submit: FC<PropsWithChildren<ISubmitProps>> = observer(
  props => {
    const { onSubmit, onSubmitFailed, onSubmitSuccess, ...restProps } = props
    const form = useParentForm()
    return (
      <Button
        type={onSubmit ? 'button' : 'submit'}
        color="primary"
        block
        {...restProps}
        loading={props.loading !== undefined ? props.loading : !!form?.submitting}
        onClick={e => {
          if (props.onClick && props.onClick(e as MouseEvent<Element>) === false) return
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
