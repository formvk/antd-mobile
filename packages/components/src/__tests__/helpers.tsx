import { SchemaField as BaseSchemaField, createSchemaOptions } from '@formvk/react'
import type { ComponentProps } from 'react'

import { arrayComponents, fieldComponents, voidComponents } from '../index'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const SchemaField = (props: ComponentProps<typeof BaseSchemaField>) => (
  <OptionsProvider>
    <BaseSchemaField {...props} />
  </OptionsProvider>
)

export { f, OptionsProvider, SchemaField }
