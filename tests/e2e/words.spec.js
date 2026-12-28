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
  await page.locator('.option-btn .bulgarian-word').filter({ hasText: 'Съм' }).first().click()

  const popover = page.locator('.word-popover')
  await expect(popover).toBeVisible()
  await expect(popover).toContainText('être')
  await expect(popover).toContainText('Conjugaison')
  await expect(popover).toContainText('те са')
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
