import { test, expect } from '@playwright/test'
import { openHome } from './helpers.js'

async function openSettings(page, settings = {}) {
  await openHome(page)
  await page.evaluate(value => {
    localStorage.setItem('bulgaro_settings', JSON.stringify({
      darkModeAuto: false,
      darkMode: false,
      soundEnabled: true,
      ttsEnabled: true,
      ...value
    }))
    localStorage.setItem('bulgaro_gamification', JSON.stringify({
      gems: 100,
      streak: 0,
      totalXP: 0,
      streakFreezes: 1,
      dailyQuests: [],
      badges: []
    }))
  }, settings)
  await page.goto('/bulgaro-vibe/settings')
}

test('sound and speech settings toggle and persist', async ({ page }) => {
  await openSettings(page)
  const soundToggle = page.locator('.setting-item').filter({ hasText: 'Effets sonores' }).locator('.toggle-btn')
  const ttsToggle = page.locator('.setting-item').filter({ hasText: 'Synthèse vocale' }).locator('.toggle-btn')

  await expect(soundToggle).toHaveClass(/active/)
  await soundToggle.click()
  await expect(soundToggle).not.toHaveClass(/active/)
  await ttsToggle.click()
  await expect(ttsToggle).not.toHaveClass(/active/)

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_settings')))
  expect(saved.soundEnabled).toBe(false)
  expect(saved.ttsEnabled).toBe(false)
})

test('automatic dark mode can be switched to manual mode', async ({ page }) => {
  await openSettings(page, { darkModeAuto: true })
  const automaticToggle = page.locator('.setting-item').filter({ hasText: 'Mode sombre auto' }).locator('.toggle-btn')
  await automaticToggle.click()

  const manualItem = page.locator('.setting-item').filter({ hasText: 'Mode sombre manuel' })
  await expect(manualItem).toBeVisible()
  await manualItem.locator('.toggle-btn').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('a streak freeze can be bought with virtual gems', async ({ page }) => {
  await openSettings(page)
  const freezeItem = page.locator('.setting-item').filter({ hasText: 'Gels de série' })
  await freezeItem.locator('.buy-btn').click()

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_gamification')))
  expect(saved.gems).toBe(80)
  expect(saved.streakFreezes).toBe(2)
})
