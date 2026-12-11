import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Stepper as AmStepper } from 'antd-mobile'
import type { StepperProps } from 'antd-mobile'

import { TextInput } from '../preview-text'

export const Stepper: ReactFC<StepperProps> = connect(AmStepper, mapReadPretty(TextInput))
