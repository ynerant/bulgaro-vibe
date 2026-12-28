import test from 'node:test'
import assert from 'node:assert/strict'
import { lessons, units, cosmetics } from '../src/data/lessons.js'

test('lesson catalog is complete and exercises are valid', () => {
  assert.equal(units.length, 22)
  assert.equal(lessons.length, 200)
  assert.equal(lessons.reduce((total, lesson) => total + lesson.exercises.length, 0), 2400)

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
        assert.equal(exercise.left.length, 4, `${lesson.id}: matching exercises must have 4 pairs`)
        const leftPairs = exercise.left.map(item => item.pair).sort((a, b) => a - b)
        const rightPairs = exercise.right.map(item => item.pair).sort((a, b) => a - b)
        assert.deepEqual(leftPairs, rightPairs, `${lesson.id}: pair IDs do not match`)
        assert.equal(new Set(leftPairs).size, 4, `${lesson.id}: duplicate pair IDs`)
      }

      if (exercise.type === 'order') {
        assert.ok(exercise.words.length > 0, `${lesson.id}: missing words`)
        assert.ok(exercise.answer, `${lesson.id}: missing answer`)
      }
    }
  }
})

test('lesson exercises do not repeat the same semantic prompt', () => {
  const normalize = value => String(value ?? '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
  const seen = new Map()

  for (const lesson of lessons) {
    for (const [index, exercise] of lesson.exercises.entries()) {
      let signature
      if (exercise.type === 'order') {
        signature = `order:${normalize(exercise.answer)}`
      } else if (exercise.type === 'listen') {
        signature = `listen:${normalize(exercise.audioText)}:${normalize(exercise.options[exercise.correct])}`
      } else if (exercise.type === 'choice') {
        signature = `choice:${normalize(exercise.prompt)}:${normalize(exercise.options.join('|'))}`
      } else {
        signature = `match:${normalize(exercise.left.map(item => item.text).join('|'))}`
      }
      const location = `${lesson.id}/${index}`
      assert.ok(!seen.has(signature), `Duplicate exercise ${location} and ${seen.get(signature)}`)
      seen.set(signature, location)
    }
  }
})

test('units, lesson IDs, cosmetics and exercise types are coherent', () => {
  const lessonIds = lessons.map(lesson => lesson.id)
  assert.equal(new Set(lessonIds).size, lessonIds.length)

  for (const unit of units) {
    assert.ok(unit.lessons.length > 0, unit.id)
    for (const lessonId of unit.lessons) {
      assert.ok(lessonIds.includes(lessonId), `${unit.id}: unknown lesson ${lessonId}`)
    }
  }

  for (const item of cosmetics) {
    assert.ok(item.id && item.name && item.icon, item.id)
    assert.ok(item.price > 0, item.id)
    assert.ok(['theme', 'frame', 'mascot'].includes(item.type), item.id)
  }

  const exerciseTypes = new Set(lessons.flatMap(lesson => lesson.exercises.map(exercise => exercise.type)))
  for (const type of ['choice', 'match', 'listen', 'order']) {
    assert.equal(exerciseTypes.has(type), true, `missing exercise type ${type}`)
  }
})
