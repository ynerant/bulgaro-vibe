<template>
  <div class="quiz-component">
    <div class="options-grid" :class="`layout-${exercise.type}`">
      <button
        v-for="(option, index) in exercise.options"
        :key="index"
        class="option-btn"
        :class="{
          selected: selectedIndex === index,
          correct: showResult && index === exercise.correct,
          wrong: showResult && selectedIndex === index && index !== exercise.correct
        }"
        :disabled="showResult"
        @click="selectOption(index)"
      >
        {{ option }}
      </button>
    </div>

    <div v-if="showResult" class="feedback" :class="{ correct: isCorrect, wrong: !isCorrect }">
      <div class="feedback-icon">{{ isCorrect ? '✓' : '✗' }}</div>
      <div class="feedback-text">
        <strong>{{ isCorrect ? 'Correct !' : 'Incorrect' }}</strong>
        <p>{{ exercise.explanation }}</p>
      </div>
      <button class="btn-continue" @click="continueNext">Continuer</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  exercise: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['answer'])

const selectedIndex = ref(null)
const showResult = ref(false)
const isCorrect = ref(false)

watch(() => props.exercise, () => {
  selectedIndex.value = null
  showResult.value = false
  isCorrect.value = false
})

function selectOption(index) {
  if (showResult.value) return
  selectedIndex.value = index
  isCorrect.value = index === props.exercise.correct
  showResult.value = true
}

function continueNext() {
  emit('answer', isCorrect.value)
}
</script>

<style scoped>
.quiz-component {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
}

.options-grid {
  display: grid;
  gap: 1rem;
}

.layout-choice {
  grid-template-columns: 1fr;
}

.option-btn {
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  font-size: 1.1rem;
  text-align: left;
  transition: all 0.15s;
  box-shadow: 0 2px 0 var(--color-border);
}

.option-btn:hover:not(:disabled) {
  border-color: var(--color-secondary);
  background: #f0f8ff;
}

.option-btn:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--color-border);
}

.option-btn.selected {
  border-color: var(--color-secondary);
  background: #e8f4fd;
}

.option-btn.correct {
  border-color: var(--color-primary);
  background: #f0fff0;
  color: var(--color-primary-dark);
}

.option-btn.wrong {
  border-color: var(--color-danger);
  background: #fff0f0;
  color: var(--color-danger);
}

.option-btn:disabled {
  cursor: default;
}

.feedback {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: var(--radius-md);
  animation: slideUp 0.3s ease;
}

.feedback.correct {
  background: #f0fff0;
  border: 2px solid var(--color-primary);
}

.feedback.wrong {
  background: #fff0f0;
  border: 2px solid var(--color-danger);
}

.feedback-icon {
  font-size: 2rem;
  font-weight: bold;
}

.feedback.correct .feedback-icon {
  color: var(--color-primary);
}

.feedback.wrong .feedback-icon {
  color: var(--color-danger);
}

.feedback-text {
  flex: 1;
}

.feedback-text strong {
  display: block;
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.feedback.correct .feedback-text strong {
  color: var(--color-primary-dark);
}

.feedback.wrong .feedback-text strong {
  color: var(--color-danger);
}

.feedback-text p {
  font-size: 0.9rem;
  color: var(--color-text);
}

.btn-continue {
  background: var(--color-primary);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-sm);
  font-weight: bold;
  text-transform: uppercase;
  font-size: 0.875rem;
  letter-spacing: 0.5px;
  box-shadow: 0 3px 0 var(--color-primary-dark);
  transition: all 0.1s;
  white-space: nowrap;
}

.btn-continue:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 var(--color-primary-dark);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
