<template>
  <div class="review">
    <header class="review-header">
      <h1>🔄 Révision</h1>
      <p class="subtitle">Mots à retravailler</p>
    </header>

    <main class="review-main">
      <!-- Review session active -->
      <div v-if="reviewSession" class="review-session">
        <div class="session-header">
          <button class="back-btn" aria-label="Fermer la révision" @click="endReview">✕</button>
          <div class="session-progress">
            {{ reviewedCount + 1 }} / {{ sessionTotal }}
          </div>
        </div>

        <div class="review-card">
          <div
            class="review-word-bulgarian"
            lang="bg"
            role="button"
            tabindex="0"
            @click="speakCurrent"
            @keydown.enter.prevent="speakCurrent"
            @keydown.space.prevent="speakCurrent"
          >
            {{ currentWord.bulgarian }}
          </div>
          <div class="review-word-translit">{{ currentWord.transliteration }}</div>
          <div class="review-word-french">{{ currentWord.french }}</div>
          <div class="review-hint">Clique sur le mot pour l'écouter</div>
        </div>

        <div class="review-actions">
          <button class="btn-again" @click="markAgain">🔁 Encore</button>
          <button class="btn-good" @click="markGood">✓ Bien su</button>
        </div>
      </div>

      <!-- Review complete -->
      <div v-else-if="reviewComplete" class="review-complete">
        <div class="empty-icon">🎉</div>
        <h2>Révision terminée !</h2>
        <p>{{ reviewedCount }} mot(s) révisé(s)</p>
        <button class="btn-primary" @click="goHome">Retour à l'accueil</button>
      </div>

      <!-- No words to review -->
      <div v-else-if="reviewWords.length === 0" class="empty-state">
        <span class="empty-icon">✅</span>
        <h2>Aucun mot à réviser</h2>
        <p>Faites des leçons et rate des exercices pour alimenter la révision.</p>
        <RouterLink to="/" class="btn-primary">Retour à l'accueil</RouterLink>
      </div>

      <!-- Review overview -->
      <div v-else class="review-overview">
        <div class="review-stats">
          <div class="stat">
            <span class="stat-number">{{ reviewWords.length }}</span>
            <span class="stat-label">mots à revoir</span>
          </div>
          <div class="stat">
            <span class="stat-number">{{ totalErrors }}</span>
            <span class="stat-label">erreurs cumulées</span>
          </div>
        </div>

        <button class="btn-start-review" @click="startReview">
          Commencer la révision
        </button>

        <div class="word-list">
          <div
            v-for="(word, index) in reviewWords"
            :key="index"
            class="review-word-card"
          >
            <div class="word-bulgarian">
              <span
                class="cyrillic clickable"
                lang="bg"
                role="button"
                tabindex="0"
                @click="speakWord(word)"
                @keydown.enter.prevent="speakWord(word)"
                @keydown.space.prevent="speakWord(word)"
              >{{ word.bulgarian }}</span>
              <span class="translit">({{ word.transliteration }})</span>
            </div>
            <div class="word-french">{{ word.french }}</div>
            <div class="word-meta">
              <span class="error-count">❌ {{ word.errors }} erreur(s)</span>
              <span class="last-seen">{{ formatDate(word.lastSeen) }}</span>
            </div>
          </div>
        </div>
      </div>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { speakBulgarian, isTtsAvailable } from '../utils/tts'
import { hapticTap, hapticSuccess } from '../utils/haptics'
import { useGamificationStore } from '../stores/gamification'
import { readStorage, writeStorage } from '../utils/storage'
import { normalizeReviewText } from '../utils/review'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const gamification = useGamificationStore()
const reviewWords = ref([])
const reviewSession = ref(false)
const reviewComplete = ref(false)
const reviewIndex = ref(0)
const reviewedCount = ref(0)
const sessionTotal = ref(0)
const currentSessionWords = ref([])

const currentWord = computed(() => currentSessionWords.value[reviewIndex.value])
const totalErrors = computed(() =>
  reviewWords.value.reduce((sum, w) => sum + (w.errors || 0), 0)
)

onMounted(() => {
  loadReviewWords()
})

function readStoredWords() {
  const parsed = readStorage('bulgaro_review', [])
  return Array.isArray(parsed) ? parsed : []
}

