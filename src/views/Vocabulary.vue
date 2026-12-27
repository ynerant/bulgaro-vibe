<template>
  <div class="vocabulary">
    <header class="vocab-header">
      <h1>📖 Dictionnaire</h1>
      <p class="subtitle">Référentiel bulgare-français</p>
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

      <div class="word-list">
        <div
          v-for="(word, index) in currentWords"
          :key="index"
          class="word-card"
        >
          <div class="word-bulgarian">
            <span class="cyrillic clickable" @click="speak(word)">{{ word.bulgarian }}</span>
            <span class="translit">({{ word.transliteration }})</span>
            <button class="speak-btn" @click="speak(word)" title="Écouter">🔊</button>
          </div>
          <div class="word-french">{{ word.french }}</div>
        </div>
      </div>
    </main>

    <nav class="bottom-nav">
      <RouterLink to="/" class="nav-item">
        <span class="nav-icon">🏠</span>
        <span>Accueil</span>
      </RouterLink>
      <RouterLink to="/vocabulary" class="nav-item active">
        <span class="nav-icon">📖</span>
        <span>Dico</span>
      </RouterLink>
      <RouterLink to="/review" class="nav-item">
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
import { ref, computed } from 'vue'
import { vocabulary } from '../data/vocabulary'
import { speakBulgarian, isTtsAvailable } from '../utils/tts'

const activeCategory = ref('basics')

const categories = [
  { id: 'basics', name: 'Bases', icon: '👋' },
  { id: 'numbers', name: 'Nombres', icon: '🔢' },
  { id: 'family', name: 'Famille', icon: '👨‍👩‍👧' },
  { id: 'food', name: 'Nourriture', icon: '🍽️' },
  { id: 'travel', name: 'Voyage', icon: '✈️' },
  { id: 'time', name: 'Temps', icon: '📅' }
]

const currentWords = computed(() => vocabulary[activeCategory.value] || [])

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

.vocab-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(5rem + env(safe-area-inset-bottom));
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
  margin-left: auto;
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

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: var(--color-bg);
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
  font-size: 0.75rem;
}
</style>
