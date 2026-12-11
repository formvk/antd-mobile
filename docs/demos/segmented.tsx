import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  size?: string
}

const schema = createSchema<FormValues>({
  size: f.Segmented({
    title: '规格',
    enum: [
      { label: '小', value: 's' },
      { label: '中', value: 'm' },
      { label: '大', value: 'l' },
    ],
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { size: 'm' } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
