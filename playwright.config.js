import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  use: {
    baseURL: 'http://127.0.0.1:3100',
    viewport: { width: 390, height: 844 },
    trace: 'retain-on-failure'
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 3100 --host 127.0.0.1 --strictPort',
    url: 'http://127.0.0.1:3100/bulgaro-vibe/',
    reuseExistingServer: false,
    timeout: 120000
  }
})
