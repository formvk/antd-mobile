import { Reset, SchemaForm, Submit } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  phone?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  phone: f.Input({ title: '手机号', required: true, validator: 'phone' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm form={form} schema={schema} scrollToFirstError previewTextPlaceholder="—">
      <Submit>提交</Submit>
      <Reset style={{ marginTop: 8 }}>重置</Reset>
    </SchemaForm>
  )
}

export default Demo
