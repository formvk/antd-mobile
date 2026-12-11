import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Slider as AmSlider } from 'antd-mobile'
import type { SliderProps } from 'antd-mobile'

import { TextSlider } from '../preview-text'

export const Slider: ReactFC<SliderProps> = connect(AmSlider, mapReadPretty(TextSlider))
