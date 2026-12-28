<template>
  <div class="home">
    <header class="home-header">
      <div class="logo">
        <h1 class="logo-title"><AppLogo /></h1>
        <span v-if="equippedMascot" class="mascot-badge" :title="equippedMascot.name">{{ equippedMascot.icon }}</span>
      </div>
      <div class="stats-bar">
        <div class="stat-item" role="button" tabindex="0" @click="showFreezeInfo" @keydown.enter.prevent="showFreezeInfo" @keydown.space.prevent="showFreezeInfo">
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
        <RouterLink to="/shop" class="stat-item shop-link" aria-label="Ouvrir la boutique">
          <span class="stat-icon">🛒</span>
        </RouterLink>
        <RouterLink to="/settings" class="stat-item settings-link" aria-label="Ouvrir les paramètres">
          <span class="stat-icon">⚙️</span>
        </RouterLink>
      </div>
    </header>

    <main class="home-main">
      <!-- Daily Quests (collapsible) -->
      <section class="quests-section" v-if="gamification.dailyQuests.length > 0">
        <div
          class="section-header"
          role="button"
          tabindex="0"
          :aria-expanded="questsExpanded"
          @click="questsExpanded = !questsExpanded"
          @keydown.enter.prevent="questsExpanded = !questsExpanded"
          @keydown.space.prevent="questsExpanded = !questsExpanded"
        >
          <h2 class="section-title">
            Quêtes du jour
            <span class="quest-counter-inline">{{ gamification.completedQuestsToday }}/{{ gamification.dailyQuests.length }}</span>
          </h2>
          <span class="collapse-icon">{{ questsExpanded ? '▼' : '▶' }}</span>
        </div>
        <div class="quests-list" v-show="questsExpanded">
          <div
            v-for="quest in gamification.dailyQuests"
            :key="quest.id"
            class="quest-card compact"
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
            </div>
            <button
              v-if="quest.completed && !quest.claimed"
              class="claim-btn small"
              @click="claimQuest(quest.id)"
            >
              +{{ quest.reward }}
            </button>
            <span v-else-if="quest.claimed" class="claimed-check">✓</span>
            <span v-else class="quest-reward">💎{{ quest.reward }}</span>
          </div>
        </div>
      </section>

      <section class="unit-overview" aria-label="Unités">
        <button
          v-for="unit in units"
          :key="unit.id"
          type="button"
          class="unit-chip"
          :disabled="!isUnitUnlocked(unit)"
          @click="startUnit(unit)"
        >
          <span aria-hidden="true">{{ unit.icon }}</span>
          <span>{{ unit.title }}</span>
          <small>{{ unitProgress(unit) }}/{{ unit.lessons.length }}</small>
        </button>
      </section>

      <p v-if="freezeMessage" class="freeze-message" role="status">{{ freezeMessage }}</p>

      <!-- Lessons Path (Duolingo-style winding path) -->
      <section class="path-section">
        <h2 class="section-title">Votre parcours</h2>
        <div class="lessons-path" :style="{ height: `${pathHeight}px` }">
          <svg
            class="path-curve"
            :viewBox="`0 0 100 ${pathHeight}`"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path :d="pathD" vector-effect="non-scaling-stroke" />
          </svg>
          <div
            v-for="(lesson, index) in lessons"
            :key="lesson.id"
            class="path-node-wrapper"
            :style="getNodeStyle(index)"
          >
            <div
              class="path-node"
              :class="{
                completed: getLessonProgress(lesson.id)?.completed,
                current: index === currentLessonIndex && isLessonUnlocked(lesson.id),
                locked: !isLessonUnlocked(lesson.id)
              }"
              :style="{ '--node-color': lesson.color }"
              role="button"
              :tabindex="isLessonUnlocked(lesson.id) ? 0 : -1"
              :aria-disabled="!isLessonUnlocked(lesson.id)"
              @click="startLesson(lesson.id)"
              @keydown.enter.prevent="startLesson(lesson.id)"
              @keydown.space.prevent="startLesson(lesson.id)"
            >
              <div class="node-icon">{{ lesson.icon }}</div>
              <div class="node-label">{{ lesson.title }}</div>
              <div v-if="!isLessonUnlocked(lesson.id)" class="node-lock">🔒</div>
              <div v-else-if="getLessonProgress(lesson.id)?.completed" class="node-check">✓</div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGamificationStore } from '../stores/gamification'
