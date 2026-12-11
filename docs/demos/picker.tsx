import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  city?: Array<string | number | null>
}

const schema = createSchema<FormValues>({
  city: f.Picker({
    title: '城市',
    componentProps: {
      placeholder: '请选择城市',
      columns: [
        [
          { label: '北京', value: 'bj' },
          { label: '上海', value: 'sh' },
          { label: '广州', value: 'gz' },
        ],
      ],
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
