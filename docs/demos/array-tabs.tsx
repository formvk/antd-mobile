import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface Member {
  name?: string
  role?: string
}
interface FormValues {
  members?: Member[]
}

const schema = createSchema<FormValues>({
  members: f.ArrayTabs(
    f.Object({
      name: f.Input({ title: '姓名', required: true }),
      role: f.Input({ title: '角色' }),
      remove: f.Remove(),
    }),
    {
      properties: {
        add: f.Addition({ componentProps: { children: '添加成员' } }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { members: [{ name: 'Alice' }, { name: 'Bob' }] } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
