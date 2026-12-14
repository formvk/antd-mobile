import { SchemaForm, createFormStep } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import { Button, Space } from 'antd-mobile'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  bio?: string
}

const formStep = createFormStep(0)

const schema = createSchema<FormValues>({
  step: f.FormStep({
    componentProps: { formStep },
    properties: {
      one: f.StepPane({
        title: '第一步',
        properties: { name: f.Input({ title: '姓名', required: true }) },
      }),
      two: f.StepPane({
        title: '第二步',
        properties: { bio: f.TextArea({ title: '简介' }) },
      }),
    },
  }),
})

// formStep 为响应式实例，用 observer 包裹才能让 allowBack / allowNext 驱动按钮状态更新
const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <div>
      <SchemaForm form={form} schema={schema} />
      <Space style={{ marginTop: 12 }}>
        <Button disabled={!formStep.allowBack} onClick={() => formStep.back()}>
          上一步
        </Button>
        <Button color="primary" disabled={!formStep.allowNext} onClick={() => formStep.next()}>
          下一步
        </Button>
      </Space>
    </div>
  )
})

export default Demo
