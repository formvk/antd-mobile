import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface Experience {
  company?: string
  years?: number
}
interface FormValues {
  experiences?: Experience[]
}

const schema = createSchema<FormValues>({
  experiences: f.ArrayCollapse(
    f.Object({
      index: f.Index(),
      company: f.Input({ title: '公司', required: true }),
      years: f.Stepper({ title: '在职年限' }),
      moveUp: f.MoveUp(),
      moveDown: f.MoveDown(),
      remove: f.Remove(),
    }),
    {
      componentProps: { defaultOpenPanelCount: 2 },
      properties: {
        add: f.Addition({ componentProps: { children: '新增经历' } }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({ values: { experiences: [{ company: 'A 公司' }, { company: 'B 公司' }] } })
  )
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
