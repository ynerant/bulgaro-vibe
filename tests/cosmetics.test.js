import test from 'node:test'
import assert from 'node:assert/strict'
import { cosmetics } from '../src/data/lessons.js'
import { useCosmeticsStore } from '../src/stores/cosmetics.js'
import { setupStore } from './test-utils.js'

test('cosmetics can be owned, equipped and unequipped', () => {
  const storage = setupStore()
  const properties = new Map()
  globalThis.document = {
    documentElement: {
      style: {
        setProperty: (key, value) => properties.set(key, value),
        removeProperty: key => properties.delete(key)
      }
    }
  }

  try {
    const store = useCosmeticsStore()
    const theme = cosmetics.find(item => item.type === 'theme')
    const frame = cosmetics.find(item => item.type === 'frame')

    assert.equal(store.equip(theme), false)
    store.ownItem(theme.id)
    assert.equal(store.isOwned(theme.id), true)
    assert.equal(store.equip(theme), true)
    assert.equal(store.equippedTheme, theme.id)
    assert.equal(properties.has('--color-primary'), true)
    assert.equal(JSON.parse(storage.getItem('bulgaro_cosmetics')).owned.includes(theme.id), true)

    store.unequip(theme.id)
    assert.equal(store.equippedTheme, null)
    assert.equal(properties.has('--color-primary'), false)

    store.ownItem(frame.id)
    assert.equal(store.equip(frame), true)
    assert.equal(store.equippedFrame, frame.id)

    store.reset()
    assert.deepEqual(store.ownedItems, [])
    assert.equal(store.equippedFrame, null)
    assert.equal(storage.getItem('bulgaro_cosmetics'), null)
  } finally {
    delete globalThis.document
  }
})
