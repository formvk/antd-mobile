import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  hobbies?: string[]
  subscribed?: boolean
}

const schema = createSchema<FormValues>({
  hobbies: f.CheckboxGroup({
    title: '兴趣爱好',
    enum: [
      { label: '阅读', value: 'reading' },
      { label: '运动', value: 'sports' },
      { label: '音乐', value: 'music' },
    ],
  }),
  subscribed: f.Checkbox({ title: '订阅更新通知' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { hobbies: ['reading'] } }))
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
