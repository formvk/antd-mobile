import { SchemaForm, createFormCollapse } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  bio?: string
}

const formCollapse = createFormCollapse(['base'])

const schema = createSchema<FormValues>({
  collapse: f.FormCollapse({
    componentProps: { formCollapse },
    properties: {
      base: f.CollapsePanel({
        title: '基本信息',
        properties: { name: f.Input({ title: '姓名' }) },
      }),
      more: f.CollapsePanel({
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
