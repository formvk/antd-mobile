import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { SearchBar } from 'antd-mobile'
import type { SearchBarProps } from 'antd-mobile'

import { TextInput } from '../preview-text'

export const Search: ReactFC<SearchBarProps> = connect(
  SearchBar,
  mapProps(props => ({
    ...props,
    value: props.value == null ? props.value : String(props.value),
  })),
  mapReadPretty(TextInput)
)
