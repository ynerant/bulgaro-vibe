import test from 'node:test'
import assert from 'node:assert/strict'
import { vocabulary } from '../src/data/vocabulary.js'
import { getDictionaryEntries, normalizeWord } from '../src/utils/dictionary.js'

test('complete dictionary export contains clean unique entries', () => {
  const entries = getDictionaryEntries()
  const keys = new Set()

  assert.ok(entries.length >= 700)
  for (const entry of entries) {
    assert.match(entry.bulgarian, /[\u0400-\u04FF]/)
    assert.ok(entry.french)
    const key = normalizeWord(entry.bulgarian)
    assert.equal(keys.has(key), false, `duplicate ${entry.bulgarian}`)
    keys.add(key)
  }
})

test('vocabulary categories and words are complete', () => {
  assert.deepEqual(Object.keys(vocabulary), ['basics', 'numbers', 'family', 'food', 'travel', 'time'])

  for (const [category, words] of Object.entries(vocabulary)) {
    assert.ok(words.length > 0, category)
    const bulgarianWords = new Set()

    for (const word of words) {
      assert.ok(word.bulgarian, category)
      assert.ok(word.transliteration, category)
      assert.ok(word.french, category)
      assert.match(word.bulgarian, /[\u0400-\u04FF]/, category)
      assert.equal(bulgarianWords.has(word.bulgarian), false, `${category}: duplicate ${word.bulgarian}`)
      bulgarianWords.add(word.bulgarian)
    }
  }
})
