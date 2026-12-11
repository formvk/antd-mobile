import type { ComponentType, FC, ReactNode } from 'react'

import { OptionsProvider } from '@/form-components'

interface IDemoThemeProps {
  children?: ReactNode
}

/**
 * 文档 demo 统一容器：OptionsProvider 由文档侧基于包导出的组件映射创建，
 * demo 内即可直接使用 f 构造器。
 * antd-mobile 无桌面版 ConfigProvider 主题算法，明暗跟随站点 CSS 变量即可。
 */
export const DemoTheme: FC<IDemoThemeProps> = props => <OptionsProvider>{props.children}</OptionsProvider>

/** 为 demo 默认导出注入 OptionsProvider */
export const withDemoTheme = <Props extends object>(Demo: ComponentType<Props>) => {
  const ThemedDemo: FC<Props> = props => (
    <DemoTheme>
      <Demo {...props} />
    </DemoTheme>
  )
  ThemedDemo.displayName = `withDemoTheme(${Demo.displayName ?? Demo.name ?? 'Demo'})`
  return ThemedDemo
}
