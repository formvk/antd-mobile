import { SchemaForm, Submit } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  city?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名', required: true }),
  city: f.Input({
    title: '城市',
    componentProps: { placeholder: '{{ $placeholder }}' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm
      form={form}
      schema={schema}
      scope={{ $placeholder: '通过 scope 注入的占位文案' }}
      previewTextPlaceholder="—"
    >
      <Submit>提交</Submit>
    </SchemaForm>
  )
}

export default Demo
