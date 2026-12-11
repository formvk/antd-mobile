import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observable } from '@formvk/reactive'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { Schema, SchemaKey } from '@formvk/schema'
import { toArr } from '@formvk/shared'
import { Collapse } from 'antd-mobile'
import cls from 'classnames'
import { useState } from 'react'

import { isComponentOf, usePrefixCls } from '../../shared'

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
  [key: string]: any
}

const usePanels = () => {
  const collapseField = useField()
  const schema = useFieldSchema()
  const panels: { name: SchemaKey; key: SchemaKey; props: any; schema: Schema }[] = []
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

  return (
    <Collapse
      accordion={accordion as any}
      className={cls(prefixCls, rest.className)}
      activeKey={takeActiveKeys() as any}
      onChange={(key: any) => {
        rest.onChange?.(key)
        mergedFormCollapse?.setActiveKeys?.(key)
      }}
    >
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
