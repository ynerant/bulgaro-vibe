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
  await page.locator('#tts-rate').selectOption('0.65')

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_settings')))
  expect(saved.soundEnabled).toBe(false)
  expect(saved.ttsEnabled).toBe(false)
  expect(saved.ttsRate).toBe(0.65)

  await page.reload()
  await expect(page.locator('#tts-rate')).toHaveValue('0.65')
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

test('reset all clears every Bulgaro data key', async ({ page }) => {
  await openSettings(page)
  await page.evaluate(() => {
    localStorage.setItem('bulgaro_progress', JSON.stringify({ alphabet: { completed: true } }))
    localStorage.setItem('bulgaro_lives', JSON.stringify({ hearts: 2, lastRecharge: Date.now() }))
    localStorage.setItem('bulgaro_cosmetics', JSON.stringify({ owned: ['frame-gold'] }))
    localStorage.setItem('bulgaro_review', JSON.stringify([{ key: 'word' }]))
    localStorage.setItem('bulgaro_favorites', JSON.stringify([{ key: 'word' }]))
  })
  page.on('dialog', dialog => dialog.accept())
  await page.locator('.btn-danger').click()

  const keys = await page.evaluate(() => [
    'bulgaro_progress',
    'bulgaro_settings',
    'bulgaro_lives',
    'bulgaro_cosmetics',
    'bulgaro_review',
    'bulgaro_favorites'
  ].map(key => [key, localStorage.getItem(key)]))
  for (const [key, value] of keys) expect(value, key).toBeNull()

  const gamification = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_gamification')))
  expect(gamification.totalXP).toBe(0)
  expect(gamification.gems).toBe(50)
  expect(gamification.lessonsCompleted).toBe(0)
})

test('a streak freeze can be bought with virtual gems', async ({ page }) => {
  await openSettings(page)
  const freezeItem = page.locator('.setting-item').filter({ hasText: 'Gels de série' })
  await freezeItem.locator('.buy-btn').click()

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_gamification')))
  expect(saved.gems).toBe(80)
  expect(saved.streakFreezes).toBe(2)
})
