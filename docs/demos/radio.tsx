import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  gender?: string
  agree?: boolean
}

const schema = createSchema<FormValues>({
  gender: f.RadioGroup({
    title: '性别',
    enum: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' },
    ],
  }),
  agree: f.Radio({ title: '仅本人可见' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
