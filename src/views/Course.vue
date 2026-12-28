<template>
  <div class="course-view">
    <template v-if="course">
      <header class="course-header">
        <RouterLink to="/courses" class="back-link" aria-label="Retour aux cours">←</RouterLink>
        <div class="course-heading">
          <span class="course-icon" aria-hidden="true">{{ course.icon }}</span>
          <div>
            <h1>{{ course.title }}</h1>
            <p>{{ course.subtitle }}</p>
          </div>
        </div>
      </header>

      <main class="course-main">
        <section class="course-overview" aria-label="Presentation du cours">
          <p>{{ course.description }}</p>
          <div class="course-meta">
            <span>{{ course.level }}</span>
            <span>⏱ {{ course.duration }}</span>
            <span>🧭 {{ course.sections.length }} parties</span>
          </div>
        </section>

        <article v-for="(section, index) in course.sections" :key="section.title" class="course-section">
          <div class="section-heading">
            <span class="section-number" aria-hidden="true">{{ index + 1 }}</span>
            <h2>{{ section.title }}</h2>
          </div>
          <p v-for="paragraph in section.paragraphs" :key="paragraph" class="section-paragraph">{{ paragraph }}</p>

          <div v-if="section.examples && section.examples.length" class="example-list">
            <div v-for="example in section.examples" :key="`${example.bulgarian}-${example.french}`" class="example-card">
              <div class="example-copy">
                <div class="example-bulgarian" lang="bg">{{ example.bulgarian }}</div>
                <div class="example-french">{{ example.french }}</div>
              </div>
              <button
                type="button"
                class="speak-button"
                :aria-label="`Écouter : ${example.bulgarian}`"
                title="Écouter"
                @click="speak(example.bulgarian)"
              >🔊</button>
            </div>
          </div>

          <div v-if="section.details" class="section-details">
            <h3>Approfondissement</h3>
            <p class="section-detail-paragraph">{{ section.details.paragraph }}</p>
            <div v-if="section.details.examples.length" class="example-list detail-example-list">
              <div
                v-for="example in section.details.examples"
                :key="`detail-${example.bulgarian}-${example.french}`"
                class="example-card detail-example-card"
              >
                <div class="example-copy">
                  <div class="example-bulgarian" lang="bg">{{ example.bulgarian }}</div>
                  <div class="example-french">{{ example.french }}</div>
                </div>
                <button
                  type="button"
                  class="speak-button"
                  :aria-label="`Écouter : ${example.bulgarian}`"
                  title="Écouter"
                  @click="speak(example.bulgarian)"
                >🔊</button>
              </div>
            </div>
            <p class="section-warning"><strong>Piège à éviter :</strong> {{ section.details.warning }}</p>
          </div>

          <p v-if="section.tip" class="section-tip"><strong>À retenir :</strong> {{ section.tip }}</p>
        </article>

        <section v-if="course.dialogue" class="course-dialogue" aria-labelledby="dialogue-title">
          <h2 id="dialogue-title">{{ course.dialogue.title }}</h2>
          <p>Écoutez le dialogue, puis répétez chaque réplique à voix haute.</p>
          <div class="dialogue-list">
            <div v-for="line in course.dialogue.lines" :key="line.bulgarian" class="dialogue-line">
              <div class="dialogue-copy">
                <div class="dialogue-bulgarian" lang="bg">{{ line.bulgarian }}</div>
                <div class="dialogue-french">{{ line.french }}</div>
              </div>
              <button
                type="button"
                class="speak-button"
                :aria-label="`Écouter : ${line.bulgarian}`"
                title="Écouter"
                @click="speak(line.bulgarian)"
              >🔊</button>
            </div>
          </div>
        </section>

        <section v-if="course.practice && course.practice.length" class="course-practice" aria-labelledby="practice-title">
          <h2 id="practice-title">À vous de jouer</h2>
          <p>Essayez de répondre avant d’ouvrir la correction.</p>
          <div class="practice-list">
            <div v-for="item in course.practice" :key="item.prompt" class="practice-card">
              <p>{{ item.prompt }}</p>
              <details class="practice-answer">
                <summary>Voir la réponse</summary>
                <p class="practice-answer-bg" lang="bg">{{ item.answer }}</p>
                <p v-if="item.explanation">{{ item.explanation }}</p>
              </details>
            </div>
          </div>
        </section>

        <section class="key-points" aria-labelledby="key-points-title">
          <h2 id="key-points-title">Les points essentiels</h2>
          <ul>
            <li v-for="point in course.keyPoints" :key="point">{{ point }}</li>
          </ul>
        </section>

        <section class="related-lessons" aria-labelledby="related-lessons-title">
          <h2 id="related-lessons-title">Mettre en pratique</h2>
          <p>Reprenez ces notions dans les leçons suivantes.</p>
          <div class="related-lesson-list">
            <RouterLink
              v-for="item in relatedLessons"
              :key="item.id"
              :to="`/lesson/${item.id}`"
              class="related-lesson-link"
            >
              <span>{{ item.title }}</span>
              <span aria-hidden="true">→</span>
            </RouterLink>
          </div>
        </section>
      </main>
    </template>

    <div v-else class="course-not-found">
      <span class="not-found-icon" aria-hidden="true">🔎</span>
      <h1>Cours introuvable</h1>
      <p>Ce cours n’existe pas ou son adresse est incorrecte.</p>
      <RouterLink to="/courses" class="btn-primary">Voir les cours</RouterLink>
    </div>

    <BottomNav />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getCourseById } from '../data/courses'
