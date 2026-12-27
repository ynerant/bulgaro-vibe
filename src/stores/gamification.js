import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'bulgaro_gamification'

export const useGamificationStore = defineStore('gamification', () => {
  const streak = ref(0)
  const gems = ref(0)
  const totalXP = ref(0)
  const lastActiveDate = ref(null)
  const badges = ref([
    { id: 'first_lesson', name: 'Première leçon', icon: '🎯', earned: false },
    { id: 'streak_3', name: '3 jours d\'affilée', icon: '🔥', earned: false },
    { id: 'streak_7', name: 'Semaine parfaite', icon: '📅', earned: false },
    { id: 'xp_100', name: 'Centurie', icon: '💯', earned: false },
    { id: 'xp_500', name: 'Demi-millier', icon: '🥉', earned: false },
    { id: 'xp_1000', name: 'Mille XP', icon: '🥇', earned: false }
  ])

  const level = computed(() => Math.floor(totalXP.value / 100) + 1)
  const xpForNextLevel = computed(() => level.value * 100)
  const xpProgress = computed(() => totalXP.value % 100)

  function addXP(amount) {
    totalXP.value += amount
    checkBadges()
    saveToStorage()
  }

  function addGems(amount) {
    gems.value += amount
    saveToStorage()
  }

  function updateStreak() {
    const today = new Date().toDateString()
    if (lastActiveDate.value === today) return

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    if (lastActiveDate.value === yesterday.toDateString()) {
      streak.value++
    } else if (lastActiveDate.value !== null) {
      streak.value = 1
    } else {
      streak.value = 1
    }
    lastActiveDate.value = today
    checkBadges()
    saveToStorage()
  }

  function checkBadges() {
    badges.value.forEach(badge => {
      if (badge.earned) return
      switch (badge.id) {
        case 'first_lesson':
          if (totalXP.value >= 10) badge.earned = true
          break
        case 'streak_3':
          if (streak.value >= 3) badge.earned = true
          break
        case 'streak_7':
          if (streak.value >= 7) badge.earned = true
          break
        case 'xp_100':
          if (totalXP.value >= 100) badge.earned = true
          break
        case 'xp_500':
          if (totalXP.value >= 500) badge.earned = true
          break
        case 'xp_1000':
          if (totalXP.value >= 1000) badge.earned = true
          break
      }
    })
  }

  function saveToStorage() {
    const data = {
      streak: streak.value,
      gems: gems.value,
      totalXP: totalXP.value,
      lastActiveDate: lastActiveDate.value,
      badges: badges.value
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const data = JSON.parse(stored)
      streak.value = data.streak || 0
      gems.value = data.gems || 0
      totalXP.value = data.totalXP || 0
      lastActiveDate.value = data.lastActiveDate || null
      badges.value = data.badges || badges.value
    }
    updateStreak()
  }

  function reset() {
    streak.value = 0
    gems.value = 0
    totalXP.value = 0
    lastActiveDate.value = null
    badges.value.forEach(b => b.earned = false)
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    streak,
    gems,
    totalXP,
    level,
    xpForNextLevel,
    xpProgress,
    badges,
    addXP,
    addGems,
    updateStreak,
    saveToStorage,
    loadFromStorage,
    reset
  }
})
