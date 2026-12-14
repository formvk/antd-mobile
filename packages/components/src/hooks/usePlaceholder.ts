import { isValid } from '@formvk/shared'
import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'

import type { FormValue } from '../shared/types'

export const PlaceholderContext = createContext<ReactNode>('N/A')

export const Placeholder = PlaceholderContext.Provider

export const usePlaceholder = (value?: FormValue) => {
  const placeholder = useContext(PlaceholderContext) ?? 'N/A'
  return isValid(value) && value !== '' ? value : placeholder
}
