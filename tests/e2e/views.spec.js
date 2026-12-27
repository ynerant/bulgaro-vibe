import { test, expect } from '@playwright/test'

const routes = [
  ['/bulgaro-vibe/vocabulary', 'Dictionnaire'],
  ['/bulgaro-vibe/review', 'Révision'],
  ['/bulgaro-vibe/shop', 'Boutique'],
  ['/bulgaro-vibe/profile', 'Mon profil'],
  ['/bulgaro-vibe/settings', 'Paramètres']
]

for (const [path, heading] of routes) {
  test(`renders ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('h1')).toContainText(heading)
    await expect(page.locator('.bottom-nav')).toBeVisible()
  })
}

test('bottom navigation reaches the main views', async ({ page }) => {
  await page.goto('/bulgaro-vibe/')

  await page.locator('.bottom-nav a').filter({ hasText: 'Dico' }).click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/vocabulary$/)

  await page.locator('.bottom-nav a').filter({ hasText: 'Révision' }).click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/review$/)

  await page.locator('.bottom-nav a').filter({ hasText: 'Profil' }).click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/profile$/)
})
