import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { PasscodeInput } from 'antd-mobile'
import type { PasscodeInputProps } from 'antd-mobile'

import { TextInput } from '../preview-text'

export type IOTPProps = PasscodeInputProps

/**
 * 移动端无桌面版 OTP 输入框，语义对应 antd-mobile 的 PasscodeInput（验证码 / 密码格）。
 * value / onChange 均为字符串，与字段协议直接对接。
 */
export const OTP: ReactFC<IOTPProps> = connect(PasscodeInput, mapReadPretty(TextInput))
