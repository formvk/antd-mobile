import type { PopupModel } from '@formvk/models'
import { observer } from '@formvk/reactive-react'
import { Button, Popup } from 'antd-mobile'
import type { PopupProps } from 'antd-mobile'
import type { ReactNode } from 'react'

import { usePrefixCls } from '../../shared'
import { SchemaForm } from '../form'
import type { SchemaFormProps } from '../form'

export interface PopupFormProps
  extends
    Omit<PopupProps, 'visible' | 'onClose'>,
    Omit<SchemaFormProps, 'form' | 'onAutoSubmit' | 'onAutoSubmitFailed' | 'style' | 'className'> {
  /** 弹窗表单模型，内部复用模型创建的 form 实例 */
  popup: PopupModel
  /** 弹层方向，移动端默认底部弹出 */
  position?: 'bottom' | 'top' | 'left' | 'right'
  okText?: ReactNode
  cancelText?: ReactNode
  onOk?: () => boolean | void | Promise<boolean | void>
  onCancel?: () => boolean | void | Promise<boolean | void>
}

export const PopupForm = observer((props: PopupFormProps) => {
  const {
    popup,
    position = 'bottom',
    okText = '确定',
    cancelText = '取消',
    onOk,
    onCancel,
    schema,
    scope,
    components,
    children,
    ...rest
  } = props
  const prefixCls = usePrefixCls('popup-form')

  const handleOk = async () => {
    if ((await onOk?.()) === false) return
    try {
      await popup.onSubmit()
    } catch {
      // 校验失败时 PopupModel.onSubmit 会 reject feedbacks，保持弹层打开
    }
  }

  const handleCancel = async () => {
    if ((await onCancel?.()) === false) return
    popup.close()
  }

  return (
    <Popup
      {...rest}
      position={position}
      visible={popup.visible}
      onClose={handleCancel}
      onMaskClick={handleCancel}
      bodyClassName={prefixCls}
      destroyOnClose
    >
      <SchemaForm form={popup.form} schema={schema} scope={scope} components={components}>
        {children}
      </SchemaForm>
      <div className={`${prefixCls}-footer`}>
        <Button block onClick={handleCancel}>
          {cancelText}
        </Button>
        <Button block color="primary" loading={popup.form.submitting} onClick={handleOk}>
          {okText}
        </Button>
      </div>
    </Popup>
  )
})
