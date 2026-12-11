import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vitest/config'

// antd-mobile 的 CJS 产物内联 require('*.css')，node 测试环境无法解析，统一指向 ESM 构建
const antdMobileEs = fileURLToPath(new URL('./node_modules/antd-mobile/es/index.js', import.meta.url))

export default defineConfig({
  resolve: {
    alias: [{ find: /^antd-mobile$/, replacement: antdMobileEs }],
  },
  test: {
    environment: 'node',
    include: ['packages/*/src/**/__tests__/**/*.test.{ts,tsx}'],
    server: {
      deps: {
        // 让 vitest 转译 antd-mobile 的 ESM 与其 CSS 副作用导入
        inline: [/antd-mobile/],
      },
    },
    coverage: {
      provider: 'v8',
      include: ['packages/components/src/**'],
      exclude: ['packages/components/src/__tests__/**', '**/*.d.ts'],
      reporter: ['text', 'html', 'json-summary'],
      reportsDirectory: 'coverage',
    },
  },
})
