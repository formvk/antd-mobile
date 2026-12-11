import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { ISchema } from '@formvk/schema'
import { Card, Empty } from 'antd-mobile'
import type { CardProps } from 'antd-mobile'
import cls from 'classnames'

import type { ArrayItemSchemaMode, ArrayTitleRender } from '../../shared'
import { getArrayItemSchema, isComponentOf, usePrefixCls } from '../../shared'
import { ArrayBase, ArrayBaseItem } from '../array-base'

const isAdditionComponent = (schema: ISchema) => isComponentOf(schema.component, 'Addition')
const isIndexComponent = (schema: ISchema) => isComponentOf(schema.component, 'Index')
const isRemoveComponent = (schema: ISchema) => isComponentOf(schema.component, 'Remove')
const isCopyComponent = (schema: ISchema) => isComponentOf(schema.component, 'Copy')
const isMoveUpComponent = (schema: ISchema) => isComponentOf(schema.component, 'MoveUp')
const isMoveDownComponent = (schema: ISchema) => isComponentOf(schema.component, 'MoveDown')
const isOperationComponent = (schema: ISchema) =>
  isAdditionComponent(schema) ||
  isRemoveComponent(schema) ||
  isCopyComponent(schema) ||
  isMoveDownComponent(schema) ||
  isMoveUpComponent(schema)

export interface IArrayCardsProps extends CardProps {
  itemSchemaMode?: ArrayItemSchemaMode
  /** 自定义数组项标题，缺省渲染字段 title */
  renderTitle?: ArrayTitleRender
}

export const ArrayCards: ReactFC<IArrayCardsProps> = observer(props => {
  const { itemSchemaMode, renderTitle, ...restProps } = props
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  if (!field) return null
  if (!schema) throw new Error('can not found schema object')

  const dataSource = Array.isArray(field.value) ? field.value : []
  const prefixCls = usePrefixCls('array-cards', props)

  const renderItems = () =>
    dataSource.map((_, index) => {
      const items = getArrayItemSchema(schema.items, index, itemSchemaMode)
      const title = (
        <span>
          {items ? (
            <RecursionField
              schema={items}
              name={index}
              filterProperties={propertySchema => isIndexComponent(propertySchema)}
              onlyRenderProperties
            />
          ) : null}
          {renderTitle ? renderTitle(field, index) : restProps.title || field.title}
        </span>
      )
      const extra = (
        <span>
          {items ? (
            <RecursionField
              schema={items}
              name={index}
              filterProperties={propertySchema => isOperationComponent(propertySchema)}
              onlyRenderProperties
            />
          ) : null}
          {restProps.extra}
        </span>
      )
      const content = items ? (
        <RecursionField
          schema={items}
          name={index}
          filterProperties={propertySchema =>
            !isIndexComponent(propertySchema) && !isOperationComponent(propertySchema)
          }
        />
      ) : null

      return (
        <ArrayBaseItem key={field.getRecordKey(index)} index={index} record={() => field.value?.[index]}>
          <Card {...restProps} className={cls(`${prefixCls}-item`, props.className)} title={title} extra={extra}>
            {content}
          </Card>
        </ArrayBaseItem>
      )
    })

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
      <Card className={cls(`${prefixCls}-item`, props.className)} title={restProps.title || field.title}>
        <Empty />
      </Card>
    )
  }

  return (
    <ArrayBase>
      <div className={prefixCls}>
        {renderEmpty()}
        {renderItems()}
        {renderAddition()}
      </div>
    </ArrayBase>
  )
})
