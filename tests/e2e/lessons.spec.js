import { test, expect } from '@playwright/test'
import { lessons } from '../../src/data/lessons.js'
import { answerCurrentExercise, clickExact, openHome, seedProgress } from './helpers.js'

test('a complete lesson works through every exercise type', async ({ page }) => {
  const lesson = lessons.find(item => item.id === 'alphabet')
  await openHome(page)
  await page.goto('/bulgaro-vibe/lesson/alphabet')

  for (const exercise of lesson.exercises) {
    await expect(page.locator('.exercise-container')).toBeVisible()
    if (exercise.type === 'match') {
      await expect(page.locator('.match-column').nth(0).locator('.match-item')).toHaveCount(4)
      await expect(page.locator('.match-column').nth(1).locator('.match-item')).toHaveCount(4)
    }
    await answerCurrentExercise(page, exercise)
  }

  await expect(page.locator('.completion-screen')).toBeVisible()
  await expect(page.locator('.completion-screen')).toContainText('Leçon terminée')
  await page.locator('.completion-screen .btn-primary').click()
  await expect(page).toHaveURL(/\/bulgaro-vibe\/$/)
  await expect(page.locator('.path-node.completed')).toHaveCount(1)
  await expect(page.locator('.path-node:not(.locked)')).toHaveCount(2)
})

test('a newly added lesson is playable from start to finish', async ({ page }) => {
  const lessonIndex = lessons.findIndex(lesson => lesson.id === 'city')
  const lesson = lessons[lessonIndex]
  await page.goto('/bulgaro-vibe/')
  await seedProgress(page, lessons.slice(0, lessonIndex).map(item => item.id))
  await page.goto('/bulgaro-vibe/lesson/city')

  for (const exercise of lesson.exercises) {
    await expect(page.locator('.exercise-container')).toBeVisible()
    if (exercise.type === 'match') {
      await expect(page.locator('.match-column').nth(0).locator('.match-item')).toHaveCount(4)
      await expect(page.locator('.match-column').nth(1).locator('.match-item')).toHaveCount(4)
    }
    await answerCurrentExercise(page, exercise)
  }

  await expect(page.locator('.completion-screen')).toBeVisible()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_progress')))
  expect(saved.city.completed).toBe(true)
})

test('all lessons render with seeded progression', async ({ page }) => {
  await page.goto('/bulgaro-vibe/')
  await seedProgress(page, lessons.map(lesson => lesson.id))

  for (const lesson of lessons) {
    await page.goto(`/bulgaro-vibe/lesson/${lesson.id}`)
    await expect(page.locator('.exercise-container')).toBeVisible()
    await expect(page.locator('.exercise-title')).toBeVisible()
  }
})

test('losing the last life shows the refill screen and restores the lesson', async ({ page }) => {
  const exercise = lessons.find(lesson => lesson.id === 'alphabet').exercises[0]
  await openHome(page)
  await page.evaluate(() => {
    localStorage.setItem('bulgaro_lives', JSON.stringify({ hearts: 1, lastRecharge: Date.now() }))
  })
  await page.goto('/bulgaro-vibe/lesson/alphabet')

  const wrongAnswer = exercise.options.find((_, index) => index !== exercise.correct)
  await clickExact(page.locator('.option-btn'), wrongAnswer)
  await expect(page.locator('.feedback.wrong')).toBeVisible()
  await page.locator('.btn-continue').click()
  await expect(page.locator('.out-of-lives-screen')).toBeVisible()

  await page.getByRole('button', { name: 'Recharger gratuitement' }).click()
  await expect(page.locator('.exercise-container')).toBeVisible()
  const savedLives = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_lives')))
  expect(savedLives.hearts).toBe(5)
})
