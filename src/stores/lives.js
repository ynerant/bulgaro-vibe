import { defineStore } from 'pinia'
import { ref } from 'vue'
import { readStorage, writeStorage, removeStorage } from '../utils/storage.js'

const STORAGE_KEY = 'bulgaro_lives'
const MAX_HEARTS = 5
const RECHARGE_INTERVAL = 30 * 60 * 1000 // 30 minutes

export const useLivesStore = defineStore('lives', () => {
  const hearts = ref(MAX_HEARTS)
  const lastRecharge = ref(Date.now())

  function load() {
    const data = readStorage(STORAGE_KEY, null)
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      const storedHearts = Number(data.hearts)
      const storedRecharge = Number(data.lastRecharge)
      hearts.value = Number.isFinite(storedHearts)
        ? Math.min(MAX_HEARTS, Math.max(0, Math.floor(storedHearts)))
        : MAX_HEARTS
      lastRecharge.value = Number.isFinite(storedRecharge) && storedRecharge > 0
        ? storedRecharge
        : Date.now()
    }
    checkRecharge()
  }

  function checkRecharge() {
    const now = Date.now()
    const elapsed = Math.max(0, now - lastRecharge.value)
    const recharges = Math.floor(elapsed / RECHARGE_INTERVAL)
    if (recharges <= 0) return

    lastRecharge.value = lastRecharge.value + (recharges * RECHARGE_INTERVAL)
    if (hearts.value < MAX_HEARTS) {
      hearts.value = Math.min(MAX_HEARTS, hearts.value + recharges)
    }
    save()
  }

  function save() {
    writeStorage(STORAGE_KEY, {
      hearts: hearts.value,
      lastRecharge: lastRecharge.value
    })
  }

  function loseLife() {
    checkRecharge()
    if (hearts.value > 0) {
      const wasFull = hearts.value === MAX_HEARTS
      if (wasFull) lastRecharge.value = Date.now()
      hearts.value--
      save()
      return hearts.value
    }
    return 0
  }

  function refill() {
    hearts.value = MAX_HEARTS
    lastRecharge.value = Date.now()
    save()
  }

  function reset() {
    hearts.value = MAX_HEARTS
    lastRecharge.value = Date.now()
    removeStorage(STORAGE_KEY)
  }

  return {
    hearts,
    maxHearts: MAX_HEARTS,
    load,
    checkRecharge,
    loseLife,
    refill,
    reset
  }
})
