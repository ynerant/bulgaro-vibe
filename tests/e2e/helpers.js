import { expect } from '@playwright/test'

export async function openHome(page) {
  await page.goto('/bulgaro-vibe/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
}

export async function clickExact(locator, text) {
  await expect(locator.first()).toBeVisible()
  const count = await locator.count()
  for (let index = 0; index < count; index++) {
    const item = locator.nth(index)
    if ((await item.textContent())?.trim() === text) {
      await item.click()
      return
    }
  }
  throw new Error(`Element with text not found: ${text}`)
}

export async function answerCurrentExercise(page, exercise) {
  if (exercise.type === 'choice' || exercise.type === 'listen') {
    await clickExact(page.locator('.option-btn'), exercise.options[exercise.correct])
  } else if (exercise.type === 'match') {
    const leftColumn = page.locator('.match-column').nth(0)
    const rightColumn = page.locator('.match-column').nth(1)
    for (const left of exercise.left) {
      const right = exercise.right.find(item => item.pair === left.pair)
      await clickExact(leftColumn.locator('.match-item'), left.text)
      await clickExact(rightColumn.locator('.match-item'), right.text)
    }
    await page.locator('.match-complete .btn-check').click()
  } else if (exercise.type === 'order') {
    for (const word of exercise.words) {
      await clickExact(page.locator('.order-word-btn'), word)
    }
    await page.locator('.order-container .btn-check').click()
  } else if (exercise.type === 'fill') {
    await page.locator('.fill-input').fill(exercise.answer)
    await page.locator('.fill-container .btn-check').click()
  }

  await expect(page.locator('.feedback.correct')).toBeVisible()
  await page.locator('.btn-continue').click()
}

export async function seedProgress(page, lessonIds) {
  const progress = Object.fromEntries(lessonIds.map(id => [id, {
    completed: true,
    score: 100,
    completedAt: new Date().toISOString()
  }]))
  await page.evaluate(value => {
    localStorage.setItem('bulgaro_progress', JSON.stringify(value))
  }, progress)
}
