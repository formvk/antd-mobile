import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  remindAt?: string
}

const schema = createSchema<FormValues>({
  remindAt: f.TimePicker({
    title: '提醒时间',
    componentProps: { precision: 'minute', format: 'HH:mm', placeholder: '请选择时间' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
