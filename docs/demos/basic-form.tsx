import { SchemaForm, Submit } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  channel?: string
  enabled?: boolean
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  channel: f.Selector({
    title: '常用渠道',
    enum: [
      { label: 'App', value: 'app' },
      { label: 'Web', value: 'web' },
      { label: '小程序', value: 'mini' },
    ],
  }),
  enabled: f.Switch({ title: '接收通知' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { username: 'alice', enabled: true } }))

  return (
    <SchemaForm
      form={form}
      schema={schema}
      onAutoSubmit={() => {
        // 真机环境可在此调用 Toast.show 或跳转
      }}
    >
      <Submit block>提交</Submit>
    </SchemaForm>
  )
}

export default Demo
