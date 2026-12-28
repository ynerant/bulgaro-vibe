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

test('unknown routes render a not found page', async ({ page }) => {
  await page.goto('/bulgaro-vibe/does-not-exist')
  await expect(page.locator('h1')).toHaveText('Page introuvable')
  await expect(page.getByRole('link', { name: 'Retour à l’accueil' })).toBeVisible()
})

test('bottom navigation reaches the main views without the revision entry', async ({ page }) => {
  await page.goto('/bulgaro-vibe/')
  await expect(page.locator('.bottom-nav a').filter({ hasText: 'Révision' })).toHaveCount(0)

  const dictionaryLink = page.locator('.bottom-nav a').filter({ hasText: 'Dico' })
  await dictionaryLink.click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/vocabulary$/)
  await expect(dictionaryLink).toHaveAttribute('aria-current', 'page')
  await expect(dictionaryLink).toHaveClass(/active/)

  const navigationSpacing = await page.locator('.bottom-nav').evaluate(nav => ({
    height: nav.getBoundingClientRect().height,
    mainPadding: parseFloat(getComputedStyle(document.querySelector('.vocab-main')).paddingBottom)
  }))
  expect(navigationSpacing.mainPadding).toBeGreaterThanOrEqual(navigationSpacing.height)

  await page.locator('.bottom-nav a').filter({ hasText: 'Profil' }).click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/profile$/)
})
