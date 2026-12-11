import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface Address {
  receiver?: string
  detail?: string
}
interface FormValues {
  addresses?: Address[]
}

const schema = createSchema<FormValues>({
  addresses: f.ArrayCards(
    f.Object({
      index: f.Index(),
      receiver: f.Input({ title: '收货人', required: true }),
      detail: f.Input({ title: '详细地址' }),
      copy: f.Copy(),
      remove: f.Remove(),
    }),
    {
      properties: {
        add: f.Addition({ componentProps: { children: '新增地址' } }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { addresses: [{ receiver: '张三' }] } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
