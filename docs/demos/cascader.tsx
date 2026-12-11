import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  region?: Array<string | number>
}

const schema = createSchema<FormValues>({
  region: f.Cascader({
    title: '所在地区',
    componentProps: {
      placeholder: '请选择地区',
      options: [
        {
          label: '浙江',
          value: 'zj',
          children: [
            { label: '杭州', value: 'hz', children: [{ label: '西湖区', value: 'xh' }] },
            { label: '宁波', value: 'nb' },
          ],
        },
        {
          label: '江苏',
          value: 'js',
          children: [{ label: '南京', value: 'nj' }],
        },
      ],
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
