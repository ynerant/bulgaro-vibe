import { defineStore } from 'pinia'
import { ref } from 'vue'
import { readStorage, writeStorage, removeStorage } from '../utils/storage.js'
import { normalizeReviewText } from '../utils/review.js'

export const FAVORITES_STORAGE_KEY = 'bulgaro_favorites'

function normalizeWord(word) {
  if (!word || typeof word !== 'object') return null
  const bulgarian = String(word.bulgarian ?? '').trim()
  const french = String(word.french ?? '').trim()
  if (!bulgarian || !french) return null
  return {
    key: normalizeReviewText(bulgarian),
    bulgarian,
    french,
    transliteration: typeof word.transliteration === 'string' ? word.transliteration : '',
    addedAt: typeof word.addedAt === 'string' ? word.addedAt : null
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref([])

  function load() {
    const stored = readStorage(FAVORITES_STORAGE_KEY, [])
    const words = Array.isArray(stored) ? stored.map(normalizeWord).filter(Boolean) : []
    items.value = words.filter((word, index) =>
      words.findIndex(candidate => candidate.key === word.key) === index
    )
  }

  function save() {
    writeStorage(FAVORITES_STORAGE_KEY, items.value)
  }

  function isFavorite(bulgarian) {
    const key = normalizeReviewText(bulgarian)
    return Boolean(key) && items.value.some(word => word.key === key)
  }

  function toggle(word) {
    const normalized = normalizeWord(word)
    if (!normalized) return false
    if (!normalized.addedAt) normalized.addedAt = new Date().toISOString()
    const index = items.value.findIndex(item => item.key === normalized.key)
    if (index >= 0) {
      items.value.splice(index, 1)
      save()
      return false
    }
    items.value.push(normalized)
    save()
    return true
  }

  function remove(bulgarian) {
    const key = normalizeReviewText(bulgarian)
    const index = items.value.findIndex(word => word.key === key)
    if (index < 0) return false
    items.value.splice(index, 1)
    save()
    return true
  }

  function reset() {
    items.value = []
    removeStorage(FAVORITES_STORAGE_KEY)
  }

  return {
    items,
    load,
    isFavorite,
    toggle,
    remove,
    reset
  }
})
