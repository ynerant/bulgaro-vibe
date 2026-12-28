<template>
  <div class="settings">
    <header class="settings-header">
      <button class="back-btn" aria-label="Retour au profil" @click="goBack">←</button>
      <h1>Paramètres</h1>
    </header>

    <main class="settings-main">
      <section class="setting-group">
        <h2>Apparence</h2>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-icon">🌙</span>
            <div>
              <span class="setting-name">Mode sombre auto</span>
              <span class="setting-desc">Suit le thème du système</span>
            </div>
          </div>
          <button
            class="toggle-btn"
            :class="{ active: gamification.darkModeAuto }"
            role="switch"
            :aria-checked="gamification.darkModeAuto"
            aria-label="Mode sombre auto"
            @click="gamification.toggleDarkModeAuto()"
          >
            <span class="toggle-slider"></span>
          </button>
        </div>
        <div class="setting-item" v-if="!gamification.darkModeAuto">
          <div class="setting-info">
            <span class="setting-icon">💡</span>
            <div>
              <span class="setting-name">Mode sombre manuel</span>
              <span class="setting-desc">Active ou désactive le mode sombre</span>
            </div>
          </div>
          <button
            class="toggle-btn"
            :class="{ active: gamification.darkMode }"
            role="switch"
            :aria-checked="gamification.darkMode"
            aria-label="Mode sombre manuel"
            @click="gamification.toggleDarkMode()"
          >
            <span class="toggle-slider"></span>
          </button>
        </div>
      </section>

      <section class="setting-group">
        <h2>Audio</h2>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-icon">🔊</span>
            <div>
              <span class="setting-name">Effets sonores</span>
              <span class="setting-desc">Sons de validation et récompenses</span>
            </div>
          </div>
          <button
            class="toggle-btn"
            :class="{ active: gamification.soundEnabled }"
            role="switch"
            :aria-checked="gamification.soundEnabled"
            aria-label="Effets sonores"
            @click="toggleSound"
          >
            <span class="toggle-slider"></span>
          </button>
        </div>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-icon">🗣️</span>
            <div>
              <span class="setting-name">Synthèse vocale</span>
              <span class="setting-desc">Prononciation des mots en bulgare</span>
            </div>
          </div>
          <button
            class="toggle-btn"
            :class="{ active: gamification.ttsEnabled }"
            role="switch"
            :aria-checked="gamification.ttsEnabled"
            aria-label="Synthèse vocale"
            @click="toggleTts"
          >
            <span class="toggle-slider"></span>
          </button>
        </div>
      </section>

      <section class="setting-group">
        <h2>Power-ups</h2>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-icon">❄️</span>
            <div>
              <span class="setting-name">Gels de série</span>
              <span class="setting-desc">{{ gamification.streakFreezes }} disponible(s)</span>
            </div>
          </div>
          <button
            class="buy-btn"
            :disabled="gamification.gems < 20"
            @click="buyFreeze"
          >
            💎 20
          </button>
        </div>
        <p v-if="freezeMessage" class="setting-feedback" role="status">{{ freezeMessage }}</p>
      </section>

      <section class="setting-group danger-zone">
        <h2>Zone sensible</h2>
        <button class="btn-danger" @click="resetAll">Réinitialiser toutes les données</button>
      </section>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useGamificationStore } from '../stores/gamification'
import { useProgressStore } from '../stores/progress'
import { useLivesStore } from '../stores/lives'
import { useCosmeticsStore } from '../stores/cosmetics'
import { useFavoritesStore } from '../stores/favorites'
import { removeStorage } from '../utils/storage'
import BottomNav from '../components/BottomNav.vue'
import { setSoundEnabled } from '../utils/sounds'
import { setTtsEnabled } from '../utils/tts'

const router = useRouter()
const gamification = useGamificationStore()
const progress = useProgressStore()
const lives = useLivesStore()
const cosmetics = useCosmeticsStore()
const favorites = useFavoritesStore()
const freezeMessage = ref('')

// Sync settings with utils
const unsubscribe = gamification.$subscribe((mutation, state) => {
  setSoundEnabled(gamification.soundEnabled)
  setTtsEnabled(gamification.ttsEnabled)
}, { flush: 'sync' })

// Initial sync
setSoundEnabled(gamification.soundEnabled)
setTtsEnabled(gamification.ttsEnabled)
onBeforeUnmount(unsubscribe)

function goBack() {
  router.push({ name: 'profile' })
}

function toggleSound() {
  gamification.toggleSound()
  setSoundEnabled(gamification.soundEnabled)
}

function toggleTts() {
  gamification.toggleTts()
  setTtsEnabled(gamification.ttsEnabled)
}

function buyFreeze() {
  freezeMessage.value = gamification.buyStreakFreeze()
    ? 'Gel de série ajouté à votre inventaire.'
    : 'Vous n’avez pas assez de gemmes.'
}

function resetAll() {
  if (confirm('Êtes-vous sûr de vouloir effacer toutes vos données ? Cette action est irréversible.')) {
    gamification.reset()
    progress.reset()
    lives.reset()
    cosmetics.reset()
    favorites.reset()
    removeStorage('bulgaro_review')
    setSoundEnabled(true)
    setTtsEnabled(true)
    router.push({ name: 'home' })
  }
}
</script>

<style scoped>
.settings {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.settings-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--color-card);
  padding: 1rem;
  border-bottom: 2px solid var(--color-border);
}

.back-btn {
  font-size: 1.5rem;
  color: var(--color-text-light);
  padding: 0.25rem;
}

.settings-header h1 {
  font-size: 1.25rem;
}

.settings-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

.setting-group {
  margin-bottom: 2rem;
}

.setting-group h2 {
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-light);
  margin-bottom: 0.75rem;
  padding-left: 0.25rem;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
  margin-bottom: 0.5rem;
}

.setting-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.setting-icon {
  font-size: 1.5rem;
}

.setting-name {
  display: block;
  font-weight: 500;
}

.setting-desc {
  display: block;
  font-size: 0.8rem;
  color: var(--color-text-light);
}

.setting-feedback {
  margin-top: 0.5rem;
  color: var(--color-secondary);
  font-size: 0.875rem;
}

.toggle-btn {
  width: 50px;
  height: 28px;
  background: var(--color-border);
  border-radius: 14px;
  position: relative;
  transition: background 0.2s;
  flex-shrink: 0;
}

.toggle-btn.active {
  background: var(--color-primary);
}

.toggle-slider {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  background: white;
  border-radius: 50%;
  transition: transform 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
}

.toggle-btn.active .toggle-slider {
  transform: translateX(22px);
}

.buy-btn {
  background: var(--color-secondary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: bold;
  font-size: 0.875rem;
}

.buy-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.danger-zone h2 {
  color: var(--color-danger);
}

.btn-danger {
  width: 100%;
  background: var(--color-danger);
  color: white;
  padding: 1rem;
  border-radius: var(--radius-md);
  font-weight: bold;
}





</style>
