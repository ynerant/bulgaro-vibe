import test from 'node:test'
import assert from 'node:assert/strict'
import { readStorage, writeStorage, removeStorage } from '../src/utils/storage.js'
import { setupStore } from './test-utils.js'

test('storage helpers recover from invalid JSON and persist values', () => {
  const storage = setupStore()
  storage.setItem('broken', '{invalid')
  assert.deepEqual(readStorage('broken', { recovered: true }), { recovered: true })

  assert.equal(writeStorage('valid', { value: 42 }), true)
  assert.deepEqual(readStorage('valid'), { value: 42 })
  assert.equal(removeStorage('valid'), true)
  assert.equal(readStorage('valid', null), null)
})
