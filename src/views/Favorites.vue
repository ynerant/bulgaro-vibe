<template>
  <div class="favorites">
    <header class="favorites-header">
      <RouterLink to="/vocabulary" class="back-link" aria-label="Retour au dictionnaire">←</RouterLink>
      <div>
        <h1>☆ Mes favoris</h1>
        <p class="subtitle">Votre carnet de mots bulgares</p>
      </div>
    </header>

    <main class="favorites-main">
      <div v-if="favorites.items.length > 0" class="favorites-toolbar">
        <span>{{ favorites.items.length }} mot(s) enregistré(s)</span>
        <button class="btn-primary" type="button" @click="reviewFavorites">Réviser ces mots</button>
      </div>

      <div v-if="favorites.items.length === 0" class="empty-state">
        <span class="empty-icon" aria-hidden="true">☆</span>
        <h2>Votre carnet est vide</h2>
        <p>Ajoutez des mots depuis le dictionnaire ou une traduction pour les retrouver ici.</p>
        <RouterLink to="/vocabulary" class="btn-primary">Explorer le dictionnaire</RouterLink>
      </div>

      <div v-else class="favorite-list">
        <article v-for="word in favorites.items" :key="word.key" class="favorite-card">
          <div class="favorite-word">
            <span
              class="cyrillic clickable"
              lang="bg"
              role="button"
              tabindex="0"
              @click="speak(word)"
              @keydown.enter.prevent="speak(word)"
              @keydown.space.prevent="speak(word)"
            >{{ word.bulgarian }}</span>
            <span v-if="word.transliteration" class="translit">({{ word.transliteration }})</span>
          </div>
          <p class="favorite-french">{{ word.french }}</p>
          <div class="favorite-actions">
            <button class="speak-btn" type="button" aria-label="Écouter le mot" @click="speak(word)">🔊</button>
            <button
              class="remove-btn"
              type="button"
              :aria-label="`Retirer ${word.bulgarian} des favoris`"
              @click="favorites.remove(word.bulgarian)"
            >Retirer</button>
          </div>
        </article>
      </div>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoritesStore } from '../stores/favorites'
import { speakBulgarian, isTtsAvailable } from '../utils/tts'
import { readStorage, writeStorage } from '../utils/storage'
import { mergeReviewEntries } from '../utils/review'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const favorites = useFavoritesStore()

onMounted(() => {
  favorites.load()
})

function speak(word) {
  if (isTtsAvailable()) speakBulgarian(word.bulgarian)
}

function reviewFavorites() {
  if (favorites.items.length === 0) return
  const stored = readStorage('bulgaro_review', [])
  writeStorage('bulgaro_review', mergeReviewEntries(stored, favorites.items))
  router.push({ name: 'review' })
}
</script>

<style scoped>
.favorites {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.favorites-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--color-card);
  border-bottom: 2px solid var(--color-border);
}

.favorites-header h1 {
  font-size: 1.5rem;
}

.back-link {
  padding: 0.5rem;
  font-size: 1.5rem;
}

.subtitle {
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.favorites-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

.favorites-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  color: var(--color-text-light);
}

.favorite-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.favorite-card {
  padding: 1rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
}

.favorite-word {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.cyrillic {
  color: var(--color-text);
  font-size: 1.25rem;
  font-weight: 700;
}

.clickable {
  cursor: pointer;
}

.translit {
  color: var(--color-text-light);
  font-size: 0.875rem;
  font-style: italic;
}

.favorite-french {
  margin-top: 0.35rem;
  color: var(--color-secondary);
}

.favorite-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.75rem;
}

.speak-btn,
.remove-btn,
.btn-primary {
  padding: 0.55rem 0.8rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
}

.speak-btn {
  background: var(--color-bg-alt);
}

.remove-btn {
  color: var(--color-danger);
  background: var(--color-bg-alt);
}

.btn-primary {
  color: white;
  background: var(--color-primary);
}

.empty-state {
  padding: 2rem 1rem;
  text-align: center;
}

.empty-icon {
  display: block;
  margin-bottom: 0.75rem;
  font-size: 3rem;
}

.empty-state p {
  margin: 0.75rem 0 1.5rem;
  color: var(--color-text-light);
}

.empty-state .btn-primary {
  display: inline-block;
}
</style>
