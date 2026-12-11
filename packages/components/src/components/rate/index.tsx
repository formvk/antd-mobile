import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Rate as AmRate } from 'antd-mobile'
import type { RateProps } from 'antd-mobile'

import { TextRate } from '../preview-text'

/**
 * antd-mobile Rate 没有 disabled，只有 readOnly；
 * 把字段按 pattern 注入的 disabled 映射到 readOnly，保证禁用态不可交互。
 */
export const Rate: ReactFC<RateProps> = connect(
  AmRate,
  mapProps({
    disabled: 'readOnly',
  }),
  mapReadPretty(TextRate)
)
