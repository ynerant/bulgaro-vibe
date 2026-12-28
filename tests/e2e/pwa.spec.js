import { test, expect } from '@playwright/test'

test('the app shell works offline on a deep link', async ({ page, context }) => {
  await page.goto('/bulgaro-vibe/')
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 30000 })

  await context.setOffline(true)
  await page.goto('/bulgaro-vibe/vocabulary')
  await expect(page.locator('h1')).toContainText('Dictionnaire')
})
