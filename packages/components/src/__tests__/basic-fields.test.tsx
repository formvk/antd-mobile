import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Form, Input, Switch } from '../index'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

describe('基础字段', () => {
  it('Input / TextArea / Search 阅读态回显文本且不渲染原生输入控件', () => {
    const form = createForm({
      readPretty: true,
      values: { name: 'alice', bio: 'hello formvk', keyword: 'mobile' },
    })
    const schema = createSchema({
      name: f.Input({ title: '姓名' }),
      bio: f.TextArea({ title: '简介' }),
      keyword: f.Search({ title: '搜索' }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('alice')
    expect(html).toContain('hello formvk')
    expect(html).toContain('mobile')
    expect(html).not.toContain('<input ')
    expect(html).not.toContain('<textarea')
  })

  it('编辑态渲染 antd-mobile 控件', () => {
    const form = createForm({ values: { name: 'bob', enabled: true } })
    const schema = createSchema({
      name: f.Input({ title: '姓名' }),
      enabled: f.Switch({ title: '开关' }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('adm-input')
    expect(html).toContain('value="bob"')
    expect(html).toContain('adm-switch')
    expect(html).toContain('adm-switch-checked')
  })

  it('Selector 阅读态按 dataSource 还原选项文案', () => {
    const form = createForm({
      readPretty: true,
      values: { channel: ['app', 'web'] },
    })
    const schema = createSchema({
      channel: f.Selector({
        title: '渠道',
        enum: [
          { label: 'App 端', value: 'app' },
          { label: 'Web 端', value: 'web' },
          { label: '小程序', value: 'mini' },
        ],
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('App 端')
    expect(html).toContain('Web 端')
    expect(html).not.toContain('adm-selector')
  })
})

describe('connect 脱离表单', () => {
  it('无字段上下文时直接透传 props 到底层控件', () => {
    const html = render(<Input value="standalone" placeholder="请输入" />)
    expect(html).toContain('adm-input')
    expect(html).toContain('value="standalone"')
    expect(html).toContain('placeholder="请输入"')
  })

  it('Switch 以 checked 协议透传布尔值', () => {
    const html = render(<Switch checked />)
    expect(html).toContain('adm-switch-checked')
  })
})
