import { defineStore } from 'pinia'
import { ref } from 'vue'
import { readStorage, writeStorage, removeStorage } from '../utils/storage.js'

const STORAGE_KEY = 'bulgaro_cosmetics'

const THEMES = {
  'theme-ocean': { primary: '#0077be', secondary: '#00b4d8', primaryDark: '#005a8b', secondaryDark: '#0096b8' },
  'theme-sunset': { primary: '#ff6b35', secondary: '#f7c59f', primaryDark: '#d94a1a', secondaryDark: '#e0a878' },
  'theme-forest': { primary: '#2d6a4f', secondary: '#52b788', primaryDark: '#1b4332', secondaryDark: '#40916c' }
}

export const useCosmeticsStore = defineStore('cosmetics', () => {
  const ownedItems = ref([])
  const equippedTheme = ref(null)
  const equippedFrame = ref(null)
  const equippedMascot = ref(null)

  function loadFromStorage() {
    const data = readStorage(STORAGE_KEY, null)
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      ownedItems.value = Array.isArray(data.owned)
        ? data.owned.filter(item => typeof item === 'string')
        : []
      equippedTheme.value = typeof data.equippedTheme === 'string' ? data.equippedTheme : null
      equippedFrame.value = typeof data.equippedFrame === 'string' ? data.equippedFrame : null
      equippedMascot.value = typeof data.equippedMascot === 'string' ? data.equippedMascot : null
    }
    applyEquipped()
  }

  function saveToStorage() {
    writeStorage(STORAGE_KEY, {
      owned: ownedItems.value,
      equippedTheme: equippedTheme.value,
      equippedFrame: equippedFrame.value,
      equippedMascot: equippedMascot.value
    })
  }

  function ownItem(itemId) {
    if (!ownedItems.value.includes(itemId)) {
      ownedItems.value.push(itemId)
      saveToStorage()
    }
  }

  function isOwned(itemId) {
    return ownedItems.value.includes(itemId)
  }

  function equip(item) {
    if (!isOwned(item.id)) return false
    
    if (item.type === 'theme') {
      equippedTheme.value = item.id
    } else if (item.type === 'frame') {
      equippedFrame.value = item.id
    } else if (item.type === 'mascot') {
      equippedMascot.value = item.id
    }
    
    applyEquipped()
    saveToStorage()
    return true
  }

  function applyEquipped() {
    if (typeof document === 'undefined') return
    // Apply theme
    if (equippedTheme.value && THEMES[equippedTheme.value]) {
      const theme = THEMES[equippedTheme.value]
      document.documentElement.style.setProperty('--color-primary', theme.primary)
      document.documentElement.style.setProperty('--color-secondary', theme.secondary)
      document.documentElement.style.setProperty('--color-primary-dark', theme.primaryDark)
      document.documentElement.style.setProperty('--color-secondary-dark', theme.secondaryDark)
    } else {
      // Reset to default
      document.documentElement.style.removeProperty('--color-primary')
      document.documentElement.style.removeProperty('--color-secondary')
      document.documentElement.style.removeProperty('--color-primary-dark')
      document.documentElement.style.removeProperty('--color-secondary-dark')
    }
  }

  function unequip(itemId) {
    if (equippedTheme.value === itemId) equippedTheme.value = null
    if (equippedFrame.value === itemId) equippedFrame.value = null
    if (equippedMascot.value === itemId) equippedMascot.value = null
    applyEquipped()
    saveToStorage()
  }

  function reset() {
    ownedItems.value = []
    equippedTheme.value = null
    equippedFrame.value = null
    equippedMascot.value = null
    applyEquipped()
    removeStorage(STORAGE_KEY)
  }

  return {
    ownedItems,
    equippedTheme,
    equippedFrame,
    equippedMascot,
    loadFromStorage,
    ownItem,
    isOwned,
    equip,
    unequip,
    applyEquipped,
    reset
  }
})
