<template>
  <div class="courses-view">
    <header class="courses-header">
      <h1>📚 Cours de bulgare</h1>
      <p>Des explications structurées pour comprendre la langue en profondeur.</p>
    </header>

    <main class="courses-main">
      <section class="courses-intro" aria-label="Presentation des cours">
        <span class="intro-icon" aria-hidden="true">🧠</span>
        <div>
          <h2>Apprendre la grammaire, pas seulement les mots</h2>
          <p>Chaque cours explique une notion, donne des exemples audios et renvoie vers des leçons pour mettre en pratique.</p>
        </div>
      </section>

      <div class="course-grid">
        <RouterLink
          v-for="course in courses"
          :key="course.id"
          :to="`/courses/${course.id}`"
          class="course-card"
        >
          <span class="course-card-icon" aria-hidden="true">{{ course.icon }}</span>
          <span class="course-card-content">
            <span class="course-card-meta">{{ course.level }} · {{ course.duration }}</span>
            <h2>{{ course.title }}</h2>
            <span class="course-card-description">{{ course.description }}</span>
            <span class="course-card-footer">{{ course.sections.length }} parties · {{ course.relatedLessons.length }} leçons associées</span>
          </span>
          <span class="course-card-arrow" aria-hidden="true">→</span>
        </RouterLink>
      </div>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { courses } from '../data/courses'
import BottomNav from '../components/BottomNav.vue'
</script>

<style scoped>
.courses-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.courses-header {
  padding: 1rem;
  background: var(--color-card);
  border-bottom: 2px solid var(--color-border);
}

.courses-header h1 {
  margin-bottom: 0.25rem;
  font-size: 1.5rem;
}

.courses-header p {
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.courses-main {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

.courses-intro {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  padding: 1rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
}

.intro-icon {
  font-size: 2rem;
  line-height: 1;
}

.courses-intro h2 {
  margin-bottom: 0.35rem;
  font-size: 1.05rem;
}

.courses-intro p {
  color: var(--color-text-light);
  font-size: 0.9rem;
}

.course-grid {
  display: grid;
  gap: 1rem;
}

.course-card {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: border-color 0.2s, transform 0.2s;
}

.course-card:hover {
  border-color: var(--color-secondary);
  transform: translateY(-2px);
}

.course-card-icon {
  flex-shrink: 0;
  font-size: 2rem;
  line-height: 1;
}

.course-card-content {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 0.35rem;
}

.course-card-meta,
.course-card-footer {
  color: var(--color-text-light);
  font-size: 0.75rem;
}

.course-card h2 {
  font-size: 1.1rem;
}

.course-card-description {
  color: var(--color-text-light);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}

.course-card-footer {
  color: var(--color-secondary);
  font-weight: 700;
}

.course-card-arrow {
  flex-shrink: 0;
  color: var(--color-secondary);
  font-size: 1.25rem;
}

@media (min-width: 700px) {
  .course-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

}
</style>
