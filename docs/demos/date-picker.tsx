import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  birthday?: string
}

const schema = createSchema<FormValues>({
  birthday: f.DatePicker({
    title: '出生日期',
    componentProps: {
      precision: 'day',
      format: 'YYYY-MM-DD',
      placeholder: '请选择日期',
      max: new Date(),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
