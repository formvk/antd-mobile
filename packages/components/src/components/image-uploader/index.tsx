import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { ImageUploader as AmImageUploader } from 'antd-mobile'
import type { ImageUploaderProps } from 'antd-mobile'

import { TextImageUploader } from '../preview-text'

/**
 * ImageUploader 的 value / onChange 协议（ImageUploadItem[]）与字段一致，
 * 上传逻辑 upload 由 componentProps 注入；阅读态渲染缩略图。
 */
export const ImageUploader: ReactFC<ImageUploaderProps> = connect(AmImageUploader, mapReadPretty(TextImageUploader))
