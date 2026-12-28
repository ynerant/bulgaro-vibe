import test from 'node:test'
import assert from 'node:assert/strict'
import { getReviewEntries, getReviewKeys } from '../src/utils/review.js'

test('review entries contain real Bulgarian-French pairs', () => {
  const choice = getReviewEntries({
    type: 'choice',
    prompt: 'Comment dit-on "Bonjour" ?',
    options: ['Здравейте', 'Довиждане', 'Благодаря', 'Моля'],
    correct: 0,
    explanation: 'Здравейте = Bonjour.'
  })
  assert.equal(choice.length, 1)
  assert.equal(choice[0].bulgarian, 'Здравейте')
  assert.equal(choice[0].french, 'Bonjour')
  assert.equal(choice[0].key, 'здравейте')

  const order = getReviewEntries({
    type: 'order',
    prompt: 'Construis : "Je suis bulgare"',
    answer: 'Аз съм българин'
  })
  assert.equal(order[0].french, 'Je suis bulgare')

  const listen = getReviewEntries({
    type: 'listen',
    audioText: 'Благодаря',
    options: ['Merci', 'Bonjour', 'Au revoir', 'De rien'],
    correct: 0
  })
  assert.equal(listen[0].french, 'Merci')
})

test('matching reviews every pair and invalid exercises are ignored', () => {
  const exercise = {
    type: 'match',
    left: [{ text: 'Гара', pair: 1 }, { text: 'Хотел', pair: 2 }],
    right: [{ text: 'Hôtel', pair: 2 }, { text: 'Gare', pair: 1 }]
  }
  const entries = getReviewEntries(exercise)
  assert.deepEqual(entries.map(entry => [entry.bulgarian, entry.french]), [
    ['Гара', 'Gare'],
    ['Хотел', 'Hôtel']
  ])
  assert.deepEqual(getReviewKeys(exercise), ['гара', 'хотел'])
  assert.deepEqual(getReviewEntries({ type: 'unknown' }), [])
  assert.deepEqual(getReviewEntries(null), [])
})
