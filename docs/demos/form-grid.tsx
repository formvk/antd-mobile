import { SchemaForm, createFormGrid } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  full?: string
  first?: string
  second?: string
}

const formGrid = createFormGrid({ columns: 2, columnGap: 8, rowGap: 8 })

const schema = createSchema<FormValues>({
  grid: f.FormGrid({
    componentProps: { grid: formGrid },
    properties: {
      full: f.Column({
        componentProps: { span: 2 },
        properties: { full: f.Input({ title: '占两列' }) },
      }),
      first: f.Column({ properties: { first: f.Input({ title: '第一列' }) } }),
      second: f.Column({ properties: { second: f.Input({ title: '第二列' }) } }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
