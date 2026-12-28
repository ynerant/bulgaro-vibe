import test from 'node:test'
import assert from 'node:assert/strict'
import { useGamificationStore } from '../src/stores/gamification.js'
import { setupStore } from './test-utils.js'

test('XP, levels and virtual gems are updated correctly', () => {
  setupStore()
  const gamification = useGamificationStore()

  gamification.addXP(250)
  assert.equal(gamification.totalXP, 250)
  assert.equal(gamification.level, 3)
  assert.equal(gamification.xpProgress, 50)

  assert.equal(gamification.spendGems(30), true)
  assert.equal(gamification.gems, 20)
  assert.equal(gamification.spendGems(21), false)
  assert.equal(gamification.gems, 20)

  gamification.addGems(80)
  assert.equal(gamification.gems, 100)
})

test('daily quests can be completed and claimed only once', () => {
  setupStore()
  const gamification = useGamificationStore()
  gamification.generateDailyQuests()
  assert.equal(gamification.dailyQuests.length, 3)

  const quest = gamification.dailyQuests[0]
  quest.progress = quest.target
  quest.completed = true
  const gemsBefore = gamification.gems
  const xpBefore = gamification.totalXP

  assert.equal(gamification.claimQuestReward(quest.id), quest.reward)
  assert.equal(gamification.gems, gemsBefore + quest.reward)
  assert.equal(gamification.totalXP, xpBefore + quest.reward * 2)
  assert.equal(gamification.claimQuestReward(quest.id), 0)
})

test('streak freezes, audio settings and reset work', () => {
  const storage = setupStore()
  const gamification = useGamificationStore()

  assert.equal(gamification.buyStreakFreeze(), true)
  assert.equal(gamification.streakFreezes, 2)
  assert.equal(gamification.gems, 30)
  assert.equal(JSON.parse(storage.getItem('bulgaro_gamification')).streakFreezes, 2)
  assert.equal(gamification.useStreakFreeze(), true)
  assert.equal(gamification.streakFreezes, 1)

  gamification.toggleSound()
  gamification.toggleTts()
  assert.equal(gamification.soundEnabled, false)
  assert.equal(gamification.ttsEnabled, false)

  gamification.reset()
  assert.equal(gamification.gems, 50)
  assert.equal(gamification.totalXP, 0)
  assert.equal(gamification.streakFreezes, 1)
  assert.equal(storage.getItem('bulgaro_gamification'), null)
  assert.equal(storage.getItem('bulgaro_settings'), null)
})

test('speech rate is persisted and restored safely', () => {
  const storage = setupStore()
  const gamification = useGamificationStore()

  gamification.setTtsRate(0.65)
  assert.equal(gamification.ttsRate, 0.65)
  assert.equal(JSON.parse(storage.getItem('bulgaro_settings')).ttsRate, 0.65)

  gamification.setTtsRate('invalid')
  assert.equal(gamification.ttsRate, 0.85)
})

test('lesson and review activity updates quests and badges', () => {
  setupStore()
  const gamification = useGamificationStore()
  gamification.generateDailyQuests()
  gamification.dailyQuests = [{
    id: 'review_words',
    name: 'Réviser 5 mots',
    icon: '🔄',
    target: 2,
    reward: 15,
    type: 'review',
    progress: 0,
    completed: false,
    claimed: false
  }]

  gamification.recordReview()
  assert.equal(gamification.dailyQuests[0].progress, 1)
  gamification.recordReview()
  assert.equal(gamification.dailyQuests[0].completed, true)

  gamification.recordLessonComplete(true)
  assert.equal(gamification.lessonsCompleted, 1)
  assert.equal(gamification.perfectLessons, 1)
  assert.equal(gamification.badges.find(badge => badge.id === 'first_lesson').earned, true)
  assert.equal(gamification.badges.find(badge => badge.id === 'perfect_lesson').earned, true)
})
