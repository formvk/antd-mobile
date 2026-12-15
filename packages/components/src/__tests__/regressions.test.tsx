import type { Form as FormType } from '@formvk/core'
import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { DEFAULT_PREFIX, Form, createFormStep, setPrefixCls } from '../index'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

const renderSchema = <T extends object>(form: FormType<T>, schema: ReturnType<typeof createSchema>) =>
  render(
    <Form form={form}>
      <SchemaField schema={schema} />
    </Form>
  )

describe('ArrayTabs 空数组', () => {
  const schema = createSchema({
    members: f.ArrayTabs(f.Object({ name: f.Input({ title: '姓名' }) }), {
      properties: { add: f.Addition({ componentProps: { children: '添加成员' } }) },
    }),
  })

  it('不渲染幽灵标签页，仅保留新增按钮', () => {
    const html = renderSchema(createForm({ values: { members: [] } }), schema)
    expect(html).not.toContain('adm-tabs')
    expect(html).not.toContain('Untitled')
    expect(html).toContain('添加成员')
  })

  it('有数据时为每项渲染标签页', () => {
    const html = renderSchema(createForm({ values: { members: [{ name: 'a' }] } }), schema)
    expect(html).toContain('adm-tabs')
    expect(html).toContain('Untitled 1')
  })
})

describe('Rate 禁用映射', () => {
  it('componentProps.disabled 映射为 readOnly', () => {
    const schema = createSchema({ score: f.Rate({ title: '评分', componentProps: { disabled: true } }) })
    const html = renderSchema(createForm({ values: { score: 3 } }), schema)
    expect(html).toContain('aria-readonly="true"')
  })

  it('显式 readOnly 在编辑态下不会被字段默认值覆盖', () => {
    const schema = createSchema({ score: f.Rate({ title: '评分', componentProps: { readOnly: true } }) })
    const html = renderSchema(createForm({ values: { score: 3 } }), schema)
    expect(html).toContain('aria-readonly="true"')
  })

  it('默认编辑态可交互', () => {
    const schema = createSchema({ score: f.Rate({ title: '评分' }) })
    const html = renderSchema(createForm({ values: { score: 3 } }), schema)
    expect(html).toContain('aria-readonly="false"')
  })
})

describe('createFormStep', () => {
  it('未连接步骤时 setCurrent 越界不抛错', () => {
    const step = createFormStep()
    expect(() => step.setCurrent(3)).not.toThrow()
  })
})

describe('日期阅读态', () => {
  it('DatePicker 阅读态支持字符串快照', () => {
    const schema = createSchema({ birthday: f.DatePicker({ title: '出生日期' }) })
    const html = renderSchema(createForm({ readPretty: true, values: { birthday: '2026-01-01' } }), schema)
    expect(html).toContain('2026-01-01')
  })

  it('TimePicker 阅读态支持字符串时间', () => {
    const schema = createSchema({ time: f.TimePicker({ title: '提醒时间' }) })
    const html = renderSchema(createForm({ readPretty: true, values: { time: '13:45' } }), schema)
    expect(html).toContain('13:45')
  })
})

// antd-mobile 的 Picker / DatePicker / Cascader 会把 children 当渲染函数调用，
// 桥接层必须传函数，否则编辑态渲染直接抛 `_a.call is not a function`
describe('选择器家族编辑态', () => {
  it('Picker 渲染触发区并回显已选文案', () => {
    const schema = createSchema({
      city: f.Picker({ title: '城市', componentProps: { columns: [[{ label: '北京', value: 'bj' }]] } }),
    })
    const html = renderSchema(createForm({ values: { city: ['bj'] } }), schema)
    expect(html).toContain('adm-formvk-picker-trigger')
    expect(html).toContain('北京')
  })

  it('DatePicker 编辑态回显日期', () => {
    const schema = createSchema({ birthday: f.DatePicker({ title: '出生日期' }) })
    const html = renderSchema(createForm({ values: { birthday: '2024-01-02' } }), schema)
    expect(html).toContain('adm-formvk-picker-trigger')
    expect(html).toContain('2024-01-02')
  })

  it('TimePicker 编辑态回显时间', () => {
    const schema = createSchema({ time: f.TimePicker({ title: '提醒时间' }) })
    const html = renderSchema(createForm({ values: { time: '13:45' } }), schema)
    expect(html).toContain('adm-formvk-picker-trigger')
    expect(html).toContain('13:45')
  })

  it('Cascader 编辑态回显选中路径', () => {
    const schema = createSchema({
      region: f.Cascader({
        title: '地区',
        componentProps: {
          options: [{ label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] }],
        },
      }),
    })
    const html = renderSchema(createForm({ values: { region: ['zj', 'hz'] } }), schema)
    expect(html).toContain('adm-formvk-picker-trigger')
    expect(html).toContain('浙江 / 杭州')
  })
})

describe('类名前缀', () => {
  const schema = createSchema({ name: f.Input({ title: '姓名' }) })

  it('默认使用 adm-formvk 前缀', () => {
    const html = renderSchema(createForm({ values: {} }), schema)
    expect(html).toContain('adm-formvk-item')
  })

  it('setPrefixCls 可全局覆盖，重置后恢复默认', () => {
    setPrefixCls('my-prefix')
    try {
      const html = renderSchema(createForm({ values: {} }), schema)
      expect(html).toContain('my-prefix-item')
      expect(html).not.toContain('adm-formvk-item')
    } finally {
      setPrefixCls(DEFAULT_PREFIX)
    }
    expect(renderSchema(createForm({ values: {} }), schema)).toContain('adm-formvk-item')
  })
})
