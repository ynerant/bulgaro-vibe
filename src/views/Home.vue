<template>
  <div class="home">
    <header class="home-header">
      <div class="logo">
        <span class="logo-bg">Б</span>
        <h1>Bulgaro</h1>
      </div>
      <div class="stats-bar">
        <div class="stat-item" @click="showFreezeInfo">
          <span class="stat-icon">🔥</span>
          <span class="stat-value">{{ gamification.streak }}</span>
          <span v-if="gamification.streakFreezes > 0" class="freeze-badge">❄️{{ gamification.streakFreezes }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">💎</span>
          <span class="stat-value">{{ gamification.gems }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">⚡</span>
          <span class="stat-value">{{ gamification.totalXP }}</span>
        </div>
        <RouterLink to="/settings" class="stat-item settings-link">
          <span class="stat-icon">⚙️</span>
        </RouterLink>
      </div>
    </header>

    <main class="home-main">
      <!-- Daily Quests -->
      <section class="quests-section" v-if="gamification.dailyQuests.length > 0">
        <div class="section-header">
          <h2 class="section-title">Quêtes du jour</h2>
          <span class="quest-counter">{{ gamification.completedQuestsToday }}/{{ gamification.dailyQuests.length }}</span>
        </div>
        <div class="quests-list">
          <div
            v-for="quest in gamification.dailyQuests"
            :key="quest.id"
            class="quest-card"
            :class="{ completed: quest.completed, claimed: quest.claimed }"
          >
            <span class="quest-icon">{{ quest.icon }}</span>
            <div class="quest-info">
              <span class="quest-name">{{ quest.name }}</span>
              <div class="quest-progress-bar">
                <div
                  class="quest-progress-fill"
                  :style="{ width: `${Math.min((quest.progress / quest.target) * 100, 100)}%` }"
                ></div>
              </div>
              <span class="quest-progress-text">{{ quest.progress }}/{{ quest.target }}</span>
            </div>
            <button
              v-if="quest.completed && !quest.claimed"
              class="claim-btn"
              @click="claimQuest(quest.id)"
            >
              💎 +{{ quest.reward }}
            </button>
            <span v-else-if="quest.claimed" class="claimed-check">✓</span>
            <span v-else class="quest-reward">💎{{ quest.reward }}</span>
          </div>
        </div>
      </section>

      <!-- Lessons Path -->
      <section class="path-section">
        <h2 class="section-title">Votre parcours</h2>
        <div class="lessons-path">
          <LessonCard
            v-for="lesson in lessons"
            :key="lesson.id"
            :lesson="lesson"
            :progress="getLessonProgress(lesson.id)"
            @click="startLesson(lesson.id)"
          />
        </div>
      </section>
    </main>

    <nav class="bottom-nav">
      <RouterLink to="/" class="nav-item" active-class="active">
        <span class="nav-icon">🏠</span>
        <span>Accueil</span>
      </RouterLink>
      <RouterLink to="/vocabulary" class="nav-item" active-class="active">
        <span class="nav-icon">📖</span>
        <span>Dico</span>
      </RouterLink>
      <RouterLink to="/review" class="nav-item" active-class="active">
        <span class="nav-icon">🔄</span>
        <span>Révision</span>
      </RouterLink>
      <RouterLink to="/profile" class="nav-item" active-class="active">
        <span class="nav-icon">👤</span>
        <span>Profil</span>
      </RouterLink>
    </nav>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGamificationStore } from '../stores/gamification'
import { useProgressStore } from '../stores/progress'
import { lessons } from '../data/lessons'
import LessonCard from '../components/LessonCard.vue'
import { hapticTap, hapticSuccess } from '../utils/haptics'
import { playQuest } from '../utils/sounds'

const router = useRouter()
const gamification = useGamificationStore()
const progress = useProgressStore()

onMounted(() => {
  gamification.loadFromStorage()
  progress.loadFromStorage()
})

function getLessonProgress(lessonId) {
  return progress.getLessonProgress(lessonId)
}

function startLesson(lessonId) {
  router.push({ name: 'lesson', params: { id: lessonId } })
}

function claimQuest(questId) {
  const reward = gamification.claimQuestReward(questId)
  if (reward > 0) {
    hapticSuccess()
    playQuest()
  }
}

function showFreezeInfo() {
  if (gamification.streakFreezes === 0) {
    alert('Vous n\'avez pas de gel de série. Achetez-en un dans les paramètres pour 20 gemmes !')
  }
}
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.home-header {
  background: var(--color-card);
  padding: 1rem;
  border-bottom: 2px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.logo-bg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-sm);
  font-weight: bold;
  font-size: 1.25rem;
}

.logo h1 {
  font-size: 1.5rem;
  color: var(--color-primary);
}

.stats-bar {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  position: relative;
}

.stat-icon {
  font-size: 1.25rem;
}

.stat-value {
  font-weight: bold;
  font-size: 1.1rem;
}

.freeze-badge {
  position: absolute;
  top: -8px;
  right: -12px;
  font-size: 0.7rem;
  background: var(--color-secondary);
  color: white;
  padding: 1px 4px;
  border-radius: 4px;
}

.settings-link {
  margin-left: auto;
}

.home-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: 5rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 1.25rem;
  color: var(--color-text);
}

.quest-counter {
  font-size: 0.875rem;
  color: var(--color-text-light);
  background: var(--color-bg);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-lg);
}

.quests-section {
  margin-bottom: 2rem;
}

.quests-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.quest-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
}

.quest-card.completed {
  border-color: var(--color-primary);
  background: linear-gradient(135deg, var(--color-card) 0%, #f0fff0 100%);
}

:root[data-theme='dark'] .quest-card.completed {
  background: linear-gradient(135deg, var(--color-card) 0%, #1a3a1a 100%);
}

.quest-card.claimed {
  opacity: 0.6;
}

.quest-icon {
  font-size: 2rem;
}

.quest-info {
  flex: 1;
}

.quest-name {
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.quest-progress-bar {
  height: 6px;
  background: var(--color-border);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 0.25rem;
}

.quest-progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.quest-progress-text {
  font-size: 0.75rem;
  color: var(--color-text-light);
}

.claim-btn {
  background: var(--color-gold);
  color: #000;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: bold;
  font-size: 0.875rem;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.claimed-check {
  font-size: 1.5rem;
  color: var(--color-primary);
}

.quest-reward {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.path-section {
  margin-top: 1rem;
}

.path-section .section-title {
  margin-bottom: 1rem;
}

.lessons-path {
  display: flex;
  flex-direction: column;
  gap: 1rem;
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
  transition: color 0.2s;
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
