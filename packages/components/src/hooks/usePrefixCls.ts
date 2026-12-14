import type { PassthroughProps } from '../shared/types'

/**
 * antd-mobile 不提供 antd 那样的 getPrefixCls，桥接层使用独立前缀，
 * 避免与宿主 `adm-` 类名冲突，同时允许通过 props.prefixCls 覆盖。
 */
export const DEFAULT_PREFIX = 'formvk-mobile'

export const usePrefixCls = (tag?: string, props?: PassthroughProps) => {
  const prefix = typeof props?.prefixCls === 'string' ? props.prefixCls : DEFAULT_PREFIX
  return tag ? `${prefix}-${tag}` : prefix
}
