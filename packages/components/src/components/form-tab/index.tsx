import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observable } from '@formvk/reactive'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { Schema, SchemaKey } from '@formvk/schema'
import { Tabs } from 'antd-mobile'
import type { TabsProps } from 'antd-mobile'
import cls from 'classnames'
import { useState } from 'react'

import { isComponentOf, usePrefixCls } from '../../shared'
import type { PassthroughProps } from '../../shared'

export interface IFormTab {
  activeKey?: string
  setActiveKey(key: string): void
}

export interface IFormTabProps extends Omit<TabsProps, 'children'> {
  formTab?: IFormTab
  children?: React.ReactNode
}

const useTabs = () => {
  const tabsField = useField()
  const schema = useFieldSchema()
  const tabs: { name: SchemaKey; props: PassthroughProps; schema: Schema }[] = []
  if (!tabsField || !schema) return tabs
  schema.mapProperties((tabSchema, name) => {
    const field = tabsField.query(tabsField.address.concat(name)).take()
    if (field?.display === 'none' || field?.display === 'hidden') return
    if (isComponentOf(tabSchema.component, 'TabPane')) {
      const schemaProps = tabSchema.get('componentProps') || {}
      const key = field?.componentProps?.key || schemaProps.key || name
      tabs.push({
        name,
        props: {
          ...schemaProps,
          ...field?.componentProps,
          // componentProps.title 优先，缺省回退到 schema 顶层 title
          title: field?.componentProps?.title ?? schemaProps.title ?? tabSchema.title,
          key,
        },
        schema: tabSchema,
      })
    }
  })
  return tabs
}

// formvk reactive 无 model/markRaw：用 observable 直接承载 activeKey，方法内写操作即响应式
export const createFormTab = (defaultActiveKey?: string): IFormTab => {
  const formTab = observable({
    activeKey: defaultActiveKey,
    setActiveKey(key: string) {
      formTab.activeKey = key
    },
  })
  return formTab
}

export const FormTab: ReactFC<IFormTabProps> = observer(props => {
  const { formTab, children: _children, className, style, activeKey: activeKeyProp, onChange, ...tabsProps } = props
  const tabs = useTabs()
  const [fallbackTab] = useState<IFormTab>(() => createFormTab())
  const mergedFormTab = formTab ?? fallbackTab
  const prefixCls = usePrefixCls('tab', props)
  const activeKey = activeKeyProp ?? mergedFormTab?.activeKey ?? undefined

  return (
    <div className={cls(prefixCls, className)} style={style}>
      <Tabs
        {...tabsProps}
        activeKey={activeKey ?? null}
        onChange={key => {
          onChange?.(key)
          mergedFormTab?.setActiveKey?.(key)
        }}
      >
        {tabs.map(({ props: tabProps, schema, name }, index) => (
          <Tabs.Tab
            key={tabProps.key ?? index}
            title={tabProps.title ?? tabProps.tab}
            forceRender={tabProps.forceRender ?? true}
            disabled={tabProps.disabled}
          >
            <RecursionField schema={schema} name={name} />
          </Tabs.Tab>
        ))}
      </Tabs>
    </div>
  )
})
