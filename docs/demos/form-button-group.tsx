import { FormButtonGroup, Reset, SchemaForm, Submit } from '@formvk/antd-mobile'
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
    <SchemaForm form={form} schema={schema}>
      <FormButtonGroup style={{ marginTop: 12 }}>
        <Submit>提交</Submit>
        <Reset>重置</Reset>
      </FormButtonGroup>
    </SchemaForm>
  )
}

export default Demo
