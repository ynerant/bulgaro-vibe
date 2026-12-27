<template>
  <div class="profile">
    <header class="profile-header">
      <h1>Mon profil</h1>
      <RouterLink to="/settings" class="settings-link">⚙️</RouterLink>
    </header>

    <main class="profile-main">
      <div class="avatar-section" :class="{ 'frame-gold': equippedFrame?.id === 'frame-gold', 'frame-neon': equippedFrame?.id === 'frame-neon' }">
        <div class="avatar">👤</div>
        <span v-if="equippedFrame" class="frame-label">{{ equippedFrame.icon }} {{ equippedFrame.name }}</span>
      </div>

      <section class="stats-grid">
        <div class="stat-card">
          <span class="stat-icon">🔥</span>
          <span class="stat-number">{{ gamification.streak }}</span>
          <span class="stat-label">Jours de série</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">❄️</span>
          <span class="stat-number">{{ gamification.streakFreezes }}</span>
          <span class="stat-label">Gels de série</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">⚡</span>
          <span class="stat-number">{{ gamification.totalXP }}</span>
          <span class="stat-label">XP total</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">💎</span>
          <span class="stat-number">{{ gamification.gems }}</span>
          <span class="stat-label">Gemmes</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">🏆</span>
          <span class="stat-number">{{ gamification.level }}</span>
          <span class="stat-label">Niveau</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">✅</span>
          <span class="stat-number">{{ gamification.completedQuestsToday }}/{{ gamification.dailyQuests.length }}</span>
          <span class="stat-label">Quêtes du jour</span>
        </div>
      </section>

      <section class="badges-section">
        <h2>Badges</h2>
        <div class="badges-grid">
          <div
            v-for="badge in gamification.badges"
            :key="badge.id"
            class="badge"
            :class="{ locked: !badge.earned }"
          >
            <span class="badge-icon">{{ badge.earned ? badge.icon : '🔒' }}</span>
            <span class="badge-name">{{ badge.name }}</span>
          </div>
        </div>
      </section>

      <section class="reset-section">
        <button class="btn-danger" @click="resetProgress">Réinitialiser la progression</button>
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
import { onMounted, computed } from 'vue'
import { useGamificationStore } from '../stores/gamification'
import { useProgressStore } from '../stores/progress'
import { useCosmeticsStore } from '../stores/cosmetics'
import { cosmetics as cosmeticsData } from '../data/lessons'

const gamification = useGamificationStore()
const progress = useProgressStore()
const cosmetics = useCosmeticsStore()

onMounted(() => {
  gamification.loadFromStorage()
  progress.loadFromStorage()
  cosmetics.loadFromStorage()
})

const equippedFrame = computed(() => {
  if (!cosmetics.equippedFrame) return null
  return cosmeticsData.find(c => c.id === cosmetics.equippedFrame)
})

function resetProgress() {
  if (confirm('Êtes-vous sûr de vouloir réinitialiser toute votre progression ?')) {
    gamification.reset()
    progress.reset()
  }
}
</script>

<style scoped>
.profile {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.profile-header {
  background: var(--color-card);
  padding: 1rem;
  border-bottom: 2px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.profile-header h1 {
  font-size: 1.5rem;
}

.settings-link {
  font-size: 1.5rem;
  padding: 0.5rem;
  border-radius: var(--radius-sm);
  transition: background 0.2s;
}

.settings-link:hover {
  background: var(--color-bg-alt);
}

.profile-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(5rem + env(safe-area-inset-bottom));
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  border-radius: var(--radius-lg);
}

.avatar-section.frame-gold {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  border: 3px solid #daa520;
}

.avatar-section.frame-neon {
  background: linear-gradient(135deg, #00ffff, #ff00ff);
  border: 3px solid #00ffff;
  box-shadow: 0 0 20px #00ffff;
}

.avatar {
  font-size: 4rem;
}

.frame-label {
  font-size: 0.875rem;
  font-weight: bold;
  color: var(--color-text);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.stat-icon {
  font-size: 2rem;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: bold;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--color-text-light);
}

.badges-section h2 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.badges-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.badge {
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
}

.badge.locked {
  opacity: 0.5;
}

.badge-icon {
  font-size: 2rem;
}

.badge-name {
  font-size: 0.75rem;
}

.reset-section {
  margin-top: 2rem;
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
