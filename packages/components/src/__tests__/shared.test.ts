import type { Schema } from '@formvk/react'
import { describe, expect, it } from 'vitest'

import { dayjsable, formatDayjsValue, getArrayItemSchema, isComponentOf, pickDataProps } from '../index'

describe('pickDataProps', () => {
  it('只保留以 data- 开头的属性', () => {
    expect(
      pickDataProps({
        'data-testid': 'item',
        'data-formvk-item': true,
        metadataId: 'x',
        'my-data-id': 'y',
      })
    ).toEqual({ 'data-testid': 'item', 'data-formvk-item': true })
  })
})

describe('getArrayItemSchema', () => {
  const first = { type: 'string' } as Schema
  const second = { type: 'boolean' } as Schema

  it('单项 schema 直接返回', () => {
    expect(getArrayItemSchema(first, 5)).toBe(first)
  })

  it('元组按索引取用，越界时按模式回退', () => {
    expect(getArrayItemSchema([first, second], 1)).toBe(second)
    expect(getArrayItemSchema([first, second], 2)).toBe(first)
    expect(getArrayItemSchema([first, second], 3, 'loop')).toBe(second)
  })

  it('缺省或空元组返回 undefined', () => {
    expect(getArrayItemSchema(undefined, 0)).toBeUndefined()
    expect(getArrayItemSchema([], 0)).toBeUndefined()
  })
})

describe('isComponentOf', () => {
  it('字符串组件按包含匹配，表达式与空值不匹配', () => {
    expect(isComponentOf('ArrayItems.Addition', 'Addition')).toBe(true)
    expect(isComponentOf('{{ $component }}', 'Addition')).toBe(false)
    expect(isComponentOf(undefined, 'Addition')).toBe(false)
  })

  it('组件引用按 displayName / name 匹配', () => {
    const Addition = () => null
    Addition.displayName = 'ArrayAddition'
    expect(isComponentOf(Addition, 'Addition')).toBe(true)
  })
})

describe('dayjs 工具', () => {
  it('dayjsable 兼容字符串、Date 与数组', () => {
    expect(dayjsable('2024-01-02')?.format('YYYY-MM-DD')).toBe('2024-01-02')
    expect(dayjsable(new Date(2024, 0, 2))?.format('YYYY-MM-DD')).toBe('2024-01-02')
    const list = dayjsable(['2024-01-02', 'bad-value'])
    expect(list.map(value => (typeof value === 'string' ? value : value.format('YYYY-MM-DD')))).toEqual([
      '2024-01-02',
      'bad-value',
    ])
  })

  it('formatDayjsValue 空值回退占位符，非法值原样返回', () => {
    expect(formatDayjsValue(undefined, 'YYYY-MM-DD', '—')).toBe('—')
    expect(formatDayjsValue('bad-value', 'YYYY-MM-DD')).toBe('bad-value')
    expect(formatDayjsValue(new Date(2024, 0, 2), 'YYYY-MM-DD')).toBe('2024-01-02')
    expect(formatDayjsValue(['2024-01-02'], 'YYYY-MM-DD')).toEqual(['2024-01-02'])
  })
})
