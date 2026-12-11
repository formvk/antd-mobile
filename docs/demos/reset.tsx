import { Reset, SchemaForm, Submit } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { name: '初始值' } }))

  return (
    <SchemaForm form={form} schema={schema}>
      <Submit>提交</Submit>
      <Reset forceClear style={{ marginTop: 8 }}>
        重置（清空值）
      </Reset>
    </SchemaForm>
  )
}

export default Demo
