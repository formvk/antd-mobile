import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Segmented as AmSegmented } from 'antd-mobile'
import type { SegmentedProps } from 'antd-mobile'

import { TextSelect } from '../preview-text'

export interface ISegmentedProps extends SegmentedProps {}

export const Segmented: ReactFC<ISegmentedProps> = connect(
  AmSegmented,
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextSelect)
)