import { useProgressStore } from '../stores/progress'
import { useCosmeticsStore } from '../stores/cosmetics'
import { lessons, units, cosmetics as cosmeticsData } from '../data/lessons'
import { hapticTap, hapticSuccess } from '../utils/haptics'
import { playQuest } from '../utils/sounds'
import AppLogo from '../components/AppLogo.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const gamification = useGamificationStore()
const progress = useProgressStore()
const cosmetics = useCosmeticsStore()
const questsExpanded = ref(false)
const freezeMessage = ref('')

const PATH_STEP = 120
const pathHeight = lessons.length * PATH_STEP + 40
const pathPoints = lessons.map((_, index) => ({
  x: 50 + getOffset(index),
  y: index * PATH_STEP + PATH_STEP / 2
}))
const pathD = pathPoints.reduce((path, point, index) => {
  if (index === 0) return `M ${point.x} ${point.y}`
  const previous = pathPoints[index - 1]
  const middleY = (previous.y + point.y) / 2
  return `${path} C ${previous.x} ${middleY}, ${point.x} ${middleY}, ${point.x} ${point.y}`
}, '')

onMounted(() => {
  gamification.loadFromStorage()
  progress.loadFromStorage()
  cosmetics.loadFromStorage()
})

const equippedMascot = computed(() => {
  if (!cosmetics.equippedMascot) return null
  return cosmeticsData.find(c => c.id === cosmetics.equippedMascot)
})

// Calculate the current lesson (first unlocked lesson not completed)
const currentLessonIndex = computed(() => {
  const idx = lessons.findIndex(lesson =>
    isLessonUnlocked(lesson.id) && !progress.isLessonCompleted(lesson.id)
  )
  return idx === -1 ? lessons.length - 1 : idx
})

function getOffset(index) {
  const pattern = [0, 16, 24, 16, 0, -16, -24, -16]
  return pattern[index % pattern.length]
}

function isLessonUnlocked(lessonId) {
  return progress.isLessonUnlocked(lessonId)
}

function getNodeStyle(index) {
  return {
    left: `${50 + getOffset(index)}%`,
    top: `${index * PATH_STEP + PATH_STEP / 2}px`,
    '--node-index': index
  }
}

function getLessonProgress(lessonId) {
  return progress.getLessonProgress(lessonId)
}

function isUnitUnlocked(unit) {
  return unit.lessons.some(lessonId => isLessonUnlocked(lessonId))
}

function unitProgress(unit) {
  return unit.lessons.filter(lessonId => progress.isLessonCompleted(lessonId)).length
}

function startUnit(unit) {
  const target = unit.lessons.find(lessonId =>
    isLessonUnlocked(lessonId) && !progress.isLessonCompleted(lessonId)
  ) || unit.lessons.find(lessonId => isLessonUnlocked(lessonId))
  if (target) startLesson(target)
}

function startLesson(lessonId) {
  if (!isLessonUnlocked(lessonId)) return
  hapticTap()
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
  freezeMessage.value = gamification.streakFreezes === 0
    ? 'Vous n’avez pas de gel de série. Achetez-en un dans les paramètres pour 20 gemmes.'
    : `Vous avez ${gamification.streakFreezes} gel(s) de série disponible(s).`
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

.logo-title {
  display: flex;
  align-items: center;
  line-height: 1;
}

.mascot-badge {
  font-size: 1.75rem;
  margin-left: 0.5rem;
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
  background: var(--color-bg-alt);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-lg);
}

.stat-icon {
  font-size: 1.1rem;
}

.stat-value {
  font-weight: bold;
  font-size: 1rem;
}

@media (max-width: 360px) {
  .stats-bar {
    gap: 0.5rem;
  }

  .stat-item {
    padding: 0.25rem 0.5rem;
  }

  .stat-value {
    font-size: 0.9rem;
  }
}

.freeze-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  font-size: 0.65rem;
  background: var(--color-secondary);
  color: white;
  padding: 1px 4px;
  border-radius: 4px;
}

.shop-link {
  background: transparent;
  margin-left: auto;
}

.settings-link {
  background: transparent;
}

.home-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

.unit-overview {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 0.25rem;
  overflow-x: auto;
}

