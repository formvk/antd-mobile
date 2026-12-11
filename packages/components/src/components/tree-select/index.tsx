import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { TreeSelect as AmTreeSelect } from 'antd-mobile'
import type { TreeSelectProps } from 'antd-mobile'

import { TextTreeSelect } from '../preview-text'

export interface ITreeSelectProps extends Omit<TreeSelectProps, 'options'> {
  options?: TreeSelectProps['options']
}

const BaseTreeSelect: ReactFC<ITreeSelectProps> = props => {
  const { options = [], ...rest } = props
  return <AmTreeSelect {...(rest as TreeSelectProps)} options={options} />
}

/**
 * antd-mobile TreeSelect 的值恒为 string[]、options 为树形数据，
 * 这里把 schema enum（field.dataSource）映射到 options，阅读态走 TextTreeSelect。
 */
export const TreeSelect: ReactFC<ITreeSelectProps> = connect(
  BaseTreeSelect,
  mapProps({ dataSource: 'options' }),
  mapReadPretty(TextTreeSelect)
)
