<template>
  <div class="review">
    <header class="review-header">
      <h1>🔄 Révision</h1>
      <p class="subtitle">Mots à retravailler</p>
    </header>

    <main class="review-main">
      <div v-if="reviewWords.length === 0" class="empty-state">
        <span class="empty-icon">✅</span>
        <h2>Aucun mot à réviser</h2>
        <p>Faites des leçons pour identifier les mots à retravailler.</p>
        <RouterLink to="/" class="btn-primary">Retour à l'accueil</RouterLink>
      </div>

      <div v-else class="review-content">
        <div class="review-stats">
          <div class="stat">
            <span class="stat-number">{{ reviewWords.length }}</span>
            <span class="stat-label">mots à revoir</span>
          </div>
        </div>

        <button class="btn-start-review" @click="startReview" :disabled="reviewWords.length === 0">
          Commencer la révision
        </button>

        <div class="word-list">
          <div
            v-for="(word, index) in reviewWords"
            :key="index"
            class="review-word-card"
          >
            <div class="word-bulgarian">
              <span class="cyrillic">{{ word.bulgarian }}</span>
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

    <nav class="bottom-nav">
      <RouterLink to="/" class="nav-item">
        <span class="nav-icon">🏠</span>
        <span>Accueil</span>
      </RouterLink>
      <RouterLink to="/vocabulary" class="nav-item">
        <span class="nav-icon">📖</span>
        <span>Dico</span>
      </RouterLink>
      <RouterLink to="/review" class="nav-item active">
        <span class="nav-icon">🔄</span>
        <span>Révision</span>
      </RouterLink>
      <RouterLink to="/profile" class="nav-item">
        <span class="nav-icon">👤</span>
        <span>Profil</span>
      </RouterLink>
    </nav>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const reviewWords = ref([])

onMounted(() => {
  loadReviewWords()
})

function loadReviewWords() {
  const stored = localStorage.getItem('bulgaro_review')
  if (stored) {
    reviewWords.value = JSON.parse(stored)
  }
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

function startReview() {
  // For now, just show an alert. Full review mode would be a separate view.
  alert(`Révision de ${reviewWords.value.length} mots ! (Fonctionnalité à venir)`)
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
  padding-bottom: 5rem;
}

.empty-state {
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
}

.review-stats {
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  text-align: center;
  margin-bottom: 1rem;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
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
}

.btn-start-review:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-primary-dark);
}

.btn-start-review:disabled {
  opacity: 0.5;
  cursor: not-allowed;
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

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: var(--color-card);
  border-top: 2px solid var(--color-border);
  padding: 0.5rem;
  z-index: 10;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem;
  color: var(--color-text-light);
  border-radius: var(--radius-sm);
}

.nav-item.active {
  color: var(--color-secondary);
}

.nav-icon {
  font-size: 1.5rem;
}

.nav-item span:last-child {
  font-size: 0.7rem;
}
</style>
