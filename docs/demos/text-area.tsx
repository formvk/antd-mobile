import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  bio?: string
}

const schema = createSchema<FormValues>({
  bio: f.TextArea({
    title: '个人简介',
    componentProps: { placeholder: '介绍一下自己吧', rows: 3, maxLength: 200, showCount: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