import { lessons } from '../data/lessons'
import { speakBulgarian, isTtsAvailable } from '../utils/tts'
import BottomNav from '../components/BottomNav.vue'

const route = useRoute()
const course = computed(() => getCourseById(route.params.id))
const relatedLessons = computed(() => (course.value?.relatedLessons || []).map(id => ({
  id,
  title: lessons.find(lesson => lesson.id === id)?.title || id
})))

function speak(text) {
  if (isTtsAvailable()) speakBulgarian(text)
}
</script>

<style scoped>
.course-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.course-header {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  background: var(--color-card);
  border-bottom: 2px solid var(--color-border);
}

.back-link {
  flex-shrink: 0;
  padding: 0.25rem;
  color: var(--color-secondary);
  font-size: 1.5rem;
  line-height: 1;
}

.course-heading {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  min-width: 0;
}

.course-icon {
  flex-shrink: 0;
  font-size: 2rem;
  line-height: 1;
}

.course-heading h1 {
  margin-bottom: 0.25rem;
  font-size: 1.35rem;
  overflow-wrap: anywhere;
}

.course-heading p {
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.course-main {
  flex: 1;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

.course-overview,
.course-section,
.key-points,
.related-lessons {
  margin-bottom: 1rem;
  padding: 1rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
}

.course-overview > p {
  color: var(--color-text-light);
}

.course-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.course-meta span {
  padding: 0.25rem 0.5rem;
  color: var(--color-secondary);
  background: var(--color-bg-alt);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 700;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.section-heading h2,
.key-points h2,
.related-lessons h2 {
  font-size: 1.1rem;
}

.section-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 1.75rem;
  height: 1.75rem;
  color: white;
  background: var(--color-secondary);
  border-radius: 50%;
  font-size: 0.85rem;
  font-weight: 700;
}

.section-paragraph {
  margin-bottom: 0.65rem;
  color: var(--color-text);
  overflow-wrap: anywhere;
}

.example-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0.85rem 0;
}

.example-card {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: var(--color-bg-alt);
  border-radius: var(--radius-sm);
}

.example-copy {
  flex: 1;
  min-width: 0;
}

.example-bulgarian {
  color: var(--color-text);
  font-size: 1.1rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.example-french {
  color: var(--color-secondary);
  font-size: 0.875rem;
}

.speak-button {
  flex-shrink: 0;
  width: 2.25rem;
  height: 2.25rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: 50%;
}

.section-tip {
  padding: 0.65rem;
  color: var(--color-text-light);
  background: var(--color-bg-alt);
  border-left: 4px solid var(--color-secondary);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
}

.section-details {
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px dashed var(--color-border);
}

.section-details h3 {
  margin-bottom: 0.5rem;
  color: var(--color-secondary);
  font-size: 1rem;
}

.section-detail-paragraph {
  color: var(--color-text-light);
  overflow-wrap: anywhere;
}

.detail-example-list {
  margin: 0.75rem 0;
}

.section-warning {
  padding: 0.65rem;
  color: var(--color-text);
  background: var(--color-bg-alt);
  border-left: 4px solid var(--color-warning, var(--color-secondary));
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
}

.course-dialogue,
.course-practice {
  margin-bottom: 1rem;
  padding: 1rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
}

.course-dialogue > p,
.course-practice > p {
  margin-top: 0.25rem;
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.dialogue-list,
.practice-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.dialogue-line,
.practice-card {
  padding: 0.75rem;
  background: var(--color-bg-alt);
  border-radius: var(--radius-sm);
}

.dialogue-line {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dialogue-copy {
  flex: 1;
  min-width: 0;
}

.dialogue-bulgarian,
.practice-answer-bg {
  color: var(--color-text);
  font-weight: 700;
  overflow-wrap: anywhere;
}

.dialogue-french,
.practice-card > p,
.practice-answer p {
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.practice-answer {
  margin-top: 0.5rem;
}

.practice-answer summary {
  color: var(--color-secondary);
  cursor: pointer;
  font-weight: 700;
}

.practice-answer-bg {
  margin-top: 0.5rem;
}

.key-points ul {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding-left: 1.25rem;
}

.related-lessons > p {
  margin-top: 0.25rem;
  color: var(--color-text-light);
  font-size: 0.875rem;
}

.related-lesson-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.related-lesson-link {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.65rem;
  color: var(--color-text);
  background: var(--color-bg-alt);
  border-radius: var(--radius-sm);
}

.related-lesson-link span:last-child {
  color: var(--color-secondary);
}

.course-not-found {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem 1rem;
  text-align: center;
}

.not-found-icon {
  font-size: 3rem;
}

.btn-primary {
  display: inline-block;
  padding: 0.75rem 1.25rem;
  color: white;
  background: var(--color-primary);
  border-radius: var(--radius-md);
  font-weight: 700;
}
</style>
