<template>
  <div class="vocabulary">
    <header class="vocab-header">
      <h1>📖 Dictionnaire</h1>
      <p class="subtitle">Mots et expressions bulgare-français, avec recherche et écoute</p>
      <RouterLink to="/favorites" class="favorites-link">
        ☆ Mes favoris <span v-if="favorites.items.length">({{ favorites.items.length }})</span>
      </RouterLink>
    </header>

    <main class="vocab-main">
      <div class="category-tabs">
        <button
          v-for="cat in categories"
          :key="cat.id"
          class="tab-btn"
          :class="{ active: activeCategory === cat.id }"
          @click="activeCategory = cat.id"
        >
          {{ cat.icon }} {{ cat.name }}
        </button>
      </div>

      <input
        v-model="searchQuery"
        class="search-input"
        type="search"
        placeholder="Rechercher un mot, une traduction..."
        aria-label="Rechercher dans le dictionnaire"
      >
      <p class="results-count" aria-live="polite">{{ currentWords.length }} mot(s) et expression(s)</p>
      <p v-if="currentWords.length === 0" class="empty-search">Aucun mot ne correspond à votre recherche.</p>
      <div class="word-list">
        <div
          v-for="(word, index) in currentWords"
          :key="`${word.bulgarian}-${index}`"
          class="word-card"
        >
          <div class="word-bulgarian">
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
            <div class="word-actions">
              <button
                class="favorite-btn"
                :class="{ active: favorites.isFavorite(word.bulgarian) }"
                type="button"
                :aria-label="favorites.isFavorite(word.bulgarian) ? `Retirer ${word.bulgarian} des favoris` : `Ajouter ${word.bulgarian} aux favoris`"
                :aria-pressed="favorites.isFavorite(word.bulgarian)"
                @click="favorites.toggle(word)"
              >{{ favorites.isFavorite(word.bulgarian) ? '★' : '☆' }}</button>
              <button class="speak-btn" aria-label="Écouter le mot" title="Écouter" @click="speak(word)">🔊</button>
            </div>
          </div>
          <div class="word-french">{{ word.french }}</div>
        </div>
      </div>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { vocabulary } from '../data/vocabulary'
import { getDictionaryEntries } from '../utils/dictionary'
import { speakBulgarian, isTtsAvailable } from '../utils/tts'
import { useFavoritesStore } from '../stores/favorites'
import BottomNav from '../components/BottomNav.vue'

const favorites = useFavoritesStore()
const activeCategory = ref('all')
const searchQuery = ref('')
const dictionaryEntries = getDictionaryEntries()

const categories = [
  { id: 'all', name: 'Tous les mots', icon: '🌐' },
  { id: 'basics', name: 'Bases', icon: '👋' },
  { id: 'numbers', name: 'Nombres', icon: '🔢' },
  { id: 'family', name: 'Famille', icon: '👨‍👩‍👧' },
  { id: 'food', name: 'Nourriture', icon: '🍽️' },
  { id: 'travel', name: 'Voyage', icon: '✈️' },
  { id: 'time', name: 'Temps', icon: '📅' }
]

onMounted(() => {
  favorites.load()
})

const allWords = computed(() => {
  const words = new Map()
  for (const word of [...Object.values(vocabulary).flat(), ...dictionaryEntries]) {
    const key = word.bulgarian.toLocaleLowerCase('bg')
    const existing = words.get(key)
    if (!existing || (!existing.transliteration && word.transliteration)) words.set(key, word)
  }
  return [...words.values()]
})

const currentWords = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('fr')
  const source = query || activeCategory.value === 'all'
    ? allWords.value
    : vocabulary[activeCategory.value] || []
  if (!query && activeCategory.value !== 'all') return source
  return source.filter(word => [word.bulgarian, word.french, word.transliteration].some(value =>
    String(value).toLocaleLowerCase('fr').includes(query)
  ))
})

function speak(word) {
  if (isTtsAvailable()) {
    speakBulgarian(word.bulgarian)
  }
}
</script>

<style scoped>
.vocabulary {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.vocab-header {
  background: var(--color-bg);
  padding: 1rem;
  border-bottom: 2px solid var(--color-border);
}

.vocab-header h1 {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.subtitle {
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.favorites-link {
  display: inline-block;
  margin-top: 0.5rem;
  font-weight: 700;
}

.vocab-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

.category-tabs {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  -webkit-overflow-scrolling: touch;
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.tab-btn {
  white-space: nowrap;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-lg);
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  font-size: 0.875rem;
  transition: all 0.2s;
}

.tab-btn.active {
  background: var(--color-secondary);
  color: white;
  border-color: var(--color-secondary);
}

.search-input {
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.85rem 1rem;
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  font: inherit;
}

.search-input:focus {
  outline: 3px solid var(--color-secondary);
  outline-offset: 2px;
}

.results-count {
  margin: -0.25rem 0 1rem;
  color: var(--color-text-light);
  font-size: 0.8rem;
}

.empty-search {
  padding: 1rem;
  color: var(--color-text-light);
  text-align: center;
}

.word-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.word-card {
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
}

.word-bulgarian {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.word-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
}

.favorite-btn {
  width: 32px;
  height: 32px;
  color: var(--color-text-light);
  background: var(--color-bg-alt);
  border-radius: 50%;
  font-size: 1.1rem;
}

.favorite-btn.active {
  color: var(--color-gold);
}

.speak-btn {
  background: var(--color-bg-alt);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  font-size: 1rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.1s;
}

.speak-btn:hover {
  transform: scale(1.1);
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
}





</style>
