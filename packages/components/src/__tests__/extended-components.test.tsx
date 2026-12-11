import type { Form } from '@formvk/core'
import { PopupModel } from '@formvk/models'
import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { EllipsisText, Form as FormContainer, PopupForm, SchemaForm } from '../index'
import { OptionsProvider, f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

const renderSchema = <T extends object>(form: Form<T>, schema: ReturnType<typeof createSchema>) =>
  render(
    <FormContainer form={form}>
      <SchemaField schema={schema} />
    </FormContainer>
  )

describe('新增字段控件', () => {
  it('Password 渲染密文输入与显隐切换按钮', () => {
    const form = createForm({ values: { pwd: 'secret' } })
    const schema = createSchema({ pwd: f.Password({ title: '密码' }) })
    const html = renderSchema(form, schema)
    expect(html).toContain('type="password"')
    expect(html).toContain('显示')
    expect(html).toContain('formvk-mobile-password')
  })

  it('OTP 映射为 antd-mobile PasscodeInput', () => {
    const form = createForm({ values: { code: '12' } })
    const schema = createSchema({ code: f.OTP({ title: '验证码', componentProps: { length: 4 } }) })
    const html = renderSchema(form, schema)
    expect(html).toContain('adm-passcode-input')
  })

  it('Segmented 按 dataSource 渲染选项', () => {
    const form = createForm({ values: { level: 'low' } })
    const schema = createSchema({
      level: f.Segmented({
        title: '优先级',
        enum: [
          { label: '低', value: 'low' },
          { label: '高', value: 'high' },
        ],
      }),
    })
    const html = renderSchema(form, schema)
    expect(html).toContain('adm-segmented')
    expect(html).toContain('低')
    expect(html).toContain('高')
  })

  it('TreeSelect 阅读态按树形 options 还原选中标签', () => {
    const form = createForm({ readPretty: true, values: { node: ['b'] } })
    const schema = createSchema({
      node: f.TreeSelect({
        title: '节点',
        enum: [
          {
            label: 'A',
            value: 'a',
            children: [{ label: 'B', value: 'b' }],
          },
        ],
      }),
    })
    const html = renderSchema(form, schema)
    expect(html).toContain('B')
    expect(html).not.toContain('adm-tree-select')
  })

  it('TimePicker 阅读态按 HH:mm 回显', () => {
    const form = createForm({ readPretty: true, values: { time: new Date(2024, 0, 1, 13, 45, 0) } })
    const schema = createSchema({ time: f.TimePicker({ title: '时间' }) })
    const html = renderSchema(form, schema)
    expect(html).toContain('13:45')
  })

  it('EllipsisText 纯展示文本', () => {
    const html = render(<EllipsisText>这是一段可能被省略的长文本</EllipsisText>)
    expect(html).toContain('这是一段可能被省略的长文本')
  })
})

describe('布局容器', () => {
  it('FormLayout 注入布局类名', () => {
    const form = createForm({ values: { name: 'a' } })
    const schema = createSchema({
      wrapper: f.FormLayout({
        componentProps: { layout: 'vertical' },
        properties: { name: f.Input({ title: '姓名' }) },
      }),
    })
    const html = renderSchema(form, schema)
    expect(html).toContain('formvk-mobile-layout')
  })

  it('FormTab 扫描 TabPane 渲染标签标题', () => {
    const form = createForm({ values: { a: '1', b: '2' } })
    const schema = createSchema({
      tabs: f.FormTab({
        properties: {
          pane1: f.TabPane({ title: '第一页', properties: { a: f.Input({ title: 'A' }) } }),
          pane2: f.TabPane({ title: '第二页', properties: { b: f.Input({ title: 'B' }) } }),
        },
      }),
    })
    const html = renderSchema(form, schema)
    expect(html).toContain('第一页')
    expect(html).toContain('第二页')
    expect(html).toContain('adm-tabs')
  })
})

describe('数组变体', () => {
  it('ArrayTabs 为每个数组项渲染标签', () => {
    const form = createForm({ values: { users: [{ name: 'a' }, { name: 'b' }] } })
    const schema = createSchema({
      users: f.ArrayTabs(f.Object({ name: f.Input({ title: '姓名' }) })),
    })
    const html = renderSchema(form, schema)
    expect(html).toContain('adm-tabs')
    expect(html).toContain('Untitled 1')
    expect(html).toContain('Untitled 2')
  })

  it('ArrayCards 以卡片渲染数组项', () => {
    const form = createForm({ values: { users: [{ name: 'a' }] } })
    const schema = createSchema({
      users: f.ArrayCards(f.Object({ name: f.Input({ title: '姓名' }) })),
    })
    const html = renderSchema(form, schema)
    expect(html).toContain('adm-card')
    expect(html).toContain('value="a"')
  })

  it('ArrayCollapse 渲染折叠面板与内容', () => {
    const form = createForm({ values: { users: [{ name: 'a' }] } })
    const schema = createSchema({
      users: f.ArrayCollapse(f.Object({ name: f.Input({ title: '姓名' }) })),
    })
    const html = renderSchema(form, schema)
    expect(html).toContain('adm-collapse')
    expect(html).toContain('value="a"')
  })
})

describe('容器', () => {
  it('SchemaForm 直接通过 schema 渲染字段', () => {
    const form = createForm({ values: { name: 'carol' } })
    const schema = createSchema({ name: f.Input({ title: '姓名' }) })
    const html = render(
      <OptionsProvider>
        <SchemaForm form={form} schema={schema} />
      </OptionsProvider>
    )
    expect(html).toContain('adm-input')
    expect(html).toContain('value="carol"')
  })

  it('PopupModel 控制显隐，PopupForm 关闭态渲染不抛错', () => {
    const popup = new PopupModel(async () => undefined)
    expect(popup.visible).toBe(false)
    popup.open()
    expect(popup.visible).toBe(true)
    popup.close()
    expect(popup.visible).toBe(false)

    const schema = createSchema({ name: f.Input({ title: '姓名' }) })
    expect(() =>
      render(
        <OptionsProvider>
          <PopupForm popup={popup} schema={schema} />
        </OptionsProvider>
      )
    ).not.toThrow()
  })
})
