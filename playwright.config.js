import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  use: {
    baseURL: 'http://127.0.0.1:3000',
    viewport: { width: 390, height: 844 },
    trace: 'retain-on-failure'
  },
  webServer: {
    command: 'npm run dev -- --port 3000 --host 127.0.0.1',
    url: 'http://127.0.0.1:3000/bulgaro-vibe/',
    reuseExistingServer: !process.env.CI,
    timeout: 120000
  }
})
