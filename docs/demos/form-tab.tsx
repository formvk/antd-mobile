import { SchemaForm, createFormTab } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  bio?: string
}

const formTab = createFormTab('base')

const schema = createSchema<FormValues>({
  tabs: f.FormTab({
    componentProps: { formTab },
    properties: {
      base: f.TabPane({
        title: '基本信息',
        properties: { name: f.Input({ title: '姓名' }) },
      }),
      more: f.TabPane({
        title: '详细信息',
        properties: { bio: f.TextArea({ title: '简介' }) },
      }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
