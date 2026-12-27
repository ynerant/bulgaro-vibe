import test from 'node:test'
import assert from 'node:assert/strict'
import { lessons, units } from '../src/data/lessons.js'

test('lesson catalog is complete and exercises are valid', () => {
  assert.equal(units.length, 4)
  assert.equal(lessons.length, 18)

  for (const lesson of lessons) {
    assert.equal(lesson.exercises.length, 12, lesson.id)

    for (const exercise of lesson.exercises) {
      assert.ok(exercise.prompt, `${lesson.id}: missing prompt`)
      assert.ok(['choice', 'match', 'listen', 'order'].includes(exercise.type), `${lesson.id}: invalid type`)

      if (exercise.type === 'choice' || exercise.type === 'listen') {
        assert.ok(exercise.options.length >= 2, `${lesson.id}: not enough options`)
        assert.ok(Number.isInteger(exercise.correct), `${lesson.id}: invalid correct answer`)
        assert.ok(exercise.correct >= 0 && exercise.correct < exercise.options.length, `${lesson.id}: correct answer out of range`)
      }

      if (exercise.type === 'listen') {
        assert.ok(exercise.audioText, `${lesson.id}: missing audio text`)
      }

      if (exercise.type === 'match') {
        assert.equal(exercise.left.length, exercise.right.length, `${lesson.id}: unbalanced pairs`)
        assert.ok(exercise.left.length >= 3 && exercise.left.length <= 4, `${lesson.id}: invalid pair count`)
      }

      if (exercise.type === 'order') {
        assert.ok(exercise.words.length > 0, `${lesson.id}: missing words`)
        assert.ok(exercise.answer, `${lesson.id}: missing answer`)
      }
    }
  }
})
