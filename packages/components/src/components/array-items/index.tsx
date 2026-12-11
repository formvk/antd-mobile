import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { ISchema } from '@formvk/schema'
import cls from 'classnames'
import type { HTMLAttributes } from 'react'

import { getArrayItemSchema, isComponentOf, usePrefixCls } from '../../shared'
import type { ArrayItemSchemaMode } from '../../shared'
import { ArrayBase } from '../array-base'
import type { IArrayBaseProps } from '../array-base'
import { ArrayBaseItem } from '../array-base'

const isAdditionComponent = (schema: ISchema) => isComponentOf(schema.component, 'Addition')

const useAddition = () => {
  const schema = useFieldSchema()
  return schema?.reduceProperties((addition, propertySchema, key) => {
    if (isAdditionComponent(propertySchema)) {
      return <RecursionField schema={propertySchema} name={key} />
    }
    return addition
  }, null)
}

export interface IArrayItemsProps extends Omit<HTMLAttributes<HTMLDivElement>, keyof IArrayBaseProps>, IArrayBaseProps {
  /**
   * `items` 为数组（元组）时，索引超出元组长度的 schema 取用策略
   * @default 'first'
   */
  itemSchemaMode?: ArrayItemSchemaMode
}

const InternalArrayItems: ReactFC<IArrayItemsProps> = observer(props => {
  const { itemSchemaMode, onAdd, onCopy, onRemove, onMoveUp, onMoveDown, ...restProps } = props
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  const prefixCls = usePrefixCls('array-items')
  const addition = useAddition()

  if (!field) return null
  if (!schema) throw new Error('can not found schema object')

  const dataSource = Array.isArray(field.value) ? field.value : []

  return (
    <ArrayBase onAdd={onAdd} onCopy={onCopy} onRemove={onRemove} onMoveUp={onMoveUp} onMoveDown={onMoveDown}>
      <div {...restProps} className={cls(prefixCls, props.className)}>
        <div className={`${prefixCls}-list`}>
          {dataSource.map((_, index) => {
            const items = getArrayItemSchema(schema.items, index, itemSchemaMode)
            return (
              <ArrayBaseItem key={field.getRecordKey(index)} index={index} record={() => field.value?.[index]}>
                <div className={`${prefixCls}-item`}>
                  <div className={`${prefixCls}-item-inner`}>
                    {items ? <RecursionField schema={items} name={index} /> : null}
                  </div>
                </div>
              </ArrayBaseItem>
            )
          })}
        </div>
        {addition ? <div className={`${prefixCls}-addition`}>{addition}</div> : null}
      </div>
    </ArrayBase>
  )
})

export const ArrayItems = InternalArrayItems
