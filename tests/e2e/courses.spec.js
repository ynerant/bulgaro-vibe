import { test, expect } from '@playwright/test'
import { courses } from '../../src/data/courses.js'

test('course catalog is reachable from the bottom navigation', async ({ page }) => {
  await page.goto('/bulgaro-vibe/')
  const coursesLink = page.locator('.bottom-nav a').filter({ hasText: 'Cours' })
  await coursesLink.click()

  await expect(page).toHaveURL(/\/bulgaro-vibe\/courses$/)
  await expect(page.locator('h1')).toContainText('Cours de bulgare')
  await expect(page.locator('.course-card')).toHaveCount(8)
  await expect(coursesLink).toHaveAttribute('aria-current', 'page')

  await page.locator('.course-card').first().click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/courses\/alphabet$/)
  await expect(page.locator('h1')).toHaveText('Alphabet et prononciation')
  await expect(page.locator('.course-section')).toHaveCount(courses.find(course => course.id === 'alphabet').sections.length)
  await expect(page.locator('.example-card').first()).toBeVisible()
  await expect(page.locator('.section-details')).toHaveCount(courses.find(course => course.id === 'alphabet').sections.length)
  await expect(page.locator('.detail-example-card')).toHaveCount(courses.find(course => course.id === 'alphabet').sections.length * 2)
  await expect(page.locator('.section-warning')).toHaveCount(courses.find(course => course.id === 'alphabet').sections.length)
  await expect(page.locator('.section-details h3').first()).toHaveText('Approfondissement')
  await expect(page.locator('.dialogue-line')).toHaveCount(5)
  await expect(page.locator('.practice-card')).toHaveCount(3)
  await page.locator('.practice-answer summary').first().click()
  await expect(page.locator('.practice-answer-bg').first()).toBeVisible()

  await page.locator('.back-link').click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/courses$/)
})

test('exercise links open the relevant theory course', async ({ page }) => {
  await page.goto('/bulgaro-vibe/lesson/alphabet')
  const courseLink = page.locator('.exercise-course-link')

  await expect(courseLink).toBeVisible()
  await expect(courseLink).toContainText('Alphabet et prononciation')
  await courseLink.click()

  await expect(page).toHaveURL(/\/bulgaro-vibe\/courses\/alphabet$/)
  await expect(page.locator('h1')).toHaveText('Alphabet et prononciation')
})

test('course detail works on a small screen with a direct URL', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/bulgaro-vibe/courses/present-tense')

  await expect(page.locator('h1')).toHaveText('Le présent des verbes')
  await expect(page.locator('.course-section')).toHaveCount(courses.find(course => course.id === 'present-tense').sections.length)
  await expect(page.locator('.bottom-nav')).toBeVisible()
  const hasOverflow = await page.evaluate(() =>
    document.documentElement.scrollWidth > window.innerWidth
  )
  expect(hasOverflow).toBe(false)
})
