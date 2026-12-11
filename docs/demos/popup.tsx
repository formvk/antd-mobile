import { PopupForm } from '@formvk/antd-mobile'
import { PopupModel } from '@formvk/models'
import { createSchema } from '@formvk/react'
import { Button } from 'antd-mobile'
import { useMemo } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  phone?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名', required: true }),
  phone: f.Input({ title: '手机号', validator: 'phone' }),
})

const Demo = () => {
  const popup = useMemo(
    () =>
      new PopupModel<FormValues>(async () => {
        // 真实项目在此调用保存接口；返回 false 可阻止弹层自动关闭
      }),
    []
  )

  return (
    <>
      <Button block color="primary" onClick={() => popup.open()}>
        打开底部弹层表单
      </Button>
      <PopupForm popup={popup} schema={schema} okText="保存" cancelText="取消" />
    </>
  )
}

export default Demo