function loadReviewWords() {
  reviewWords.value = readStoredWords()
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

function speakWord(word) {
  if (isTtsAvailable()) {
    speakBulgarian(word.bulgarian)
  }
}

function speakCurrent() {
  if (currentWord.value) {
    speakWord(currentWord.value)
  }
}

function shuffled(words) {
  const result = [...words]
  for (let index = result.length - 1; index > 0; index--) {
    const target = Math.floor(Math.random() * (index + 1))
    const temporary = result[index]
    result[index] = result[target]
    result[target] = temporary
  }
  return result
}

function startReview() {
  if (reviewWords.value.length === 0) return
  hapticTap()
  // Shuffle words for review
  currentSessionWords.value = shuffled(reviewWords.value)
  sessionTotal.value = currentSessionWords.value.length
  reviewIndex.value = 0
  reviewedCount.value = 0
  reviewSession.value = true
  reviewComplete.value = false
  // Auto-speak first word
  setTimeout(() => speakCurrent(), 300)
}

function markGood() {
  const word = currentSessionWords.value[reviewIndex.value]
  if (!word) return
  hapticSuccess()
  reviewedCount.value++
  gamification.recordReview()
  const words = readStoredWords().filter(item =>
    item.key !== word.key && normalizeReviewText(item.bulgarian) !== normalizeReviewText(word.bulgarian)
  )
  writeStorage('bulgaro_review', words)
  currentSessionWords.value.splice(reviewIndex.value, 1)
  nextWord()
}

function markAgain() {
  const word = currentSessionWords.value[reviewIndex.value]
  if (!word) return
  hapticTap()
  word.errors = (word.errors || 0) + 1
  word.lastSeen = new Date().toISOString()
  const nextIndex = reviewIndex.value
  currentSessionWords.value.splice(nextIndex, 1)
  const remaining = currentSessionWords.value.length
  currentSessionWords.value.push(word)
  reviewIndex.value = remaining > 0 && nextIndex < remaining ? nextIndex : 0
  saveReviewWords()
  setTimeout(() => speakCurrent(), 300)
}

function nextWord() {
  if (currentSessionWords.value.length === 0) {
    reviewSession.value = false
    reviewComplete.value = true
    loadReviewWords()
    return
  }
  if (reviewIndex.value >= currentSessionWords.value.length) reviewIndex.value = 0
  setTimeout(() => speakCurrent(), 300)
}

function saveReviewWords() {
  const words = readStoredWords()
  currentSessionWords.value.forEach(sessionWord => {
    const existing = words.find(word =>
      word.key === sessionWord.key || normalizeReviewText(word.bulgarian) === normalizeReviewText(sessionWord.bulgarian)
    )
    if (existing) {
      existing.key = sessionWord.key
      existing.bulgarian = sessionWord.bulgarian
      existing.french = sessionWord.french
      existing.transliteration = sessionWord.transliteration || existing.transliteration || ''
      existing.errors = sessionWord.errors
      existing.lastSeen = sessionWord.lastSeen
    }
  })
  writeStorage('bulgaro_review', words)
}

function endReview() {
  reviewSession.value = false
  loadReviewWords()
}

function goHome() {
  router.push({ name: 'home' })
}
</script>

<style scoped>
.review {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.review-header {
  background: var(--color-card);
  padding: 1rem;
  border-bottom: 2px solid var(--color-border);
}

.review-header h1 {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.subtitle {
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.review-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

/* Review session */
.review-session {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
}

.session-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.back-btn {
  font-size: 1.5rem;
  color: var(--color-text-light);
  cursor: pointer;
  padding: 0.25rem;
}

.session-progress {
  font-weight: bold;
  color: var(--color-text);
}

.review-card {
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.review-word-bulgarian {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--color-text);
  cursor: pointer;
  transition: color 0.2s;
}

.review-word-bulgarian:hover {
  color: var(--color-secondary);
}

.review-word-translit {
  font-size: 1.1rem;
  color: var(--color-text-light);
  font-style: italic;
}

.review-word-french {
  font-size: 1.25rem;
  color: var(--color-secondary);
  margin-top: 0.5rem;
}

.review-hint {
  font-size: 0.85rem;
  color: var(--color-text-light);
  margin-top: 1rem;
}

.review-actions {
  display: flex;
  gap: 1rem;
}

.btn-again,
.btn-good {
  flex: 1;
  padding: 1rem;
  border-radius: var(--radius-md);
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.1s;
}

.btn-again {
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  color: var(--color-text);
}

.btn-again:active {
  transform: translateY(2px);
}

.btn-good {
  background: var(--color-primary);
  color: white;
  box-shadow: 0 4px 0 var(--color-primary-dark);
}

.btn-good:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-primary-dark);
}

/* Review complete */
.review-complete {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 1rem;
  gap: 1rem;
}

.empty-icon {
  font-size: 4rem;
}

.review-complete h2 {
  color: var(--color-primary);
  font-size: 1.75rem;
}

.review-complete p {
  color: var(--color-text-light);
}

/* Empty state */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 1rem;
  gap: 1rem;
}

.empty-state h2 {
  color: var(--color-text);
}

.empty-state p {
  color: var(--color-text-light);
}

.btn-primary {
  display: inline-block;
  background: var(--color-primary);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  font-weight: bold;
  margin-top: 1rem;
  text-decoration: none;
  cursor: pointer;
  border: none;
}

/* Review overview */
.review-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

.stat {
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-danger);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.btn-start-review {
  width: 100%;
  background: var(--color-primary);
  color: white;
  padding: 1rem;
  border-radius: var(--radius-md);
  font-size: 1.1rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 0 var(--color-primary-dark);
  margin-bottom: 1.5rem;
  cursor: pointer;
  border: none;
}

.btn-start-review:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-primary-dark);
}

.word-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.review-word-card {
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
}

.word-bulgarian {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.cyrillic {
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--color-text);
}

.cyrillic.clickable {
  cursor: pointer;
  transition: color 0.2s;
}

.cyrillic.clickable:hover {
  color: var(--color-secondary);
}

.translit {
  font-size: 0.875rem;
  color: var(--color-text-light);
  font-style: italic;
}

.word-french {
  font-size: 1rem;
  color: var(--color-secondary);
  margin-bottom: 0.5rem;
}

.word-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--color-text-light);
}

.error-count {
  color: var(--color-danger);
}




</style>
