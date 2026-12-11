import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Form } from '../index'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

describe('FormItem 装饰器', () => {
  it('渲染标题、必填星号与描述', () => {
    const form = createForm({ values: { name: '' } })
    const schema = createSchema({
      name: f.Input({ title: '姓名', required: true, description: '请填写真实姓名' }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('姓名')
    expect(html).toContain('请填写真实姓名')
    expect(html).toContain('formvk-mobile-item-label-asterisk')
    expect(html).toContain('data-formvk-item')
  })

  it('校验失败时渲染错误帮助信息', async () => {
    const form = createForm({ values: { name: '' } })
    const schema = createSchema({
      name: f.Input({ title: '姓名', required: true }),
    })

    const renderForm = () =>
      render(
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      )

    // 先渲染挂载字段，formvk 仅对已挂载字段执行校验
    renderForm()
    await expect(form.validate()).rejects.toBeTruthy()

    const html = renderForm()

    expect(html).toContain('data-formvk-help="error"')
    expect(html).toContain('formvk-mobile-item-error')
  })
})
