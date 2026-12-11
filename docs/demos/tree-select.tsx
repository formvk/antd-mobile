import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  departments?: string[]
}

const schema = createSchema<FormValues>({
  departments: f.TreeSelect({
    title: '负责部门',
    enum: [
      {
        label: '技术中心',
        value: 'tech',
        children: [
          { label: '前端组', value: 'fe' },
          { label: '后端组', value: 'be' },
        ],
      },
      { label: '产品中心', value: 'product' },
    ],
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { departments: ['fe'] } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
