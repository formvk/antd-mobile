import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  channel?: string
  tags?: string[]
  enabled?: boolean
  empty?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名' }),
  channel: f.Selector({
    title: '渠道',
    enum: [
      { label: 'App', value: 'app' },
      { label: 'Web', value: 'web' },
    ],
  }),
  tags: f.CheckboxGroup({
    title: '标签',
    enum: [
      { label: '新品', value: 'new' },
      { label: '会员', value: 'vip' },
    ],
  }),
  enabled: f.Switch({ title: '已启用' }),
  empty: f.Input({ title: '空值字段' }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      pattern: 'readPretty',
      values: { name: 'Alice', channel: 'app', tags: ['new', 'vip'], enabled: true },
    })
  )
  return <SchemaForm form={form} schema={schema} previewTextPlaceholder="—" />
}

export default Demo
