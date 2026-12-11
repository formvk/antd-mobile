import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  channel?: string
  tags?: string[]
}

const schema = createSchema<FormValues>({
  channel: f.Selector({
    title: '来源渠道（单选）',
    componentProps: { columns: 3 },
    enum: [
      { label: 'App', value: 'app' },
      { label: 'Web', value: 'web' },
      { label: '线下', value: 'offline' },
    ],
  }),
  tags: f.Selector({
    title: '标签（多选）',
    componentProps: { multiple: true },
    enum: [
      { label: '新品', value: 'new' },
      { label: '促销', value: 'sale' },
      { label: '会员', value: 'vip' },
    ],
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
