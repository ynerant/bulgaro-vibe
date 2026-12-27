import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'bulgaro_gamification'
const SETTINGS_KEY = 'bulgaro_settings'

export const useGamificationStore = defineStore('gamification', () => {
  // Core stats
  const streak = ref(0)
  const gems = ref(50) // Start with some gems
  const totalXP = ref(0)
  const lastActiveDate = ref(null)
  const streakFreezes = ref(1) // Start with 1 freeze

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
    const shuffled = [...questTemplates].sort(() => Math.random() - 0.5)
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
    const quest = dailyQuests.value.find(q => q.id === questId)
    if (quest && quest.completed && !quest.claimed) {
      quest.claimed = true
      addGems(quest.reward)
      addXP(quest.reward * 2)
      checkBadges()
      return quest.reward
    }
    return 0
  }

  function recordLessonComplete(perfect = false) {
    checkQuests('lessons', 1)
    if (perfect) {
      checkQuests('perfect', 1)
    }
    checkBadges()
    saveToStorage()
  }

  // Badges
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
        case 'lessons_10':
        case 'perfect_lesson':
        case 'quest_master':
          // These are checked elsewhere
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

  function applyDarkMode() {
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
      dailyQuests: dailyQuests.value,
      lastQuestReset: lastQuestReset.value,
      badges: badges.value
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      darkMode: darkMode.value,
      darkModeAuto: darkModeAuto.value,
      soundEnabled: soundEnabled.value,
      ttsEnabled: ttsEnabled.value
    }))
  }

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const data = JSON.parse(stored)
      streak.value = data.streak || 0
      gems.value = data.gems ?? 50
      totalXP.value = data.totalXP || 0
      lastActiveDate.value = data.lastActiveDate || null
      streakFreezes.value = data.streakFreezes ?? 1
      dailyQuests.value = data.dailyQuests || []
      lastQuestReset.value = data.lastQuestReset || null
      badges.value = data.badges || badges.value
    }

    // Load settings
    const settings = localStorage.getItem(SETTINGS_KEY)
    if (settings) {
      const s = JSON.parse(settings)
      darkModeAuto.value = s.darkModeAuto !== false // default true
      darkMode.value = s.darkMode || false
      soundEnabled.value = s.soundEnabled !== false
      ttsEnabled.value = s.ttsEnabled !== false
    }
    // Apply system theme if auto mode is on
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
    dailyQuests.value = []
    lastQuestReset.value = null
    badges.value.forEach(b => b.earned = false)
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(SETTINGS_KEY)
  }

  return {
    // State
    streak,
    gems,
    totalXP,
    streakFreezes,
    dailyQuests,
    badges,
    darkMode,
    darkModeAuto,
    soundEnabled,
    ttsEnabled,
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
    checkBadges,
    toggleDarkMode,
    toggleDarkModeAuto,
    toggleSound,
    toggleTts,
    loadFromStorage,
    reset
  }
})
