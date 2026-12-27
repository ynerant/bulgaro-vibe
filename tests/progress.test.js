import test from 'node:test'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { lessons } from '../src/data/lessons.js'
import { useProgressStore } from '../src/stores/progress.js'

function createProgressStore() {
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  }
  setActivePinia(createPinia())
  return useProgressStore()
}

test('only the first lesson is unlocked initially', () => {
  const progress = createProgressStore()

  assert.equal(progress.isLessonUnlocked(lessons[0].id), true)
  assert.equal(progress.isLessonUnlocked(lessons[1].id), false)
  assert.equal(progress.isLessonUnlocked('unknown'), false)
})

test('completing a lesson unlocks only the next one', () => {
  const progress = createProgressStore()

  progress.completeLesson(lessons[0].id, 12, 12)
  assert.equal(progress.isLessonUnlocked(lessons[1].id), true)
  assert.equal(progress.isLessonUnlocked(lessons[2].id), false)

  progress.completeLesson(lessons[1].id, 10, 12)
  assert.equal(progress.isLessonUnlocked(lessons[2].id), true)
  assert.equal(progress.isLessonUnlocked(lessons[3].id), false)
})
