import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  score?: number
}

const schema = createSchema<FormValues>({
  score: f.Rate({
    title: '满意度',
    componentProps: { count: 5, allowHalf: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { score: 4 } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
