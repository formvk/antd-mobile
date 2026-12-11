import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Input as AmInput } from 'antd-mobile'
import type { InputProps } from 'antd-mobile'

import { TextInput } from '../preview-text'

/**
 * antd-mobile Input 的 onChange 直接回传字符串，可与字段注入的 onChange（onInput）对接。
 * 这里仅把非字符串字段值（如 number）安全转成字符串，避免受控类型告警。
 */
export const Input: ReactFC<InputProps> = connect(
  AmInput,
  mapProps(props => ({
    ...props,
    value: props.value == null ? props.value : String(props.value),
  })),
  mapReadPretty(TextInput)
)
