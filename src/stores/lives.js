import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'bulgaro_lives'
const MAX_HEARTS = 5
const RECHARGE_INTERVAL = 30 * 60 * 1000 // 30 minutes

export const useLivesStore = defineStore('lives', () => {
  const hearts = ref(MAX_HEARTS)
  const lastRecharge = ref(Date.now())

  function load() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const data = JSON.parse(stored)
      hearts.value = data.hearts ?? MAX_HEARTS
      lastRecharge.value = data.lastRecharge || Date.now()
    }
    checkRecharge()
  }

  function checkRecharge() {
    const now = Date.now()
    const elapsed = now - lastRecharge.value
    const recharges = Math.floor(elapsed / RECHARGE_INTERVAL)
    if (recharges > 0 && hearts.value < MAX_HEARTS) {
      hearts.value = Math.min(MAX_HEARTS, hearts.value + recharges)
      lastRecharge.value = lastRecharge.value + (recharges * RECHARGE_INTERVAL)
      save()
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      hearts: hearts.value,
      lastRecharge: lastRecharge.value
    }))
  }

  function loseLife() {
    if (hearts.value > 0) {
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
    localStorage.removeItem(STORAGE_KEY)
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
