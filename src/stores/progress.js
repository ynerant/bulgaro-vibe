import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'bulgaro_progress'

export const useProgressStore = defineStore('progress', () => {
  const completedLessons = ref({})

  function getLessonProgress(lessonId) {
    return completedLessons.value[lessonId] || null
  }

  function completeLesson(lessonId, correct, total) {
    const score = Math.round((correct / total) * 100)
    completedLessons.value[lessonId] = {
      completed: true,
      score,
      completedAt: new Date().toISOString()
    }
    saveToStorage()
  }

  function isLessonCompleted(lessonId) {
    return completedLessons.value[lessonId]?.completed || false
  }

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedLessons.value))
  }

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      completedLessons.value = JSON.parse(stored)
    }
  }

  function reset() {
    completedLessons.value = {}
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    completedLessons,
    getLessonProgress,
    completeLesson,
    isLessonCompleted,
    loadFromStorage,
    reset
  }
})
