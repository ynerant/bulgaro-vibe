import { test, expect } from '@playwright/test'
import { lessons } from '../../src/data/lessons.js'
import { seedProgress, answerCurrentExercise, clickExact } from './helpers.js'

async function openUnfinishedVerbsLesson(page) {
  const lessonIndex = lessons.findIndex(lesson => lesson.id === 'verbs')
  await page.goto('/bulgaro-vibe/')
  await seedProgress(page, lessons.slice(0, lessonIndex).map(lesson => lesson.id))
  await page.goto('/bulgaro-vibe/lesson/verbs')
}

test('clicking a Bulgarian verb shows its translation and conjugation', async ({ page }) => {
  await openUnfinishedVerbsLesson(page)
  const word = page.locator('.option-btn .bulgarian-word').filter({ hasText: 'Съм' }).first()
  await word.click()

  const popover = page.locator('.word-popover')
  await expect(popover).toBeVisible()
  await expect(popover).toContainText('être')
  await expect(popover).toContainText('Conjugaison')
  await expect(popover).toContainText('те са')

  const wordBox = await word.boundingBox()
  const popoverBox = await popover.boundingBox()
  const viewport = page.viewportSize()
  if (!wordBox || !popoverBox || !viewport) throw new Error('Popover geometry is unavailable')
  const horizontalOverlap = Math.max(0,
    Math.min(wordBox.x + wordBox.width, popoverBox.x + popoverBox.width) -
    Math.max(wordBox.x, popoverBox.x)
  )
  const verticalGap = popoverBox.y >= wordBox.y + wordBox.height
    ? popoverBox.y - wordBox.y - wordBox.height
    : wordBox.y - popoverBox.y - popoverBox.height
  expect(horizontalOverlap).toBeGreaterThan(0)
  expect(verticalGap).toBeGreaterThanOrEqual(0)
  expect(verticalGap).toBeLessThanOrEqual(24)
  expect(popoverBox.x).toBeGreaterThanOrEqual(0)
  expect(popoverBox.y).toBeGreaterThanOrEqual(0)
  expect(popoverBox.x + popoverBox.width).toBeLessThanOrEqual(viewport.width)
  expect(popoverBox.y + popoverBox.height).toBeLessThanOrEqual(viewport.height)
  await page.locator('.word-popover-close').click()
})

test('new words are colored only while the lesson is unfinished', async ({ page }) => {
  await openUnfinishedVerbsLesson(page)
  await expect(page.locator('.bulgarian-word.word-new').first()).toBeVisible()

  await page.evaluate(() => {
    const progress = JSON.parse(localStorage.getItem('bulgaro_progress'))
    progress.verbs = { completed: true, score: 100, completedAt: new Date().toISOString() }
    localStorage.setItem('bulgaro_progress', JSON.stringify(progress))
  })
  await page.reload()
  await expect(page.locator('.bulgarian-word.word-new')).toHaveCount(0)
})

test('Bulgarian words and exercise options work with the keyboard', async ({ page }) => {
  await openUnfinishedVerbsLesson(page)
  const word = page.locator('.option-btn .bulgarian-word').filter({ hasText: 'Съм' }).first()
  await word.focus()
  await page.keyboard.press('Enter')

  await expect(page.locator('.word-popover')).toBeVisible()
  await expect(page.locator('.feedback')).toHaveCount(0)
  await page.locator('.word-popover-close').click()

  const option = page.locator('.option-btn').first()
  await option.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.feedback')).toBeVisible()
})

test('clicking a verb inside a sentence shows its conjugation', async ({ page }) => {
  await openUnfinishedVerbsLesson(page)
  const lesson = lessons.find(item => item.id === 'verbs')
  for (const exercise of lesson.exercises.slice(0, 4)) {
    await answerCurrentExercise(page, exercise)
  }

  await clickExact(page.locator('.order-word-btn'), 'искам')
  await page.locator('.order-container .btn-check').click()
  await expect(page.locator('.feedback.wrong')).toBeVisible()

  const verb = page.locator('.correct-answer .bulgarian-word').filter({ hasText: 'съм' })
  await expect(verb).toBeVisible()
  await verb.click()

  const popover = page.locator('.word-popover')
  await expect(popover).toBeVisible()
  await expect(popover).toContainText('être')
  await expect(popover).toContainText('Conjugaison')
  await expect(popover).toContainText('те са')
})
