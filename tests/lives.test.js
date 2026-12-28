import test from 'node:test'
import assert from 'node:assert/strict'
import { useLivesStore } from '../src/stores/lives.js'
import { setupStore } from './test-utils.js'

test('lives decrease, persist and can be refilled or reset', () => {
  const storage = setupStore()
  const lives = useLivesStore()

  assert.equal(lives.hearts, 5)
  assert.equal(lives.loseLife(), 4)
  assert.equal(lives.loseLife(), 3)
  assert.equal(JSON.parse(storage.getItem('bulgaro_lives')).hearts, 3)

  lives.refill()
  assert.equal(lives.hearts, 5)

  lives.reset()
  assert.equal(lives.hearts, 5)
  assert.equal(storage.getItem('bulgaro_lives'), null)
})

test('lives recharge progressively every 30 minutes', () => {
  const originalNow = Date.now
  let now = 1000000
  Date.now = () => now

  try {
    setupStore()
    const lives = useLivesStore()
    lives.loseLife()
    lives.loseLife()
    assert.equal(lives.hearts, 3)

    now += 30 * 60 * 1000
    lives.checkRecharge()
    assert.equal(lives.hearts, 4)

    now += 30 * 60 * 1000
    lives.checkRecharge()
    assert.equal(lives.hearts, 5)

    now += 60 * 60 * 1000
    lives.checkRecharge()
    assert.equal(lives.hearts, 5)
  } finally {
    Date.now = originalNow
  }
})

test('lives recharge starts when a full set loses a heart', () => {
  const originalNow = Date.now
  let now = 1000000
  Date.now = () => now

  try {
    setupStore()
    const lives = useLivesStore()
    now += 31 * 60 * 1000
    lives.checkRecharge()
    assert.equal(lives.loseLife(), 4)

    now += 29 * 60 * 1000
    lives.checkRecharge()
    assert.equal(lives.hearts, 4)

    now += 60 * 1000
    lives.checkRecharge()
    assert.equal(lives.hearts, 5)
  } finally {
    Date.now = originalNow
  }
})
