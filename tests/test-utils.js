import { createPinia, setActivePinia } from 'pinia'

export function createStorage() {
  const values = new Map()
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null
    },
    setItem(key, value) {
      values.set(key, String(value))
    },
    removeItem(key) {
      values.delete(key)
    },
    clear() {
      values.clear()
    }
  }
}

export function setupStore() {
  const storage = createStorage()
  globalThis.localStorage = storage
  setActivePinia(createPinia())
  return storage
}
