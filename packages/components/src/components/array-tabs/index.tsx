import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { ISchema } from '@formvk/schema'
import { Badge, Tabs } from 'antd-mobile'
import { useState } from 'react'
import type { FC, PropsWithChildren, ReactNode } from 'react'

import type { ArrayItemSchemaMode, ArrayTitleRender } from '../../shared'
import { getArrayItemSchema, isComponentOf, usePrefixCls } from '../../shared'
import { ArrayBase } from '../array-base'

export interface IArrayTabsProps {
  /**
   * `items` 为数组（元组）时，索引超出元组长度的 schema 取用策略
   * @default 'first'
   */
  itemSchemaMode?: ArrayItemSchemaMode
  /** 自定义标签标题，缺省渲染字段 title + 序号 */
  renderTitle?: ArrayTitleRender
  className?: string
  style?: React.CSSProperties
}

const isAdditionComponent = (schema: ISchema) => isComponentOf(schema.component, 'Addition')

interface IFeedbackBadgeProps {
  index: number
  title?: ReactNode
}

const FeedbackBadge: ReactFC<IFeedbackBadgeProps> = observer(props => {
  const field = useField<ArrayField>()
  const badgeCls = usePrefixCls('errors-badge')
  if (!field) return null
  const tab = props.title === undefined ? `${field.title || 'Untitled'} ${props.index + 1}` : props.title
  // 用字段路径精确匹配，避免索引 1 命中 items.10 等前缀相同项
  const path = field.address.concat(props.index)
  const errors = field.form.queryFeedbacks({ type: 'error', address: `${path}.**` })
  if (errors.length) {
    return (
      <Badge content={errors.length} wrapperClassName={badgeCls}>
        {tab}
      </Badge>
    )
  }
  return tab
})

export const ArrayTabs: FC<PropsWithChildren<IArrayTabsProps>> = observer(props => {
  const { itemSchemaMode, renderTitle, ...restProps } = props
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const prefixCls = usePrefixCls('array-tabs', restProps)
  if (!field || !schema) return null

  const dataSource = Array.isArray(field.value) ? field.value : []
  const getKey = (index: number) => String(field.getRecordKey(index))
  const tabKeys = dataSource.map((_, index) => getKey(index))
  const mergedActiveKey = activeKey && tabKeys.includes(activeKey) ? activeKey : tabKeys[0]

  const addition = schema.reduceProperties((additionNode, propertySchema, key) => {
    if (isAdditionComponent(propertySchema)) {
      return <RecursionField schema={propertySchema} name={key} />
    }
    return additionNode
  }, null)

  return (
    <ArrayBase>
      <div className={prefixCls}>
        {dataSource.length ? (
          <Tabs activeKey={mergedActiveKey ?? null} onChange={setActiveKey}>
            {dataSource.map((_, index) => {
              const items = getArrayItemSchema(schema.items, index, itemSchemaMode)
              return (
                <Tabs.Tab
                  key={getKey(index)}
                  title={<FeedbackBadge index={index} title={renderTitle ? renderTitle(field, index) : undefined} />}
                  forceRender
                >
                  {items ? <RecursionField schema={items} name={index} /> : null}
                </Tabs.Tab>
              )
            })}
          </Tabs>
        ) : null}
        {addition ? <div className={`${prefixCls}-addition`}>{addition}</div> : null}
      </div>
    </ArrayBase>
  )
})
