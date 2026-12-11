import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  idCard?: string
  vertical?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({
    title: '姓名',
    decoratorProps: { extra: '与证件保持一致' },
  }),
  idCard: f.Input({
    title: '身份证号',
    decoratorProps: {
      feedbackStatus: 'warning',
      feedbackText: '该字段将加密存储',
    },
  }),
  vertical: f.Input({
    title: '垂直布局',
    decoratorProps: { layout: 'vertical' },
    componentProps: { placeholder: '标签在上，控件占满整行' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { name: '张三' } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
