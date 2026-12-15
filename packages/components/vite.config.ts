import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import dts from 'vite-plugin-dts'

const rootDir = import.meta.dirname

/**
 * 除编译后的 style.css 外，额外产出未编译的 Less 源文件，
 * 便于使用方覆盖 @formvk-prefix 后自行编译。
 */
const emitStyleSource = (): Plugin => ({
  name: 'formvk-emit-style-source',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'style.less',
      source: readFileSync(resolve(rootDir, 'src/style.less'), 'utf8'),
    })
  },
})

const external = (id: string): boolean => {
  if (id === 'react' || id === 'react-dom' || id === 'react/jsx-runtime') return true
  if (id.startsWith('react-dom/')) return true
  if (id === 'antd-mobile' || id.startsWith('antd-mobile/')) return true
  if (id.startsWith('@formvk/')) return true
  if (id === 'classnames' || id.startsWith('classnames/')) return true
  if (id === 'dayjs' || id.startsWith('dayjs/')) return true
  return false
}

export default defineConfig({
  plugins: [
    react(),
    emitStyleSource(),
    dts({
      tsconfigPath: './tsconfig.build.json',
      entryRoot: 'src',
      bundleTypes: true,
    }),
  ],
  build: {
    target: 'es2022',
    sourcemap: true,
    minify: false,
    lib: {
      entry: resolve(rootDir, 'src/index.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external,
      output: {
        preserveModules: false,
        // 与 package.json 的 main/module/exports 对齐，固定产物名为 index.js / style.css
        entryFileNames: 'index.js',
        assetFileNames: assetInfo => (assetInfo.name?.endsWith('.css') ? 'style.css' : '[name][extname]'),
      },
    },
  },
})
