import { test, expect } from '@playwright/test'

async function openShop(page, gems = 500) {
  await page.goto('/bulgaro-vibe/')
  await page.evaluate(value => {
    localStorage.setItem('bulgaro_gamification', JSON.stringify({
      gems: value,
      streak: 0,
      totalXP: 0,
      streakFreezes: 1,
      dailyQuests: [],
      badges: []
    }))
    localStorage.removeItem('bulgaro_cosmetics')
  }, gems)
  await page.goto('/bulgaro-vibe/shop')
}

test('shop purchase spends gems and auto-equips the cosmetic', async ({ page }) => {
  await openShop(page)
  const card = page.locator('.item-card').filter({ hasText: 'Thème Océan' })

  await card.locator('.buy-btn').click()
  await expect(page.locator('.gems-balance')).toContainText('400')
  await expect(card).toHaveClass(/equipped/)
  await expect(card.locator('.unequip-btn')).toBeVisible()

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_cosmetics')))
  expect(saved.owned).toContain('theme-ocean')
  expect(saved.equippedTheme).toBe('theme-ocean')

  await card.locator('.unequip-btn').click()
  await expect(card.locator('.equip-btn')).toBeVisible()
  await card.locator('.equip-btn').click()
  await expect(card).toHaveClass(/equipped/)
})

test('shop categories filter items and unaffordable items are disabled', async ({ page }) => {
  await openShop(page, 0)
  await expect(page.locator('.buy-btn').first()).toBeDisabled()

  await page.locator('.tab-btn').filter({ hasText: 'Cadres' }).click()
  await expect(page.locator('.item-card')).toHaveCount(2)
})
