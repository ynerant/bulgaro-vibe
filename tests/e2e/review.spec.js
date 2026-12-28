import { test, expect } from '@playwright/test'
import { openHome } from './helpers.js'

const reviewWords = [
  {
    key: 'word-1',
    bulgarian: 'Здравейте',
    transliteration: 'Zdravejte',
    french: 'Bonjour',
    errors: 1,
    lastSeen: new Date().toISOString()
  },
  {
    key: 'word-2',
    bulgarian: 'Благодаря',
    transliteration: 'Blagodarya',
    french: 'Merci',
    errors: 2,
    lastSeen: new Date().toISOString()
  }
]

test('review empty state is shown', async ({ page }) => {
  await openHome(page)
  await page.goto('/bulgaro-vibe/review')
  await expect(page.locator('.empty-state')).toContainText('Aucun mot à réviser')
})

test('review session can repeat and validate words', async ({ page }) => {
  await openHome(page)
  await page.evaluate(words => {
    localStorage.setItem('bulgaro_review', JSON.stringify(words))
  }, reviewWords)
  await page.goto('/bulgaro-vibe/review')

  await expect(page.locator('.review-word-card')).toHaveCount(2)
  await expect(page.locator('.review-stats')).toContainText('3')
  await page.locator('.btn-start-review').click()
  await expect(page.locator('.review-session')).toBeVisible()

  await page.locator('.btn-again').click()
  await expect(page.locator('.review-session')).toBeVisible()
  await page.locator('.btn-good').click()
  await page.locator('.btn-good').click()

  await expect(page.locator('.review-complete')).toBeVisible()
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_review')))
  expect(stored).toHaveLength(0)
})

test('review again moves to another unvalidated word', async ({ page }) => {
  const words = [...reviewWords, {
    key: 'word-3',
    bulgarian: 'Чай',
    transliteration: 'Chaj',
    french: 'Thé',
    errors: 1,
    lastSeen: new Date().toISOString()
  }]
  await page.addInitScript(() => { Math.random = () => 0 })
  await openHome(page)
  await page.evaluate(items => {
    localStorage.setItem('bulgaro_review', JSON.stringify(items))
  }, words)
  await page.goto('/bulgaro-vibe/review')
  await page.locator('.btn-start-review').click()

  const currentWord = page.locator('.review-word-bulgarian')
  await page.locator('.btn-good').click()
  const beforeAgain = await currentWord.textContent()
  await page.locator('.btn-again').click()
  await expect(currentWord).not.toHaveText(beforeAgain)

  await page.locator('.btn-good').click()
  await page.locator('.btn-good').click()
  await expect(page.locator('.review-complete')).toBeVisible()
})
