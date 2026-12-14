// Vitest config for the isolated QA harness. Tests import portal source READ-ONLY
// through the `@portal` alias (= <repo>/src).
//
// Single React copy: the harness does NOT install react / react-dom (.npmrc sets
// legacy-peer-deps so npm doesn't auto-install peers). Both the portal source and
// @testing-library/react therefore resolve `react` by walking up to <repo>/node_modules.
import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const repo = path.resolve(here, '../..')

export default defineConfig({
  root: here,
  resolve: {
    alias: [{ find: '@portal', replacement: path.join(repo, 'src') }],
  },
  server: { fs: { allow: [repo] } },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{js,jsx}', 'tests/component/**/*.test.{js,jsx}'],
    setupFiles: ['./tests/setup.js'],
    restoreMocks: true,
  },
})
