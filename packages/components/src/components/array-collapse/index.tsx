import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { ISchema } from '@formvk/schema'
import { Badge, Card, Collapse, Empty } from 'antd-mobile'
import type { CollapseProps } from 'antd-mobile'
import cls from 'classnames'
import { useEffect, useState } from 'react'

import type { ArrayItemSchemaMode, ArrayTitleRender } from '../../shared'
import { getArrayItemSchema, isComponentOf, usePrefixCls } from '../../shared'
import { ArrayBase, ArrayBaseItem } from '../array-base'

export interface IArrayCollapseProps {
  defaultOpenPanelCount?: number
  itemSchemaMode?: ArrayItemSchemaMode
  /** 自定义面板标题，缺省渲染字段 title */
  renderTitle?: ArrayTitleRender
  accordion?: boolean
  className?: string
  style?: React.CSSProperties
}

const isAdditionComponent = (schema: ISchema) => isComponentOf(schema.component, 'Addition')
const isIndexComponent = (schema: ISchema) => isComponentOf(schema.component, 'Index')
const isRemoveComponent = (schema: ISchema) => isComponentOf(schema.component, 'Remove')
const isMoveUpComponent = (schema: ISchema) => isComponentOf(schema.component, 'MoveUp')
const isMoveDownComponent = (schema: ISchema) => isComponentOf(schema.component, 'MoveDown')
const isOperationComponent = (schema: ISchema) =>
  isAdditionComponent(schema) || isRemoveComponent(schema) || isMoveDownComponent(schema) || isMoveUpComponent(schema)

const takeDefaultActiveKeys = (field: ArrayField, count: number) => {
  const dataSource = Array.isArray(field.value) ? field.value : []
  return dataSource.slice(0, count).map((_, index) => String(field.getRecordKey(index)))
}

export const ArrayCollapse: ReactFC<IArrayCollapseProps> = observer(props => {
  const { itemSchemaMode, renderTitle, defaultOpenPanelCount = 5, accordion, ...restProps } = props
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  const prefixCls = usePrefixCls('array-collapse', restProps)
  const badgeCls = usePrefixCls('errors-badge')
  const [activeKeys, setActiveKeys] = useState<string[]>(() =>
    field ? takeDefaultActiveKeys(field, defaultOpenPanelCount) : []
  )
  const dataSource = Array.isArray(field?.value) ? field.value : []

  // Hook 必须早于条件返回，避免字段实例切换时 hooks 顺序变化
  useEffect(() => {
    if (field && !field.modified && dataSource.length) {
      setActiveKeys(takeDefaultActiveKeys(field, defaultOpenPanelCount))
    }
  }, [dataSource.length, field, defaultOpenPanelCount])

  if (!field) return null
  if (!schema) throw new Error('can not found schema object')

  const renderAddition = () =>
    schema.reduceProperties((addition, propertySchema, key) => {
      if (isAdditionComponent(propertySchema)) {
        return <RecursionField schema={propertySchema} name={key} />
      }
      return addition
    }, null)

  const renderEmpty = () => {
    if (dataSource.length) return null
    return (
      <Card className={cls(`${prefixCls}-item`, props.className)}>
        <Empty />
      </Card>
    )
  }

  // antd-mobile Collapse 的 accordion 与 activeKey/onChange 是联合类型（手风琴用单值，否则用数组），
  // 这里按运行时分支组装后整体断言，避免逐 prop 用 any
  const collapseProps = {
    accordion,
    activeKey: accordion ? (activeKeys[0] ?? null) : activeKeys,
    onChange: (key: string | string[] | null) => setActiveKeys(Array.isArray(key) ? key : key ? [key] : []),
  } as CollapseProps

  return (
    <ArrayBase
      onAdd={index => {
        if (field.recordKey) {
          const key = String(field.getRecordKey(index))
          setActiveKeys(keys => (keys.includes(key) ? keys : keys.concat(key)))
          return
        }
        setActiveKeys(keys => (keys.includes(String(index)) ? keys : keys.concat(String(index))))
      }}
    >
      <div className={prefixCls}>
        {renderEmpty()}
        <Collapse {...collapseProps} className={cls(`${prefixCls}-item`, props.className)}>
          {dataSource.map((item, index) => {
            const items = getArrayItemSchema(schema.items, index, itemSchemaMode)
            if (!items) return null
            const panelProps = field.query(`${field.address}.${index}`).get('componentProps')
            const panelSchemaProps = items.get('componentProps') || {}
            const path = field.address.concat(index)
            const errors = field.form.queryFeedbacks({ type: 'error', address: `${path}.**` })
            const headerText = renderTitle
              ? renderTitle(field, index)
              : panelProps?.header || panelSchemaProps.header || field.title

            const header = (
              <ArrayBaseItem index={index} record={() => field.value?.[index]}>
                <RecursionField
                  schema={items}
                  name={index}
                  filterProperties={propertySchema => isIndexComponent(propertySchema)}
                  onlyRenderProperties
                />
                {errors.length ? (
                  <Badge content={errors.length} wrapperClassName={badgeCls}>
                    {headerText}
                  </Badge>
                ) : (
                  headerText
                )}
              </ArrayBaseItem>
            )

            const extra = (
              <ArrayBaseItem index={index} record={item}>
                {panelProps?.extra}
                <RecursionField
                  schema={items}
                  name={index}
                  filterProperties={propertySchema => isOperationComponent(propertySchema)}
                  onlyRenderProperties
                />
              </ArrayBaseItem>
            )

            const content = (
              <RecursionField
                schema={items}
                name={index}
                filterProperties={propertySchema =>
                  !isIndexComponent(propertySchema) && !isOperationComponent(propertySchema)
                }
              />
            )

            return (
              <Collapse.Panel
                key={String(field.getRecordKey(index))}
                title={
                  <span>
                    {header}
                    {extra}
                  </span>
                }
                forceRender
              >
                <ArrayBaseItem index={index} record={item}>
                  {content}
                </ArrayBaseItem>
              </Collapse.Panel>
            )
          })}
        </Collapse>
        {renderAddition()}
      </div>
    </ArrayBase>
  )
})
