<template>
  <div class="settings">
    <header class="settings-header">
      <button class="back-btn" @click="goBack">←</button>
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
      </section>

      <section class="setting-group danger-zone">
        <h2>Zone sensible</h2>
        <button class="btn-danger" @click="resetAll">Réinitialiser toutes les données</button>
      </section>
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
      <RouterLink to="/review" class="nav-item">
        <span class="nav-icon">🔄</span>
        <span>Révision</span>
      </RouterLink>
      <RouterLink to="/profile" class="nav-item active">
        <span class="nav-icon">👤</span>
        <span>Profil</span>
      </RouterLink>
    </nav>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useGamificationStore } from '../stores/gamification'
import { useProgressStore } from '../stores/progress'
import { setSoundEnabled } from '../utils/sounds'
import { setTtsEnabled } from '../utils/tts'

const router = useRouter()
const gamification = useGamificationStore()
const progress = useProgressStore()

// Sync settings with utils
gamification.$subscribe((mutation, state) => {
  setSoundEnabled(gamification.soundEnabled)
  setTtsEnabled(gamification.ttsEnabled)
}, { flush: 'sync' })

// Initial sync
setSoundEnabled(gamification.soundEnabled)
setTtsEnabled(gamification.ttsEnabled)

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
  if (gamification.buyStreakFreeze()) {
    // Success feedback could go here
  }
}

function resetAll() {
  if (confirm('Êtes-vous sûr de vouloir effacer toutes vos données ? Cette action est irréversible.')) {
    gamification.reset()
    progress.reset()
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
  padding-bottom: calc(5rem + env(safe-area-inset-bottom));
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
  font-size: 0.75rem;
}
</style>
