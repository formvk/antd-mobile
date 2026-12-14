import type { Schema } from '@formvk/react'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observable } from '@formvk/reactive'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { SchemaKey } from '@formvk/schema'
import { Grid } from 'antd-mobile'
import cls from 'classnames'
import { useMemo, useState } from 'react'

import { isComponentOf, usePrefixCls } from '../../shared'
import type { PassthroughProps } from '../../shared'

export interface IFormGridState {
  columns: number
  columnGap?: number | string
  rowGap?: number | string
  setColumns(columns: number): void
}

export interface IFormGridProps {
  grid?: IFormGridState
  /** 栅格列数，默认 2 */
  columns?: number
  columnGap?: number | string
  rowGap?: number | string
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export interface IGridColumnProps {
  /** 占用列数，对应 antd-mobile Grid.Item 的 span */
  span?: number
  /** 兼容桌面端命名 */
  gridSpan?: number
  className?: string
  style?: React.CSSProperties
}

// observable 承载栅格状态，setColumns 写入即响应式；先声明对象再在方法内闭包自引用
export const createFormGrid = (
  options: { columns?: number; columnGap?: number | string; rowGap?: number | string } = {}
): IFormGridState => {
  const formGrid: IFormGridState = observable({
    columns: options.columns ?? 2,
    columnGap: options.columnGap,
    rowGap: options.rowGap,
    setColumns(columns: number) {
      formGrid.columns = columns
    },
  })
  return formGrid
}

const useColumns = () => {
  const gridField = useField()
  const schema = useFieldSchema()
  const columns: { name: SchemaKey; props: PassthroughProps; schema: Schema }[] = []
  if (!gridField || !schema) return columns
  schema.mapProperties((columnSchema, name) => {
    if (isComponentOf(columnSchema.component, 'Column')) {
      columns.push({ name, props: columnSchema.get('componentProps') || {}, schema: columnSchema })
    }
  })
  return columns
}

const InternalFormGrid: ReactFC<IFormGridProps> = observer(props => {
  const { grid, columns: columnsProp, columnGap, rowGap, className, style, children, ...rest } = props
  const schemaColumns = useColumns()
  const [fallbackGrid] = useState<IFormGridState>(() => createFormGrid())
  const mergedGrid = grid ?? fallbackGrid
  const prefixCls = usePrefixCls('grid', rest)

  const columns = columnsProp ?? mergedGrid?.columns ?? 2
  const gap = useMemo<[number | string, number | string]>(
    () => [columnGap ?? mergedGrid?.columnGap ?? 8, rowGap ?? mergedGrid?.rowGap ?? 8],
    [columnGap, rowGap, mergedGrid]
  )

  return (
    <Grid columns={columns} gap={gap} className={cls(prefixCls, className)} style={style}>
      {children
        ? children
        : schemaColumns.map(({ name, props: columnProps, schema }) => (
            <Grid.Item key={String(name)} span={columnProps.span ?? columnProps.gridSpan ?? 1}>
              <RecursionField name={name} schema={schema} />
            </Grid.Item>
          ))}
    </Grid>
  )
})

export const FormGrid = InternalFormGrid
