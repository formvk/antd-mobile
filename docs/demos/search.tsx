import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  keyword?: string
}

const schema = createSchema<FormValues>({
  keyword: f.Search({
    title: '搜索',
    componentProps: { placeholder: '输入关键词', showCancelButton: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
