import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  pwd?: string
}

const schema = createSchema<FormValues>({
  pwd: f.Password({
    title: '登录密码',
    componentProps: { placeholder: '请输入密码', visibilityToggle: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
