<template>
  <div class="home">
    <header class="home-header">
      <div class="logo">
        <span class="logo-bg">Б</span>
        <h1>Bulgaro</h1>
      </div>
      <div class="stats-bar">
        <div class="stat-item">
          <span class="stat-icon">🔥</span>
          <span class="stat-value">{{ gamification.streak }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">💎</span>
          <span class="stat-value">{{ gamification.gems }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">⚡</span>
          <span class="stat-value">{{ gamification.totalXP }}</span>
        </div>
      </div>
    </header>

    <main class="home-main">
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
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.home-header {
  background: var(--color-bg);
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
  gap: 1.5rem;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.stat-icon {
  font-size: 1.25rem;
}

.stat-value {
  font-weight: bold;
  font-size: 1.1rem;
}

.home-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: 5rem;
}

.section-title {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: var(--color-text);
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
