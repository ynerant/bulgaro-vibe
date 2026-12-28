import test from 'node:test'
import assert from 'node:assert/strict'
import { getWordInfo, normalizeWord } from '../src/utils/dictionary.js'
import { lessons } from '../src/data/lessons.js'

test('dictionary returns translations extracted from lessons', () => {
  assert.equal(getWordInfo('Здравейте').french, 'Bonjour')
  assert.equal(getWordInfo('Мляко').french, 'Lait')
  assert.equal(getWordInfo('Чай').french, 'Thé')
  assert.equal(getWordInfo('unknown'), null)
  assert.equal(normalizeWord('  Здравейте! '), 'здравейте')
})

test('verb forms include their present conjugation', () => {
  const youHave = getWordInfo('имаш')
  assert.equal(youHave.french, 'avoir')
  assert.ok(youHave.conjugation.includes('ti имаш'))
  assert.ok(youHave.conjugation.includes('те имат'))

  assert.equal(getWordInfo('си').french, 'être')
  assert.equal(getWordInfo('чете').french, 'lire')
  assert.equal(getWordInfo('ля\u0433\u0430\u043c\u0435')?.french, 'se coucher')
})

test('every Bulgarian word in the lessons has a dictionary entry', () => {
  const words = new Set()

  function collect(value) {
    if (typeof value === 'string') {
      for (const word of value.match(/[\u0400-\u04FF]+/g) || []) {
        words.add(normalizeWord(word))
      }
    } else if (Array.isArray(value)) {
      value.forEach(collect)
    } else if (value && typeof value === 'object') {
      Object.values(value).forEach(collect)
    }
  }

  for (const lesson of lessons) collect(lesson.exercises)
  const missing = [...words].filter(word => !getWordInfo(word))
  assert.deepEqual(missing, [])
})
