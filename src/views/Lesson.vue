<template>
  <div class="lesson-view">
    <div v-if="lesson" class="lesson-container">
      <header class="lesson-header">
        <button class="back-btn" @click="goBack">✕</button>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${progressPercent}%` }"></div>
        </div>
        <div class="hearts">❤️ {{ hearts }}</div>
      </header>

      <main class="lesson-main">
        <div v-if="currentExercise" class="exercise-container">
          <h2 class="exercise-title">{{ currentExercise.prompt }}</h2>

          <QuizComponent
            :exercise="currentExercise"
            @answer="handleAnswer"
          />
        </div>

        <div v-else class="completion-screen">
          <div class="completion-icon">🎉</div>
          <h2>Leçon terminée !</h2>
          <p>Vous avez gagné {{ xpEarned }} XP</p>
          <button class="btn-primary" @click="goBack">Continuer</button>
        </div>
      </main>
    </div>
    <div v-else class="loading">Chargement de la leçon...</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGamificationStore } from '../stores/gamification'
import { useProgressStore } from '../stores/progress'
import { lessons } from '../data/lessons'
import QuizComponent from '../components/QuizComponent.vue'
import { hapticSuccess, hapticError } from '../utils/haptics'
import { playComplete } from '../utils/sounds'

const route = useRoute()
const router = useRouter()
const gamification = useGamificationStore()
const progress = useProgressStore()

const lesson = ref(null)
const currentExerciseIndex = ref(0)
const hearts = ref(5)
const xpEarned = ref(0)
const answeredCorrectly = ref(0)

const currentExercise = computed(() => {
  if (!lesson.value) return null
  return lesson.value.exercises[currentExerciseIndex.value] || null
})

const progressPercent = computed(() => {
  if (!lesson.value) return 0
  return (currentExerciseIndex.value / lesson.value.exercises.length) * 100
})

onMounted(() => {
  const lessonId = route.params.id
  lesson.value = lessons.find(l => l.id === lessonId)
  if (!lesson.value) {
    router.push({ name: 'home' })
  }
})

function handleAnswer(isCorrect) {
  const exercise = currentExercise.value
  if (isCorrect) {
    answeredCorrectly.value++
    xpEarned.value += 10
    // Remove from review if previously marked
    removeFromReview(exercise)
  } else {
    hearts.value--
    // Add to review
    addToReview(exercise)
    if (hearts.value <= 0) {
      goBack()
      return
    }
  }

  currentExerciseIndex.value++

  if (currentExerciseIndex.value >= lesson.value.exercises.length) {
    // Lesson complete
    const perfect = answeredCorrectly.value === lesson.value.exercises.length
    gamification.addXP(xpEarned.value)
    gamification.recordLessonComplete(perfect)
    progress.completeLesson(lesson.value.id, answeredCorrectly.value, lesson.value.exercises.length)
    hapticSuccess()
    playComplete()
  }
}

function addToReview(exercise) {
  const stored = localStorage.getItem('bulgaro_review')
  let reviewWords = stored ? JSON.parse(stored) : []
  const wordKey = exercise.prompt
  const existing = reviewWords.find(w => w.key === wordKey)
  if (existing) {
    existing.errors++
    existing.lastSeen = new Date().toISOString()
  } else {
    reviewWords.push({
      key: wordKey,
      bulgarian: exercise.answer || exercise.options?.[exercise.correct] || '',
      transliteration: '',
      french: exercise.prompt,
      errors: 1,
      lastSeen: new Date().toISOString()
    })
  }
  localStorage.setItem('bulgaro_review', JSON.stringify(reviewWords))
}

function removeFromReview(exercise) {
  const stored = localStorage.getItem('bulgaro_review')
  if (!stored) return
  let reviewWords = JSON.parse(stored)
  const wordKey = exercise.prompt
  reviewWords = reviewWords.filter(w => w.key !== wordKey)
  localStorage.setItem('bulgaro_review', JSON.stringify(reviewWords))
}

function goBack() {
  router.push({ name: 'home' })
}
</script>

<style scoped>
.lesson-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}

.lesson-container {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.lesson-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 2px solid var(--color-border);
}

.back-btn {
  font-size: 1.5rem;
  color: var(--color-text-light);
  padding: 0.25rem;
}

.progress-bar {
  flex: 1;
  height: 16px;
  background: var(--color-border);
  border-radius: 8px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 8px;
  transition: width 0.3s ease;
}

.hearts {
  font-weight: bold;
  color: var(--color-danger);
  white-space: nowrap;
}

.lesson-main {
  flex: 1;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.exercise-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.exercise-title {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  text-align: center;
}

.completion-screen {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  text-align: center;
}

.completion-icon {
  font-size: 4rem;
}

.completion-screen h2 {
  color: var(--color-primary);
  font-size: 2rem;
}

.btn-primary {
  background: var(--color-primary);
  color: white;
  padding: 1rem 2rem;
  border-radius: var(--radius-md);
  font-size: 1.1rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 0 var(--color-primary-dark);
  transition: all 0.1s;
  margin-top: 2rem;
}

.btn-primary:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-primary-dark);
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  color: var(--color-text-light);
}
</style>
