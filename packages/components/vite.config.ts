import { resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const rootDir = import.meta.dirname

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
