import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  count?: number
}

const schema = createSchema<FormValues>({
  count: f.Stepper({
    title: '数量',
    componentProps: { min: 0, max: 99, step: 1, digits: 0 },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { count: 1 } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
