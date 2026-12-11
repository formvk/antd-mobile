import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { TextArea as AmTextArea } from 'antd-mobile'
import type { TextAreaProps } from 'antd-mobile'

import { TextInput } from '../preview-text'

export const TextArea: ReactFC<TextAreaProps> = connect(
  AmTextArea,
  mapProps(props => ({
    ...props,
    value: props.value == null ? props.value : String(props.value),
  })),
  mapReadPretty(TextInput)
)
