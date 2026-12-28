import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeTtsRate } from '../src/utils/tts.js'

test('speech rates are normalized and bounded', () => {
  assert.equal(normalizeTtsRate(0.65), 0.65)
  assert.equal(normalizeTtsRate('1'), 1)
  assert.equal(normalizeTtsRate(0.1), 0.5)
  assert.equal(normalizeTtsRate(2), 1.5)
  assert.equal(normalizeTtsRate('invalid'), 0.85)
  assert.equal(normalizeTtsRate(undefined), 0.85)
  assert.equal(normalizeTtsRate(null), 0.85)
  assert.equal(normalizeTtsRate(false), 0.85)
})
