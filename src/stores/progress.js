import { defineStore } from 'pinia'
import { ref } from 'vue'
import { lessons } from '../data/lessons.js'
import { readStorage, writeStorage, removeStorage } from '../utils/storage.js'

const STORAGE_KEY = 'bulgaro_progress'

export const useProgressStore = defineStore('progress', () => {
  const completedLessons = ref({})

  function getLessonProgress(lessonId) {
    return completedLessons.value[lessonId] || null
  }

  function completeLesson(lessonId, correct, total) {
    const previous = completedLessons.value[lessonId]
    const score = total > 0 ? Math.round((correct / total) * 100) : 0
    const now = new Date().toISOString()
    completedLessons.value[lessonId] = {
      completed: true,
      score: previous?.completed ? Math.max(previous.score || 0, score) : score,
      lastScore: score,
      completedAt: previous?.completedAt || now,
      lastCompletedAt: now,
      attempts: (previous?.attempts || 0) + 1
    }
    saveToStorage()
  }

  function isLessonCompleted(lessonId) {
    return completedLessons.value[lessonId]?.completed || false
  }

  function isLessonUnlocked(lessonId) {
    const index = lessons.findIndex(lesson => lesson.id === lessonId)
    if (index === 0) return true
    if (index < 0) return false
    return isLessonCompleted(lessons[index - 1].id)
  }

  function saveToStorage() {
    writeStorage(STORAGE_KEY, completedLessons.value)
  }

  function loadFromStorage() {
    const stored = readStorage(STORAGE_KEY, {})
    completedLessons.value = stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {}
  }

  function reset() {
    completedLessons.value = {}
    removeStorage(STORAGE_KEY)
  }

  return {
    completedLessons,
    getLessonProgress,
    completeLesson,
    isLessonCompleted,
    isLessonUnlocked,
    loadFromStorage,
    reset
  }
})
