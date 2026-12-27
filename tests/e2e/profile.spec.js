import { test, expect } from '@playwright/test'
import { openHome } from './helpers.js'

test('profile shows stats, badges, equipped frame and can reset progress', async ({ page }) => {
  await openHome(page)
  await page.evaluate(() => {
    localStorage.setItem('bulgaro_gamification', JSON.stringify({
      streak: 3,
      gems: 500,
      totalXP: 250,
      streakFreezes: 2,
      lastActiveDate: new Date().toDateString(),
      dailyQuests: [],
      lastQuestReset: new Date().toDateString()
    }))
    localStorage.setItem('bulgaro_cosmetics', JSON.stringify({
      owned: ['frame-gold'],
      equippedTheme: null,
      equippedFrame: 'frame-gold',
      equippedMascot: null
    }))
    localStorage.setItem('bulgaro_progress', JSON.stringify({
      alphabet: { completed: true, score: 100, completedAt: new Date().toISOString() }
    }))
  })
  await page.goto('/bulgaro-vibe/profile')

  await expect(page.locator('.stat-card').filter({ hasText: 'XP total' })).toContainText('250')
  await expect(page.locator('.stat-card').filter({ hasText: 'Gemmes' })).toContainText('500')
  await expect(page.locator('.frame-label')).toContainText('Cadre doré')
  await expect(page.locator('.badge')).toHaveCount(12)

  page.on('dialog', dialog => dialog.accept())
  await page.locator('.reset-section .btn-danger').click()
  await expect(page.locator('.stat-card').filter({ hasText: 'XP total' })).toContainText('0')
  const progress = await page.evaluate(() => localStorage.getItem('bulgaro_progress'))
  expect(progress).toBeNull()
})
