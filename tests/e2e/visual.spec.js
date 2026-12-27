import { test, expect } from '@playwright/test'

test('logo and every manifest icon load successfully', async ({ page }) => {
  await page.goto('/bulgaro-vibe/')
  const logo = page.locator('img[alt="Bulgaro"]')
  await expect(logo).toBeVisible()
  expect(await logo.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true)

  const response = await page.request.get('/bulgaro-vibe/manifest.json')
  expect(response.ok()).toBe(true)
  const manifest = await response.json()
  for (const icon of manifest.icons) {
    const iconResponse = await page.request.get(icon.src)
    expect(iconResponse.ok(), icon.src).toBe(true)
  }
})

test('animations are present normally and disabled with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/bulgaro-vibe/')
  const logo = page.locator('.app-logo')
  await expect(logo).toBeVisible()
  expect(await logo.evaluate(element => getComputedStyle(element).animationName)).not.toBe('none')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await expect(logo).toBeVisible()
  expect(await logo.evaluate(element => getComputedStyle(element).animationName)).toBe('none')
  const nodeAnimation = await page.locator('.path-node-wrapper').first().evaluate(element => getComputedStyle(element).animationName)
  expect(nodeAnimation).toBe('none')
})
