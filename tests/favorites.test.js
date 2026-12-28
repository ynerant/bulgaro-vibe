import test from 'node:test'
import assert from 'node:assert/strict'
import { useFavoritesStore, FAVORITES_STORAGE_KEY } from '../src/stores/favorites.js'
import { mergeReviewEntries } from '../src/utils/review.js'
import { setupStore } from './test-utils.js'

const word = {
  bulgarian: 'Здравейте',
  french: 'Bonjour',
  transliteration: 'Zdravejte'
}

test('favorites can be toggled, persisted and removed', () => {
  const storage = setupStore()
  const favorites = useFavoritesStore()

  assert.equal(favorites.toggle(word), true)
  assert.equal(favorites.isFavorite('здравейте'), true)
  assert.equal(favorites.items.length, 1)
  assert.equal(JSON.parse(storage.getItem(FAVORITES_STORAGE_KEY)).length, 1)

  assert.equal(favorites.toggle(word), false)
  assert.equal(favorites.isFavorite(word.bulgarian), false)
  assert.equal(favorites.items.length, 0)
  assert.equal(favorites.toggle({ bulgarian: '', french: '' }), false)
})

test('favorite loading ignores invalid entries and duplicates', () => {
  const storage = setupStore()
  storage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([word, word, { bulgarian: 'Invalid' }]))
  const favorites = useFavoritesStore()

  favorites.load()
  assert.equal(favorites.items.length, 1)
  assert.equal(favorites.items[0].french, 'Bonjour')
})

test('favorite words merge into the review queue without duplicates', () => {
  const existing = [{
    key: 'здравейте',
    bulgarian: 'Здравейте',
    french: 'Bonjour',
    errors: 2
  }]
  const merged = mergeReviewEntries(existing, [word, {
    bulgarian: 'Благодаря',
    french: 'Merci'
  }])

  assert.equal(merged.length, 2)
  assert.equal(merged[0].errors, 2)
  assert.equal(merged[1].errors, 0)
  assert.equal(merged[1].key, 'благодаря')
})
