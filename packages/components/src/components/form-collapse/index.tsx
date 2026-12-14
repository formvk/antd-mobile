import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observable } from '@formvk/reactive'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { Schema, SchemaKey } from '@formvk/schema'
import { toArr } from '@formvk/shared'
import { Collapse } from 'antd-mobile'
import type { CollapseProps } from 'antd-mobile'
import cls from 'classnames'
import { useState } from 'react'

import { isComponentOf, usePrefixCls } from '../../shared'
import type { PassthroughProps } from '../../shared'

type ActiveKeys = string | number | Array<string | number>
type ActiveKey = string | number

export interface IFormCollapse {
  activeKeys: ActiveKeys
  hasActiveKey(key: ActiveKey): boolean
  setActiveKeys(key: ActiveKeys): void
  addActiveKey(key: ActiveKey): void
  removeActiveKey(key: ActiveKey): void
  toggleActiveKey(key: ActiveKey): void
}

export interface IFormCollapseProps {
  formCollapse?: IFormCollapse
  accordion?: boolean
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
  onChange?: (activeKeys: string | string[] | null) => void
  /** 初始展开的面板 key，仅未受控时生效 */
  defaultActiveKey?: ActiveKeys
  [key: string]: unknown
}

const usePanels = () => {
  const collapseField = useField()
  const schema = useFieldSchema()
  const panels: { name: SchemaKey; key: SchemaKey; props: PassthroughProps; schema: Schema }[] = []
  if (!collapseField || !schema) return panels
  schema.mapProperties((panelSchema, name) => {
    const field = collapseField.query(collapseField.address.concat(name)).take()
    if (field?.display === 'none' || field?.display === 'hidden') return
    if (isComponentOf(panelSchema.component, 'CollapsePanel')) {
      const panelProps = {
        title: panelSchema.get('title') || field?.title,
        ...(panelSchema.get('componentProps') || {}),
        ...field?.componentProps,
      }
      const key = panelProps.key || name
      delete panelProps.key
      panels.push({ name, key, props: panelProps, schema: panelSchema })
    }
  })
  return panels
}

// formvk reactive 无 model/markRaw：observable 承载 activeKeys，方法闭包自引用
export const createFormCollapse = (defaultActiveKeys?: ActiveKeys): IFormCollapse => {
  const formCollapse = observable({
    activeKeys: defaultActiveKeys as ActiveKeys,
    setActiveKeys(keys: ActiveKeys) {
      formCollapse.activeKeys = keys
    },
    hasActiveKey(key: ActiveKey) {
      if (Array.isArray(formCollapse.activeKeys)) return formCollapse.activeKeys.includes(key)
      return formCollapse.activeKeys === key
    },
    addActiveKey(key: ActiveKey) {
      if (formCollapse.hasActiveKey(key)) return
      formCollapse.activeKeys = toArr(formCollapse.activeKeys).concat(key)
    },
    removeActiveKey(key: ActiveKey) {
      if (Array.isArray(formCollapse.activeKeys)) {
        formCollapse.activeKeys = formCollapse.activeKeys.filter(item => item !== key)
      } else {
        formCollapse.activeKeys = ''
      }
    },
    toggleActiveKey(key: ActiveKey) {
      if (formCollapse.hasActiveKey(key)) {
        formCollapse.removeActiveKey(key)
      } else {
        formCollapse.addActiveKey(key)
      }
    },
  })
  return formCollapse
}

export const FormCollapse: ReactFC<IFormCollapseProps> = observer(props => {
  const { formCollapse, accordion, children: _children, ...rest } = props
  const panels = usePanels()
  const prefixCls = usePrefixCls('collapse', rest)
  const [fallbackCollapse] = useState<IFormCollapse>(() => createFormCollapse(rest.defaultActiveKey))
  const mergedFormCollapse = formCollapse ?? fallbackCollapse

  const takeActiveKeys = (): string[] | string => {
    const fromContext = mergedFormCollapse?.activeKeys
    if (accordion) {
      const arr = toArr(fromContext)
      return arr.length ? String(arr[0]) : ((panels[0]?.key as string) ?? '')
    }
    if (fromContext !== undefined && fromContext !== '') return toArr(fromContext).map(String)
    return panels.map(item => String(item.key))
  }

  // antd-mobile Collapse 的 accordion 与 activeKey/onChange 是联合类型（手风琴用单值，否则用数组），
  // 这里按运行时分支组装后整体断言，避免逐 prop 用 any
  const collapseProps = {
    accordion,
    activeKey: takeActiveKeys(),
    onChange: (key: string | string[] | null) => {
      rest.onChange?.(key)
      mergedFormCollapse?.setActiveKeys?.(key ?? '')
    },
  } as CollapseProps

  return (
    <Collapse {...collapseProps} className={cls(prefixCls, rest.className)} style={rest.style}>
      {panels.map(({ props: panelProps, schema, name, key }) => (
        <Collapse.Panel
          key={String(key)}
          title={panelProps.title}
          disabled={panelProps.disabled}
          forceRender={panelProps.forceRender ?? true}
        >
          <RecursionField schema={schema} name={name} />
        </Collapse.Panel>
      ))}
    </Collapse>
  )
})
