import cls from 'classnames'
import type { FC, PropsWithChildren } from 'react'

import { FormLayoutContext } from '../../hooks'
import type { IFormLayoutContext } from '../../hooks'
import { usePrefixCls } from '../../shared'

export type { IFormLayoutContext }

export type IFormLayoutProps = IFormLayoutContext & {
  className?: string
  style?: React.CSSProperties
}

/**
 * 表单级布局配置：通过上下文向全部 FormItem / Space 下发，
 * 字段级同名 props 仍可单独覆盖（在各消费组件内优先取 props）。
 */
export const FormLayout: FC<PropsWithChildren<IFormLayoutProps>> = props => {
  const { children, className, style, ...layout } = props
  const prefixCls = usePrefixCls('layout', layout)

  return (
    <FormLayoutContext.Provider value={layout}>
      <div
        className={cls(prefixCls, className, {
          [`${prefixCls}-inset`]: layout.inset,
          [`${prefixCls}-bordered`]: layout.bordered,
        })}
        style={style}
      >
        {children}
      </div>
    </FormLayoutContext.Provider>
  )
}
