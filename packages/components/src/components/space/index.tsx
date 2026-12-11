import { Space as AmSpace } from 'antd-mobile'
import type { SpaceProps } from 'antd-mobile'
import { createElement } from 'react'
import type { FC, PropsWithChildren } from 'react'

import { useFormLayout } from '../../hooks'

/**
 * 间距容器：未显式传 gap 时回退到 FormLayout 下发的 spaceGap，
 * 其余 props 与 antd-mobile Space 完全一致。
 */
export const Space: FC<PropsWithChildren<SpaceProps>> = props => {
  const layout = useFormLayout()
  return createElement(AmSpace, {
    ...props,
    style: {
      '--gap': props.style?.['--gap'] ?? (layout?.spaceGap ? `${layout.spaceGap}px` : undefined),
      ...props.style,
    },
  })
}