.unit-chip {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  padding: 0.55rem 0.75rem;
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 0.8rem;
}

.unit-chip small {
  color: var(--color-text-light);
}

.unit-chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.freeze-message {
  margin-bottom: 1rem;
  padding: 0.75rem;
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid var(--color-secondary);
  border-radius: var(--radius-md);
}

/* Quests */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  cursor: pointer;
  padding: 0.25rem 0;
}

.section-title {
  font-size: 1.1rem;
  color: var(--color-text);
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quest-counter-inline {
  font-size: 0.8rem;
  color: var(--color-text-light);
  font-weight: 400;
}

.collapse-icon {
  font-size: 0.75rem;
  color: var(--color-text-light);
}

.quests-section {
  margin-bottom: 1rem;
}

.quests-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.quest-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 0.75rem;
  transition: all 0.2s;
}

.quest-card.compact {
  padding: 0.5rem 0.75rem;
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
  font-size: 1.5rem;
}

.quest-info {
  flex: 1;
  min-width: 0;
}

.quest-name {
  display: block;
  font-weight: 500;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.quest-progress-bar {
  height: 4px;
  background: var(--color-border);
  border-radius: 2px;
  overflow: hidden;
}

.quest-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
  border-radius: 2px;
  transition: width 0.3s ease;
}

.claim-btn {
  background: linear-gradient(135deg, var(--color-gold), #ffaa00);
  color: #000;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: bold;
  font-size: 0.875rem;
  animation: pulse 1s infinite;
  box-shadow: 0 2px 8px rgba(255, 200, 0, 0.4);
  cursor: pointer;
  border: none;
}

.claim-btn.small {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.claimed-check {
  font-size: 1.25rem;
  color: var(--color-primary);
}

.quest-reward {
  font-size: 0.8rem;
  color: var(--color-text-light);
  white-space: nowrap;
}

/* Lessons Path - Duolingo style winding path */
.path-section {
  margin-top: 1rem;
}

.path-section .section-title {
  margin-bottom: 1.5rem;
}

.lessons-path {
  position: relative;
  max-width: 360px;
  margin: 0 auto;
}

.path-curve {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  animation: path-arrive 0.6s ease both;
}

@keyframes path-arrive {
  from { opacity: 0; }
  to { opacity: 1; }
}

.path-curve path {
  fill: none;
  stroke: var(--color-border);
  stroke-width: 4;
  stroke-linecap: round;
}

.path-node-wrapper {
  position: absolute;
  z-index: 1;
  width: 76px;
  height: 76px;
  transform: translate(-50%, -50%);
  animation: node-arrive 0.45s ease both;
  animation-delay: calc(var(--node-index, 0) * 35ms);
}

@keyframes node-arrive {
  from { opacity: 0; }
  to { opacity: 1; }
}

.path-node {
  z-index: 1;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: var(--color-card);
  border: 4px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.path-node:hover:not(.locked) {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.path-node.locked {
  cursor: not-allowed;
  opacity: 0.55;
  filter: grayscale(0.7);
  box-shadow: none;
}

.path-node.current {
  border-color: var(--node-color);
  box-shadow: 0 0 0 4px rgba(88, 204, 2, 0.3), 0 4px 12px rgba(0, 0, 0, 0.1);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.path-node.completed {
  background: var(--node-color);
  border-color: var(--node-color);
}

.node-icon {
  font-size: 2rem;
}

.path-node.completed .node-icon {
  filter: brightness(0) invert(1);
}

.node-label {
  position: absolute;
  top: 84px;
  left: 50%;
  z-index: 2;
  transform: translateX(-50%);
  padding: 2px 6px;
  background: var(--color-bg-alt);
  border-radius: 4px;
  max-width: 140px;
  overflow: hidden;
  font-size: 0.7rem;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--color-text-light);
  font-weight: 500;
}

.node-lock {
  position: absolute;
  top: -4px;
  right: -4px;
  z-index: 3;
  width: 26px;
  height: 26px;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
}

.node-check {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 24px;
  height: 24px;
  background: var(--color-primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: bold;
  border: 2px solid var(--color-card);
  animation: check-pop 0.35s ease both;
}

@keyframes check-pop {
  from {
    opacity: 0;
    transform: scale(0.4);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}




</style>
