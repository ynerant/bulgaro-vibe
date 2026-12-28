import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { readStorage, writeStorage, removeStorage } from '../utils/storage.js'
import { normalizeTtsRate } from '../utils/tts.js'

const STORAGE_KEY = 'bulgaro_gamification'
const SETTINGS_KEY = 'bulgaro_settings'

function numberOr(value, fallback) {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

export const useGamificationStore = defineStore('gamification', () => {
  // Core stats
  const streak = ref(0)
  const gems = ref(50) // Start with some gems
  const totalXP = ref(0)
  const lastActiveDate = ref(null)
  const streakFreezes = ref(1) // Start with 1 freeze
  const lessonsCompleted = ref(0)
  const perfectLessons = ref(0)
  const questsClaimed = ref(0)

  // Daily quests
  const dailyQuests = ref([])
  const lastQuestReset = ref(null)

  // Badges
  const badges = ref([
    { id: 'first_lesson', name: 'Première leçon', icon: '🎯', earned: false },
    { id: 'streak_3', name: '3 jours d\'affilée', icon: '🔥', earned: false },
    { id: 'streak_7', name: 'Semaine parfaite', icon: '📅', earned: false },
    { id: 'streak_30', name: 'Mois de feu', icon: '🌋', earned: false },
    { id: 'xp_100', name: 'Centurie', icon: '💯', earned: false },
    { id: 'xp_500', name: 'Demi-millier', icon: '🥉', earned: false },
    { id: 'xp_1000', name: 'Mille XP', icon: '🥇', earned: false },
    { id: 'xp_5000', name: 'Cinq mille', icon: '💎', earned: false },
    { id: 'lessons_5', name: 'Cinq leçons', icon: '📚', earned: false },
    { id: 'lessons_10', name: 'Dix leçons', icon: '📖', earned: false },
    { id: 'perfect_lesson', name: 'Sans faute', icon: '💯', earned: false },
    { id: 'quest_master', name: 'Maître des quêtes', icon: '⭐', earned: false }
  ])

  // Settings
  const darkMode = ref(false)
  const darkModeAuto = ref(true) // Follow system preference by default
  const soundEnabled = ref(true)
  const ttsEnabled = ref(true)
  const ttsRate = ref(0.85)

  // System theme detection (safe for all browsers)
  let systemDarkQuery = null
  if (typeof window !== 'undefined' && window.matchMedia) {
    try {
      systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)')
    } catch (e) {
      systemDarkQuery = null
    }
  }

  function applySystemTheme() {
    if (darkModeAuto.value && systemDarkQuery) {
      darkMode.value = systemDarkQuery.matches
      applyDarkMode()
    }
  }

  // Listen for system theme changes
  if (systemDarkQuery && systemDarkQuery.addEventListener) {
    systemDarkQuery.addEventListener('change', applySystemTheme)
  }

  // Computed
  const level = computed(() => Math.floor(totalXP.value / 100) + 1)
  const xpForNextLevel = computed(() => level.value * 100)
  const xpProgress = computed(() => totalXP.value % 100)

  const completedQuestsToday = computed(() =>
    dailyQuests.value.filter(q => q.completed).length
  )

  // Actions
  function addXP(amount) {
    generateDailyQuests()
    totalXP.value += amount
    checkBadges()
    checkQuests('xp', amount)
    saveToStorage()
  }

  function addGems(amount) {
    gems.value += amount
    saveToStorage()
  }

  function spendGems(amount) {
    if (gems.value >= amount) {
      gems.value -= amount
      saveToStorage()
      return true
    }
    return false
  }

  function useStreakFreeze() {
    if (streakFreezes.value > 0) {
      streakFreezes.value--
      saveToStorage()
      return true
    }
    // Try to buy with gems
    if (spendGems(20)) {
      streakFreezes.value++
      streakFreezes.value--
      return true
    }
    return false
  }

  function buyStreakFreeze() {
    if (spendGems(20)) {
      streakFreezes.value++
      saveToStorage()
      return true
    }
    return false
  }

  function updateStreak() {
    const today = new Date().toDateString()
    if (lastActiveDate.value === today) return

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    if (lastActiveDate.value === yesterday.toDateString()) {
      streak.value++
    } else if (lastActiveDate.value !== null) {
      // Streak broken - check if we have a freeze
      if (streakFreezes.value > 0) {
        streakFreezes.value--
        streak.value++
      } else {
        streak.value = 1
      }
    } else {
      streak.value = 1
    }
    lastActiveDate.value = today
    checkBadges()
    checkQuests('streak', streak.value)
    saveToStorage()
  }

  // Daily quests
  function generateDailyQuests() {
    const today = new Date().toDateString()
    if (lastQuestReset.value === today && dailyQuests.value.length > 0) {
      return
    }

    const questTemplates = [
      { id: 'complete_1_lesson', name: 'Terminer 1 leçon', icon: '📚', target: 1, reward: 10, type: 'lessons' },
      { id: 'complete_2_lessons', name: 'Terminer 2 leçons', icon: '📖', target: 2, reward: 20, type: 'lessons' },
      { id: 'earn_50_xp', name: 'Gagner 50 XP', icon: '⚡', target: 50, reward: 15, type: 'xp' },
      { id: 'earn_100_xp', name: 'Gagner 100 XP', icon: '🌟', target: 100, reward: 25, type: 'xp' },
      { id: 'perfect_lesson', name: 'Leçon sans faute', icon: '🎯', target: 1, reward: 20, type: 'perfect' },
      { id: 'perfect_2_lessons', name: '2 leçons sans faute', icon: '💯', target: 2, reward: 40, type: 'perfect' },
      { id: 'review_words', name: 'Réviser 5 mots', icon: '🔄', target: 5, reward: 15, type: 'review' },
      { id: 'streak_bonus', name: 'Garder la série', icon: '🔥', target: 1, reward: 10, type: 'streak' }
    ]

    // Pick 3 random quests
    const shuffled = [...questTemplates]
    for (let index = shuffled.length - 1; index > 0; index--) {
      const target = Math.floor(Math.random() * (index + 1))
      const temporary = shuffled[index]
      shuffled[index] = shuffled[target]
      shuffled[target] = temporary
    }
    dailyQuests.value = shuffled.slice(0, 3).map(q => ({
      ...q,
      progress: 0,
      completed: false,
      claimed: false
    }))
    lastQuestReset.value = today
    saveToStorage()
  }

  function checkQuests(type, value) {
    dailyQuests.value.forEach(quest => {
      if (quest.completed || quest.type !== type) return
      quest.progress += value
      if (quest.progress >= quest.target) {
        quest.completed = true
      }
    })
  }

  function claimQuestReward(questId) {
    generateDailyQuests()
    const quest = dailyQuests.value.find(q => q.id === questId)
    if (quest && quest.completed && !quest.claimed) {
      quest.claimed = true
      questsClaimed.value++
      addGems(quest.reward)
      addXP(quest.reward * 2)
      checkBadges()
      saveToStorage()
      return quest.reward
    }
    return 0
  }

  function recordLessonComplete(perfect = false) {
    generateDailyQuests()
    updateStreak()
    lessonsCompleted.value++
    if (perfect) perfectLessons.value++
    checkQuests('lessons', 1)
    if (perfect) {
      checkQuests('perfect', 1)
    }
    checkQuests('streak', 1)
    checkBadges()
    saveToStorage()
  }

  function recordReview(count = 1) {
    generateDailyQuests()
    checkQuests('review', count)
    checkBadges()
    saveToStorage()
  }

  // Badges
  function checkBadges() {
    badges.value.forEach(badge => {
      if (badge.earned) return
      switch (badge.id) {
        case 'first_lesson':
          if (lessonsCompleted.value >= 1) badge.earned = true
          break
        case 'streak_3':
          if (streak.value >= 3) badge.earned = true
          break
        case 'streak_7':
          if (streak.value >= 7) badge.earned = true
          break
        case 'streak_30':
          if (streak.value >= 30) badge.earned = true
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
        case 'xp_5000':
          if (totalXP.value >= 5000) badge.earned = true
          break
        case 'lessons_5':
          if (lessonsCompleted.value >= 5) badge.earned = true
          break
        case 'lessons_10':
          if (lessonsCompleted.value >= 10) badge.earned = true
          break
        case 'perfect_lesson':
          if (perfectLessons.value >= 1) badge.earned = true
          break
        case 'quest_master':
          if (questsClaimed.value >= 10) badge.earned = true
          break
      }
    })
  }

  // Settings
  function toggleDarkMode() {
    // Switch from auto to manual
    darkModeAuto.value = false
    darkMode.value = !darkMode.value
    applyDarkMode()
    saveSettings()
  }

  function toggleDarkModeAuto() {
    darkModeAuto.value = !darkModeAuto.value
    if (darkModeAuto.value) {
      applySystemTheme()
    }
    saveSettings()
  }

  function toggleSound() {
    soundEnabled.value = !soundEnabled.value
    saveSettings()
  }

  function toggleTts() {
    ttsEnabled.value = !ttsEnabled.value
    saveSettings()
  }

  function setTtsRate(rate) {
    ttsRate.value = normalizeTtsRate(rate)
    saveSettings()
  }

  function applyDarkMode() {
    if (typeof document === 'undefined') return
    if (darkMode.value) {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }

  // Persistence
  function saveToStorage() {
    const data = {
      streak: streak.value,
      gems: gems.value,
      totalXP: totalXP.value,
      lastActiveDate: lastActiveDate.value,
      streakFreezes: streakFreezes.value,
      lessonsCompleted: lessonsCompleted.value,
      perfectLessons: perfectLessons.value,
      questsClaimed: questsClaimed.value,
      dailyQuests: dailyQuests.value,
      lastQuestReset: lastQuestReset.value,
      badges: badges.value
    }
    writeStorage(STORAGE_KEY, data)
  }

  function saveSettings() {
    writeStorage(SETTINGS_KEY, {
      darkMode: darkMode.value,
      darkModeAuto: darkModeAuto.value,
      soundEnabled: soundEnabled.value,
      ttsEnabled: ttsEnabled.value,
      ttsRate: ttsRate.value
    })
  }

  function loadFromStorage() {
    const data = readStorage(STORAGE_KEY, null)
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      streak.value = Math.max(0, numberOr(data.streak, 0))
      gems.value = Math.max(0, numberOr(data.gems, 50))
      totalXP.value = Math.max(0, numberOr(data.totalXP, 0))
      lastActiveDate.value = typeof data.lastActiveDate === 'string' ? data.lastActiveDate : null
      streakFreezes.value = Math.max(0, numberOr(data.streakFreezes, 1))
      lessonsCompleted.value = Math.max(0, numberOr(data.lessonsCompleted, 0))
      perfectLessons.value = Math.max(0, numberOr(data.perfectLessons, 0))
      questsClaimed.value = Math.max(0, numberOr(data.questsClaimed, 0))
      dailyQuests.value = Array.isArray(data.dailyQuests) ? data.dailyQuests : []
      lastQuestReset.value = typeof data.lastQuestReset === 'string' ? data.lastQuestReset : null
      const savedBadges = Array.isArray(data.badges) ? data.badges : []
      badges.value = badges.value.map(badge => {
        const saved = savedBadges.find(item => item?.id === badge.id)
        return saved ? { ...badge, earned: Boolean(saved.earned) } : badge
      })
    }

    const settings = readStorage(SETTINGS_KEY, null)
    if (settings && typeof settings === 'object' && !Array.isArray(settings)) {
      darkModeAuto.value = settings.darkModeAuto !== false
      darkMode.value = settings.darkMode === true
      soundEnabled.value = settings.soundEnabled !== false
      ttsEnabled.value = settings.ttsEnabled !== false
      ttsRate.value = normalizeTtsRate(settings.ttsRate)
    } else {
      ttsRate.value = 0.85
    }
    if (darkModeAuto.value) {
      applySystemTheme()
    } else {
      applyDarkMode()
    }

    updateStreak()
    generateDailyQuests()
  }

  function reset() {
    streak.value = 0
    gems.value = 50
    totalXP.value = 0
    lastActiveDate.value = null
    streakFreezes.value = 1
    lessonsCompleted.value = 0
    perfectLessons.value = 0
    questsClaimed.value = 0
    dailyQuests.value = []
    lastQuestReset.value = null
    badges.value.forEach(badge => { badge.earned = false })
    darkMode.value = false
    darkModeAuto.value = true
    soundEnabled.value = true
    ttsEnabled.value = true
    ttsRate.value = 0.85
    if (systemDarkQuery) applySystemTheme()
    else applyDarkMode()
    removeStorage(STORAGE_KEY)
    removeStorage(SETTINGS_KEY)
  }

  return {
    // State
    streak,
    gems,
    totalXP,
    streakFreezes,
    lessonsCompleted,
    perfectLessons,
    questsClaimed,
    dailyQuests,
    badges,
    darkMode,
    darkModeAuto,
    soundEnabled,
    ttsEnabled,
    ttsRate,
    // Computed
    level,
    xpForNextLevel,
    xpProgress,
    completedQuestsToday,
    // Actions
    addXP,
    addGems,
    spendGems,
    useStreakFreeze,
    buyStreakFreeze,
    updateStreak,
    generateDailyQuests,
    claimQuestReward,
    recordLessonComplete,
    recordReview,
    checkBadges,
    toggleDarkMode,
    toggleDarkModeAuto,
    toggleSound,
    toggleTts,
    setTtsRate,
    loadFromStorage,
    reset
  }
})
