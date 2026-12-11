import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  range?: [number, number]
}

const schema = createSchema<FormValues>({
  range: f.Slider({
    title: '价格区间',
    componentProps: { range: true, min: 0, max: 100, ticks: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { range: [20, 80] } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
