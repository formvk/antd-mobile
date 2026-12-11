import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface User {
  name?: string
  email?: string
}
interface FormValues {
  users?: User[]
}

const schema = createSchema<FormValues>({
  users: f.ArrayItems(
    f.Object({
      name: f.Input({ title: '姓名', required: true }),
      email: f.Input({ title: '邮箱' }),
      remove: f.Remove(),
    }),
    {
      properties: {
        add: f.Addition({ componentProps: { children: '新增成员' } }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { users: [{ name: 'Alice', email: 'a@x.com' }] } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
