import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  enabled?: boolean
}

const schema = createSchema<FormValues>({
  enabled: f.Switch({ title: '开启消息通知' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { enabled: true } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
