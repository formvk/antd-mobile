import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  a?: string
  b?: string
  c?: string
}

const schema = createSchema<FormValues>({
  spaced: f.Space({
    componentProps: { direction: 'vertical', style: { '--gap': '16px' } },
    properties: {
      a: f.Input({ title: '字段 A' }),
      b: f.Input({ title: '字段 B' }),
      c: f.Input({ title: '字段 C' }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
