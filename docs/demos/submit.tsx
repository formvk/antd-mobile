import { SchemaForm, Submit } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名', required: true }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm
      form={form}
      schema={schema}
      onAutoSubmit={async () => {
        await new Promise(resolve => setTimeout(resolve, 800))
      }}
    >
      <Submit>提交</Submit>
    </SchemaForm>
  )
}

export default Demo
