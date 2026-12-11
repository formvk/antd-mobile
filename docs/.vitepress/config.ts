import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { Plugin } from 'vite'
import { defineConfig } from 'vitepress'
import { vitepressDemoPlugin } from 'vitepress-demo-plugin/markdown'
import llmstxt from 'vitepress-plugin-llms'

const rootDir = fileURLToPath(new URL('../..', import.meta.url))

// GitHub Pages 项目站点部署在 /antd-mobile/ 子路径下，CI 通过 DOCS_BASE 注入；
// 本地开发与预览未设置该变量时回退到根路径，无需改动访问方式
const docsBase = process.env.DOCS_BASE ?? '/'

// vitepress-demo-plugin 不支持自定义渲染容器，构建期统一给 demo 默认导出包上 DemoTheme
const demoAutoWrapPlugin = (): Plugin => ({
  name: 'demo-auto-wrap',
  enforce: 'pre',
  transform(code, id) {
    if (id.includes('?')) return
    if (!/[\\/]docs[\\/]demos[\\/][^\\/]+\.tsx$/.test(id) || id.endsWith('DemoTheme.tsx')) return
    const match = code.match(/export default ([A-Za-z_$][\w$]*)/)
    if (!match) return
    return {
      code: `import { withDemoTheme as __demoWithTheme } from './DemoTheme'\n${code.replace(
        match[0],
        `export default __demoWithTheme(${match[1]})`
      )}`,
      map: null,
    }
  },
})

export default defineConfig({
  lang: 'zh-CN',
  title: '@formvk/antd-mobile',
  description: 'Formvk 的 Ant Design Mobile v5 移动端组件桥接层',
  base: docsBase,
  lastUpdated: true,
  cleanUrls: true,
  markdown: {
    config(md) {
      // 仅保留本地可运行 demo 与源码预览；在线沙箱依赖已发布的 npm 包，待包发布后再接入
      md.use(vitepressDemoPlugin, {
        tab: {
          order: 'react',
        },
      })
    },
  },
  vite: {
    plugins: [demoAutoWrapPlugin(), llmstxt()],
    resolve: {
      alias: {
        '@formvk/antd-mobile': path.resolve(rootDir, 'packages/components/src/index.ts'),
        '@': path.resolve(rootDir, 'docs'),
      },
      dedupe: ['react', 'react-dom'],
    },
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/install' },
      { text: '组件', link: '/components/' },
      { text: '容器', link: '/containers/' },
      { text: 'API', link: '/api/hooks' },
      { text: '内核', link: 'https://formvk.github.io/core/' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/formvk/antd-mobile' }],
    sidebar: {
      '/guide/': [
        {
          text: '教程',
          collapsed: false,
          items: [
            { text: '安装', link: '/guide/install' },
            { text: '快速开始', link: '/guide/quick-start' },
          ],
        },
        {
          text: '操作指南',
          collapsed: false,
          items: [
            { text: '字段联动', link: '/guide/how-to/linkage' },
            { text: '表单校验', link: '/guide/how-to/validation' },
            { text: '数组字段操作', link: '/guide/how-to/array' },
            { text: '移动端布局', link: '/guide/how-to/layout' },
            { text: '阅读态与详情页', link: '/guide/how-to/read-pretty' },
            { text: '接入自定义组件', link: '/guide/how-to/custom-component' },
          ],
        },
        {
          text: '参考',
          collapsed: false,
          items: [
            { text: 'Schema 参考', link: '/guide/schema' },
            { text: '组件参考', link: '/components/' },
          ],
        },
        {
          text: '理解',
          collapsed: false,
          items: [
            { text: 'Schema 驱动与表单状态模型', link: '/guide/explanation/schema-driven' },
            { text: '阅读态 Text 渲染机制', link: '/guide/explanation/read-pretty-rendering' },
            { text: '与桌面版 @formvk/antd 的差异', link: '/guide/explanation/mobile-diff' },
          ],
        },
      ],
      '/components/': [
        {
          text: '组件',
          items: [
            { text: '总览', link: '/components/' },
            {
              text: '表单与布局',
              collapsed: false,
              items: [
                { text: 'Form', link: '/components/form' },
                { text: 'FormItem', link: '/components/form-item' },
                { text: 'FormLayout', link: '/components/form-layout' },
                { text: 'FormGrid', link: '/components/form-grid' },
                { text: 'FormButtonGroup', link: '/components/form-button-group' },
                { text: 'Submit', link: '/components/submit' },
                { text: 'Reset', link: '/components/reset' },
                { text: 'Space', link: '/components/space' },
              ],
            },
            {
              text: '容器型布局',
              collapsed: false,
              items: [
                { text: 'FormTab', link: '/components/form-tab' },
                { text: 'FormCollapse', link: '/components/form-collapse' },
                { text: 'FormStep', link: '/components/form-step' },
              ],
            },
            {
              text: '基础字段',
              collapsed: false,
              items: [
                { text: 'Input', link: '/components/input' },
                { text: 'TextArea', link: '/components/text-area' },
                { text: 'Search', link: '/components/search' },
                { text: 'Password', link: '/components/password' },
                { text: 'OTP', link: '/components/otp' },
                { text: 'Stepper', link: '/components/stepper' },
                { text: 'Slider', link: '/components/slider' },
                { text: 'Rate', link: '/components/rate' },
                { text: 'Switch', link: '/components/switch' },
                { text: 'Radio', link: '/components/radio' },
                { text: 'Checkbox', link: '/components/checkbox' },
                { text: 'Selector', link: '/components/selector' },
                { text: 'Segmented', link: '/components/segmented' },
                { text: 'Picker', link: '/components/picker' },
                { text: 'DatePicker', link: '/components/date-picker' },
                { text: 'TimePicker', link: '/components/time-picker' },
                { text: 'Cascader', link: '/components/cascader' },
                { text: 'TreeSelect', link: '/components/tree-select' },
                { text: 'ImageUploader', link: '/components/image-uploader' },
                { text: 'Editable', link: '/components/editable' },
                { text: 'EllipsisText', link: '/components/ellipsis-text' },
                { text: 'Text 阅读态', link: '/components/preview-text' },
              ],
            },
            {
              text: '数组组件',
              collapsed: false,
              items: [
                { text: 'ArrayBase', link: '/components/array-base' },
                { text: 'ArrayItems', link: '/components/array-items' },
                { text: 'ArrayTabs', link: '/components/array-tabs' },
                { text: 'ArrayCards', link: '/components/array-cards' },
                { text: 'ArrayCollapse', link: '/components/array-collapse' },
              ],
            },
          ],
        },
      ],
      '/containers/': [
        {
          text: '容器',
          items: [
            { text: '总览', link: '/containers/' },
            { text: 'SchemaForm', link: '/containers/schema-form' },
            { text: 'PopupForm 弹层表单', link: '/containers/popup' },
          ],
        },
      ],
      '/api/': [
        {
          text: 'API',
          items: [
            { text: 'Hooks', link: '/api/hooks' },
            { text: 'Shared 工具与类型', link: '/api/shared' },
          ],
        },
      ],
    },
    search: {
      provider: 'local',
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    lastUpdated: {
      text: '最后更新',
    },
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
  },
})
