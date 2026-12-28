import { test, expect } from '@playwright/test'

const categories = [
  ['Bases', 'Здравейте'],
  ['Nombres', 'Едно'],
  ['Famille', 'Майка'],
  ['Nourriture', 'Хляб'],
  ['Voyage', 'Гара'],
  ['Temps', 'Понеделник']
]

test('every vocabulary category displays its words', async ({ page }) => {
  await page.goto('/bulgaro-vibe/vocabulary')

  for (const [category, firstWord] of categories) {
    await page.locator('.tab-btn').filter({ hasText: category }).click()
    await expect(page.locator('.word-card').first().locator('.word-bulgarian')).toContainText(firstWord)
    await expect(page.locator('.word-card').first()).toBeVisible()
  }
})

test('dictionary search works in Bulgarian and French and handles empty results', async ({ page }) => {
  await page.goto('/bulgaro-vibe/vocabulary')
  const search = page.locator('.search-input')

  await search.fill('Здравейте')
  await expect(page.locator('.word-card')).toHaveCount(1)
  await expect(page.locator('.word-card')).toContainText('Bonjour')

  await search.fill('quatre')
  await expect(page.locator('.word-card')).toHaveCount(1)
  await expect(page.locator('.word-card')).toContainText('Четири')

  await search.fill('mot-introuvable')
  await expect(page.locator('.empty-search')).toBeVisible()
  await expect(page.locator('.word-card')).toHaveCount(0)
})

test('complete dictionary is available by default and searches lesson vocabulary', async ({ page }) => {
  await page.goto('/bulgaro-vibe/vocabulary')

  await expect(page.locator('.tab-btn').filter({ hasText: 'Tous les mots' })).toHaveClass(/active/)
  const count = await page.locator('.word-card').count()
  expect(count).toBeGreaterThan(500)
  await expect(page.locator('.results-count')).toContainText(String(count))

  await page.locator('.search-input').fill('ordinateur')
  await expect(page.locator('.word-card').filter({ hasText: 'компютър' }).first()).toBeVisible()
})

test('vocabulary audio buttons are available', async ({ page }) => {
  await page.goto('/bulgaro-vibe/vocabulary')
  await expect(page.locator('.speak-btn').first()).toBeVisible()
  await page.locator('.speak-btn').first().click()
  await expect(page.locator('.word-card').first()).toBeVisible()
})
