export * from './array-components'
export * from './void-components'
export * from './field-components'

// 省略文本是纯展示组件，不属于字段/无值注册桶，单独导出
export * from './ellipsis-text'

// 受控实例工厂不属于组件映射，单独从包根导出
export { createFormCollapse } from './form-collapse'
export { createFormGrid } from './form-grid'
export { createFormStep } from './form-step'
export { createFormTab } from './form-tab'

// 分类命名空间，便于 createSchemaOptions 按类别注册
export * as arrayComponents from './array-components'
export * as voidComponents from './void-components'
export * as fieldComponents from './field-components'
