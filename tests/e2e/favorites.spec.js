import { test, expect } from '@playwright/test'
import { lessons } from '../../src/data/lessons.js'
import { seedProgress } from './helpers.js'

test('favorite words can be saved and sent to review', async ({ page }) => {
  await page.goto('/bulgaro-vibe/vocabulary')
  await page.evaluate(() => localStorage.clear())
  await page.reload()

  await page.getByRole('button', { name: 'Ajouter Здравейте aux favoris' }).click()
  await expect(page.getByRole('button', { name: 'Retirer Здравейте des favoris' })).toHaveAttribute('aria-pressed', 'true')

  await page.locator('.favorites-link').click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/favorites$/)
  await expect(page.locator('.favorite-card')).toContainText('Здравейте')
  await expect(page.locator('.favorite-card')).toContainText('Bonjour')

  await page.getByRole('button', { name: 'Réviser ces mots' }).click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/review$/)
  await expect(page.locator('.review-overview')).toBeVisible()
  await expect(page.locator('.review-word-card')).toContainText('Здравейте')

  const review = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_review')))
  expect(review).toHaveLength(1)
  expect(review[0].errors).toBe(0)
})

test('translation popovers can save a word to favorites', async ({ page }) => {
  const lessonIndex = lessons.findIndex(lesson => lesson.id === 'verbs')
  await page.goto('/bulgaro-vibe/')
  await seedProgress(page, lessons.slice(0, lessonIndex).map(lesson => lesson.id))
  await page.goto('/bulgaro-vibe/lesson/verbs')

  await page.locator('.option-btn .bulgarian-word').filter({ hasText: 'Съм' }).first().click()
  await page.getByRole('button', { name: 'Ajouter aux favoris', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Retirer des favoris', exact: true })).toBeVisible()

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_favorites')))
  expect(saved.some(word => word.bulgarian === 'Съм')).toBe(true)
})

test('favorites and backup controls fit small screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/bulgaro-vibe/')
  await page.evaluate(() => {
    localStorage.setItem('bulgaro_favorites', JSON.stringify([{
      bulgarian: 'Здравейте',
      french: 'Bonjour',
      transliteration: 'Zdravejte'
    }]))
  })

  await page.goto('/bulgaro-vibe/favorites')
  await expect(page.locator('.favorite-card')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)

  await page.goto('/bulgaro-vibe/settings')
  await expect(page.getByRole('button', { name: 'Exporter', exact: true })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('profile provides shortcuts to favorites and review', async ({ page }) => {
  await page.goto('/bulgaro-vibe/profile')
  await expect(page.getByRole('link', { name: /Mes favoris/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /Mots à réviser/ })).toBeVisible()
})
