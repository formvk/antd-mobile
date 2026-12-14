import type { FC, PropsWithChildren } from 'react'

export interface ITabPaneProps {
  /** 面板标识 */
  key: string | number
  title?: React.ReactNode
  children?: React.ReactNode
  [key: string]: unknown
}

export interface ICollapsePanelProps {
  key: string | number
  title?: React.ReactNode
  children?: React.ReactNode
  [key: string]: unknown
}

export interface IStepPaneProps {
  title?: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  [key: string]: unknown
}

export interface IColumnProps {
  /** 栅格占位列数 */
  span?: number
  children?: React.ReactNode
  [key: string]: unknown
}

/**
 * 以下均为 schema 结构标记组件：自身不产出真实 UI，
 * 实际内容由 FormTab / FormCollapse / FormStep / FormGrid 读取 schema 后渲染。
 */
export const TabPane: FC<PropsWithChildren<ITabPaneProps>> = props => props.children
TabPane.displayName = 'TabPane'

export const CollapsePanel: FC<PropsWithChildren<ICollapsePanelProps>> = props => props.children
CollapsePanel.displayName = 'CollapsePanel'

export const StepPane: FC<PropsWithChildren<IStepPaneProps>> = props => props.children
StepPane.displayName = 'StepPane'

export const Column: FC<IColumnProps> = () => null
Column.displayName = 'Column'
