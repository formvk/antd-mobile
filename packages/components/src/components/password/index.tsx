import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Input } from 'antd-mobile'
import type { InputProps } from 'antd-mobile'
import { useState } from 'react'

import { usePrefixCls } from '../../shared'
import { TextInput } from '../preview-text'

export interface IPasswordProps extends Omit<InputProps, 'type'> {
  /** 是否展示明文 / 密文切换按钮，默认 true */
  visibilityToggle?: boolean
}

const BasePassword: ReactFC<IPasswordProps> = props => {
  const { visibilityToggle = true, ...rest } = props
  const [visible, setVisible] = useState(false)
  const prefixCls = usePrefixCls('password')

  return (
    <div className={prefixCls}>
      <Input {...rest} type={visible ? 'text' : 'password'} />
      {visibilityToggle ? (
        <button
          type="button"
          className={`${prefixCls}-toggle`}
          aria-label={visible ? '隐藏密码' : '显示密码'}
          onClick={() => setVisible(prev => !prev)}
        >
          {visible ? '隐藏' : '显示'}
        </button>
      ) : null}
    </div>
  )
}

export const Password: ReactFC<IPasswordProps> = connect(BasePassword, mapReadPretty(TextInput))
