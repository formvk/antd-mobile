import type { PassthroughProps } from '../shared/types'

/**
 * antd-mobile 不提供 antd 那样的 getPrefixCls，桥接层使用独立前缀，
 * 避免与宿主 `adm-` 类名冲突，同时允许通过 props.prefixCls 覆盖。
 */
export const DEFAULT_PREFIX = 'adm-formvk'

let currentPrefix = DEFAULT_PREFIX

/**
 * 全局覆盖类名前缀。
 * 需与 Less 变量 @formvk-prefix 保持一致，否则 JS 生成的类名匹配不到样式；
 * 通常只在应用入口调用一次。
 */
export const setPrefixCls = (prefix: string) => {
  currentPrefix = prefix
}

export const getPrefixCls = (tag?: string, props?: PassthroughProps) => {
  const prefix = typeof props?.prefixCls === 'string' ? props.prefixCls : currentPrefix
  return tag ? `${prefix}-${tag}` : prefix
}

export const usePrefixCls = (tag?: string, props?: PassthroughProps) => getPrefixCls(tag, props)
