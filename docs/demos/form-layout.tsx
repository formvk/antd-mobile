import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  phone?: string
  address?: string
}

const schema = createSchema<FormValues>({
  wrapper: f.FormLayout({
    componentProps: { layout: 'vertical', inset: true, bordered: true, colon: true },
    properties: {
      name: f.Input({ title: '姓名' }),
      phone: f.Input({ title: '手机号', componentProps: { type: 'tel' } }),
      address: f.TextArea({ title: '收货地址' }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { name: '李四' } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
