<template>
  <div class="lesson-view">
    <div v-if="lesson" class="lesson-container">
      <header class="lesson-header">
        <button class="back-btn" @click="goBack">✕</button>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${progressPercent}%` }"></div>
        </div>
        <div class="hearts">
          <span v-for="n in maxHearts" :key="n" :class="{ lost: n > hearts }">❤️</span>
        </div>
      </header>

      <main class="lesson-main">
        <!-- Error state -->
        <div v-if="loadError" class="load-error">
          <p>❌ Erreur</p>
          <p class="error-detail">{{ loadError }}</p>
          <button class="btn-primary" @click="goBack">Retour</button>
        </div>

        <!-- Exercise -->
        <div v-else-if="currentExercise" class="exercise-container">
          <div v-if="isRetry" class="retry-banner">🔄 Révision</div>
          <h2 class="exercise-title">{{ currentExercise.prompt }}</h2>
          <QuizComponent :exercise="currentExercise" @answer="handleAnswer" />
        </div>

        <!-- Lesson complete -->
        <div v-else-if="lessonComplete" class="completion-screen">
          <div class="completion-icon">🎉</div>
          <h2>Leçon terminée !</h2>
          <p>Vous avez gagné {{ xpEarned }} XP</p>
          <div class="completion-stats">
            <span>✅ {{ answeredCorrectly }}/{{ totalExercises }} corrects</span>
          </div>
          <button class="btn-primary" @click="goBack">Continuer</button>
        </div>

        <!-- Out of lives -->
        <div v-else-if="outOfLives" class="out-of-lives-screen">
          <div class="completion-icon">💔</div>
          <h2>Plus de vies !</h2>
          <p>Les vies se rechargent toutes les 30 minutes.</p>
          <button class="btn-primary" @click="refillLives">Recharger gratuitement</button>
          <button class="btn-secondary" @click="goBack">Quitter</button>
        </div>

        <!-- Loading / no exercise -->
        <div v-else class="loading-exercises">
          <p>Chargement... ({{ exerciseQueue.length }} exercices, index {{ currentIndex }})</p>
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
const exerciseQueue = ref([])
const retryQueue = ref([])
const currentIndex = ref(0)
const isRetry = ref(false)
const hearts = ref(5)
const maxHearts = 5
const xpEarned = ref(0)
const answeredCorrectly = ref(0)
const totalExercises = ref(0)
const lessonComplete = ref(false)
const outOfLives = ref(false)
const loadError = ref(null)
const hadMistakes = ref(false)

const currentExercise = computed(() => {
  try {
    if (isRetry.value) {
      return retryQueue.value[0] || null
    }
    return exerciseQueue.value[currentIndex.value] || null
  } catch (e) {
    loadError.value = 'Erreur currentExercise: ' + e.message
    return null
  }
})

const progressPercent = computed(() => {
  if (!lesson.value) return 0
  const total = exerciseQueue.value.length + retryQueue.value.length
  const done = currentIndex.value
  if (total === 0) return 100
  return Math.min((done / total) * 100, 100)
})

onMounted(() => {
  try {
    const lessonId = route.params.id
    lesson.value = lessons.find(l => l.id === lessonId)
    if (!lesson.value) {
      loadError.value = `Leçon "${lessonId}" introuvable`
      return
    }
    if (!lesson.value.exercises || !Array.isArray(lesson.value.exercises)) {
      loadError.value = `La leçon "${lessonId}" n'a pas d'exercices valides`
      return
    }
    exerciseQueue.value = [...lesson.value.exercises]
    totalExercises.value = lesson.value.exercises.length
    loadLives()
  } catch (e) {
    loadError.value = 'Erreur de chargement: ' + e.message
    console.error(e)
  }
})

function loadLives() {
  try {
    const stored = localStorage.getItem('bulgaro_lives')
    if (stored) {
      const data = JSON.parse(stored)
      hearts.value = data.hearts ?? 5
      checkLivesRecharge(data)
    } else {
      hearts.value = 5
      saveLives()
    }
  } catch (e) {
    hearts.value = 5
  }
}

function checkLivesRecharge(data) {
  const now = Date.now()
  const lastRecharge = data.lastRecharge || now
  const elapsed = now - lastRecharge
  const rechargeInterval = 30 * 60 * 1000 // 30 minutes
  const recharges = Math.floor(elapsed / rechargeInterval)
  if (recharges > 0 && hearts.value < maxHearts) {
    hearts.value = Math.min(maxHearts, hearts.value + recharges)
    // Update lastRecharge to the last recharge time
    data.lastRecharge = lastRecharge + (recharges * rechargeInterval)
    localStorage.setItem('bulgaro_lives', JSON.stringify({
      hearts: hearts.value,
      lastRecharge: data.lastRecharge
    }))
  }
}

function saveLives() {
  const stored = localStorage.getItem('bulgaro_lives')
  const data = stored ? JSON.parse(stored) : {}
  localStorage.setItem('bulgaro_lives', JSON.stringify({
    hearts: hearts.value,
    // Only update lastRecharge when a recharge actually happened,
    // not on every save (otherwise the 30min timer never elapses)
    lastRecharge: data.lastRecharge || Date.now()
  }))
}

function refillLives() {
  hearts.value = maxHearts
  localStorage.setItem('bulgaro_lives', JSON.stringify({
    hearts: maxHearts,
    lastRecharge: Date.now()
  }))
  outOfLives.value = false
  currentIndex.value = 0
  isRetry.value = false
  retryQueue.value = []
  answeredCorrectly.value = 0
  xpEarned.value = 0
  hadMistakes.value = false
}

function handleAnswer(isCorrect) {
  const exercise = currentExercise.value
  if (!exercise) return
  
  if (isCorrect) {
    answeredCorrectly.value++
    xpEarned.value += 10
    if (isRetry.value) {
      retryQueue.value.shift()
    } else {
      currentIndex.value++
    }
    removeFromReview(exercise)
  } else {
    hadMistakes.value = true
    hearts.value--
    saveLives()
    if (isRetry.value) {
      // Move to end of retry queue (create copy to trigger reactivity)
      const moved = retryQueue.value.shift()
      retryQueue.value.push({ ...moved })
    } else {
      // Add to retry queue (create copy so QuizComponent watch triggers)
      retryQueue.value.push({ ...exercise })
      currentIndex.value++
    }
    addToReview(exercise)
    if (hearts.value <= 0) {
      outOfLives.value = true
      return
    }
  }
  
  if (!isRetry.value && currentIndex.value >= exerciseQueue.value.length) {
    if (retryQueue.value.length > 0) {
      isRetry.value = true
    } else {
      completeLesson()
    }
  } else if (isRetry.value && retryQueue.value.length === 0) {
    completeLesson()
  }
}

function completeLesson() {
  lessonComplete.value = true
  // Perfect = no mistakes at all during the lesson
  const perfect = !hadMistakes.value
  gamification.addXP(xpEarned.value)
  gamification.recordLessonComplete(perfect)
  progress.completeLesson(lesson.value.id, answeredCorrectly.value, totalExercises.value)
  hapticSuccess()
  playComplete()
}

function addToReview(exercise) {
  try {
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
        transliteration: exercise.transliteration || '',
        french: exercise.prompt,
        errors: 1,
        lastSeen: new Date().toISOString()
      })
    }
    localStorage.setItem('bulgaro_review', JSON.stringify(reviewWords))
  } catch (e) {
    console.error('Review error:', e)
  }
}

function removeFromReview(exercise) {
  try {
    const stored = localStorage.getItem('bulgaro_review')
    if (!stored) return
    let reviewWords = JSON.parse(stored)
    const wordKey = exercise.prompt
    reviewWords = reviewWords.filter(w => w.key !== wordKey)
    localStorage.setItem('bulgaro_review', JSON.stringify(reviewWords))
  } catch (e) {
    console.error('Review remove error:', e)
  }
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
  cursor: pointer;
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
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
  border-radius: 8px;
  transition: width 0.3s ease;
}

.hearts {
  display: flex;
  gap: 2px;
  font-size: 1.1rem;
}

.hearts .lost {
  opacity: 0.3;
  filter: grayscale(1);
}

.lesson-main {
  flex: 1;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.load-error {
  background: #fff0f0;
  border: 2px solid var(--color-danger);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  text-align: center;
}

:root[data-theme='dark'] .load-error {
  background: #3a1a1a;
}

.load-error p {
  color: var(--color-danger);
  margin-bottom: 0.5rem;
}

.error-detail {
  font-family: monospace;
  font-size: 0.85rem;
  color: var(--color-text);
}

.exercise-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.retry-banner {
  text-align: center;
  font-size: 0.9rem;
  color: var(--color-secondary);
  background: var(--color-bg-alt);
  padding: 0.5rem;
  border-radius: var(--radius-sm);
  margin-bottom: 1rem;
  font-weight: 500;
}

.exercise-title {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  text-align: center;
}

.completion-screen,
.out-of-lives-screen {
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

.completion-screen h2,
.out-of-lives-screen h2 {
  color: var(--color-primary);
  font-size: 2rem;
}

.out-of-lives-screen h2 {
  color: var(--color-danger);
}

.completion-stats {
  font-size: 1.1rem;
  color: var(--color-text-light);
}

.loading-exercises {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-light);
  font-size: 0.9rem;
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
  margin-top: 1rem;
  cursor: pointer;
  border: none;
}

.btn-primary:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-primary-dark);
}

.btn-secondary {
  background: transparent;
  color: var(--color-text-light);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  font-size: 1rem;
  cursor: pointer;
  border: none;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  color: var(--color-text-light);
}
</style>
