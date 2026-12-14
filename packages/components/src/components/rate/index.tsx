import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Rate as AmRate } from 'antd-mobile'
import type { RateProps } from 'antd-mobile'

import { TextRate } from '../preview-text'

export interface IRateProps extends RateProps {
  /** antd-mobile Rate 无 disabled，桥接层映射为 readOnly */
  disabled?: boolean
}

/**
 * antd-mobile Rate 没有 disabled，只有 readOnly；
 * 字段 pattern 为 disabled 或业务显式传 disabled 时都映射到 readOnly，
 * 同时保留业务显式传入的 readOnly，避免被字段默认值覆盖。
 */
export const Rate: ReactFC<IRateProps> = connect(
  AmRate,
  mapProps((props, field) => {
    const { disabled, ...rest } = props
    return {
      ...rest,
      readOnly: !!props.readOnly || !!disabled || !!field?.disabled,
    }
  }),
  mapReadPretty(TextRate)
)
