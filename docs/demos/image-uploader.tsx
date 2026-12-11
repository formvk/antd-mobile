import { SchemaForm } from '@formvk/antd-mobile'
import { createForm, createSchema } from '@formvk/react'
import type { ImageUploadItem } from 'antd-mobile'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  images?: ImageUploadItem[]
}

// 演示用：本地读取为 dataURL，真实项目中应上传到 OSS / 服务端后返回 url
const readAsDataURL = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = reject
    reader.readAsDataURL(file)
  })

const schema = createSchema<FormValues>({
  images: f.ImageUploader({
    title: '凭证图片',
    componentProps: {
      maxCount: 3,
      accept: 'image/*',
      upload: async (file: File): Promise<ImageUploadItem> => {
        const url = await readAsDataURL(file)
        return { url }
      },
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  return <SchemaForm form={form} schema={schema} />
}

export default Demo
