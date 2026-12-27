<template>
  <div
    class="lesson-card"
    :class="{ completed: progress?.completed, locked: !isUnlocked }"
    :style="{ '--lesson-color': lesson.color }"
    @click="handleClick"
  >
    <div class="card-icon">{{ lesson.icon }}</div>
    <div class="card-content">
      <h3 class="card-title">{{ lesson.title }}</h3>
      <p class="card-description">{{ lesson.description }}</p>
      <div v-if="progress?.completed" class="card-score">
        Score: {{ progress.score }}%
      </div>
    </div>
    <div class="card-arrow">
      <span v-if="progress?.completed">✓</span>
      <span v-else-if="!isUnlocked">🔒</span>
      <span v-else>→</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProgressStore } from '../stores/progress'

const progressStore = useProgressStore()

const props = defineProps({
  lesson: {
    type: Object,
    required: true
  },
  progress: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['click'])

const isUnlocked = computed(() => {
  return progressStore.isLessonUnlocked(props.lesson.id)
})

function handleClick() {
  if (isUnlocked.value) {
    emit('click')
  }
}
</script>

<style scoped>
.lesson-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  overflow: hidden;
}

.lesson-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--lesson-color);
}

.lesson-card:hover {
  border-color: var(--lesson-color);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.lesson-card.completed {
  background: linear-gradient(135deg, var(--color-bg) 0%, #f0fff0 100%);
}

.lesson-card.locked {
  opacity: 0.5;
  cursor: not-allowed;
}

.card-icon {
  font-size: 2.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-alt);
  border-radius: var(--radius-md);
}

.card-content {
  flex: 1;
}

.card-title {
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.card-description {
  font-size: 0.875rem;
  color: var(--color-text-light);
}

.card-score {
  font-size: 0.75rem;
  color: var(--color-primary);
  font-weight: bold;
  margin-top: 0.25rem;
}

.card-arrow {
  font-size: 1.5rem;
  color: var(--color-text-light);
}

.lesson-card.completed .card-arrow {
  color: var(--color-primary);
}
</style>
