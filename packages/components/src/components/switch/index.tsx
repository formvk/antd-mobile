import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Switch as AmSwitch } from 'antd-mobile'
import type { SwitchProps } from 'antd-mobile'

import { TextSwitch } from '../preview-text'

/**
 * Switch 用 checked 表达布尔值，把字段 value 映射到 checked；
 * 其 onChange(checked: boolean) 直接回传布尔值，可对接字段 onInput。
 */
export const Switch: ReactFC<SwitchProps> = connect(
  AmSwitch,
  mapProps(
    {
      value: 'checked',
    },
    props => {
      delete props['value']
      return { ...props }
    }
  ),
  mapReadPretty(TextSwitch)
)
