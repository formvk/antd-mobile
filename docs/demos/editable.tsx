import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  email?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名', decorator: 'Editable' }),
  email: f.Input({ title: '邮箱', decorator: 'Editable', validator: 'email' }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      pattern: 'editable',
      values: { name: 'Alice', email: 'alice@example.com' },
    })
  )
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
