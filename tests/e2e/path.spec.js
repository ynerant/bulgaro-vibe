import { test, expect } from '@playwright/test'
import { lessons } from '../../src/data/lessons.js'

async function openHome(page) {
  await page.goto('/bulgaro-vibe/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
}

test('lessons unlock sequentially and direct URLs are protected', async ({ page }) => {
  await openHome(page)

  await expect(page.locator('.path-node')).toHaveCount(lessons.length)
  await expect(page.locator('.path-node.locked')).toHaveCount(lessons.length - 1)

  await page.locator('.path-node.locked').first().click({ force: true })
  await expect(page).toHaveURL(/\/bulgaro-vibe\/$/)

  await page.goto('/bulgaro-vibe/lesson/greetings')
  await expect(page.locator('.locked-screen')).toBeVisible()

  await page.evaluate(() => {
    localStorage.setItem('bulgaro_progress', JSON.stringify({
      alphabet: { completed: true, score: 100, completedAt: new Date().toISOString() }
    }))
  })
  await page.goto('/bulgaro-vibe/')
  await expect(page.locator('.path-node:not(.locked)')).toHaveCount(2)

  await page.goto('/bulgaro-vibe/lesson/greetings')
  await expect(page.locator('.exercise-container')).toBeVisible()
})

test('the next lesson opens after the previous one is completed', async ({ page }) => {
  await page.goto('/bulgaro-vibe/')
  await page.evaluate(() => {
    localStorage.setItem('bulgaro_progress', JSON.stringify({
      alphabet: { completed: true, score: 100, completedAt: new Date().toISOString() }
    }))
  })
  await page.reload()

  await expect(page.locator('.path-node:not(.locked)')).toHaveCount(2)
  await page.goto('/bulgaro-vibe/lesson/greetings')
  await expect(page.locator('.exercise-container')).toBeVisible()
})

test.describe('mobile path', () => {
  test.use({ viewport: { width: 320, height: 700 } })

  test('renders a smooth path with visible offsets and no overflow', async ({ page }) => {
    await openHome(page)

    await expect(page.locator('.path-curve path')).toHaveCount(1)
    await expect(page.locator('.path-connector')).toHaveCount(0)

    const positions = await page.locator('.path-node-wrapper').evaluateAll(nodes =>
      nodes.slice(0, 8).map(node => Math.round(node.getBoundingClientRect().x))
    )
    expect(new Set(positions).size).toBeGreaterThan(1)

    const hasOverflow = await page.evaluate(() =>
      document.documentElement.scrollWidth > window.innerWidth
    )
    expect(hasOverflow).toBe(false)
  })
})
