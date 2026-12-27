<template>
  <div class="quiz-component">
    <!-- Choice exercises -->
    <div v-if="exercise.type === 'choice'" class="options-grid layout-choice">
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
        <span class="option-text">{{ option }}</span>
        <button
          v-if="hasCyrillic(option)"
          class="speak-btn"
          @click.stop="speakText(extractCyrillic(option))"
          title="Écouter"
        >
          🔊
        </button>
      </button>
    </div>

    <!-- Fill-in-the-blank exercises -->
    <div v-else-if="exercise.type === 'fill'" class="fill-container">
      <div class="fill-prompt">
        {{ exercise.prompt }}
        <button
          v-if="hasCyrillic(exercise.prompt)"
          class="speak-btn inline"
          @click="speakText(extractCyrillic(exercise.prompt))"
          title="Écouter"
        >
          🔊
        </button>
      </div>
      <div class="fill-hint" v-if="exercise.hint">💡 {{ exercise.hint }}</div>
      <input
        v-model="fillAnswer"
        type="text"
        class="fill-input"
        :class="{ correct: showResult && isCorrect, wrong: showResult && !isCorrect }"
        :disabled="showResult"
        :placeholder="exercise.placeholder || 'Votre réponse...'"
        @keyup.enter="checkFillAnswer"
        autocapitalize="off"
        autocomplete="off"
      />
      <div v-if="showResult && !isCorrect" class="correct-answer">
        Réponse attendue : <strong>{{ exercise.answer }}</strong>
        <button
          v-if="hasCyrillic(exercise.answer)"
          class="speak-btn inline"
          @click="speakText(exercise.answer)"
          title="Écouter"
        >
          🔊
        </button>
      </div>
      <button
        v-if="!showResult"
        class="btn-check"
        @click="checkFillAnswer"
        :disabled="!fillAnswer.trim()"
      >
        Vérifier
      </button>
    </div>

    <!-- Feedback -->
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
import { ref, watch, onMounted } from 'vue'
import { hapticSuccess, hapticError, hapticTap } from '../utils/haptics'
import { playCorrect, playIncorrect, playTap } from '../utils/sounds'
import { speakBulgarian, isTtsAvailable } from '../utils/tts'

const props = defineProps({
  exercise: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['answer'])

const selectedIndex = ref(null)
const fillAnswer = ref('')
const showResult = ref(false)
const isCorrect = ref(false)

// Cyrillic detection: characters in ranges У+0400–У+04FF
 function hasCyrillic(text) {
  return /[\u0400-\u04FF]/.test(text)
}

function extractCyrillic(text) {
  // Extract Bulgarian words (cyrillic + spaces)
  const matches = text.match(/[\u0400-\u04FF\s]+/g)
  return matches ? matches.join(' ').trim() : text
}

function speakText(text) {
  if (isTtsAvailable()) {
    speakBulgarian(text)
  }
}

// Auto-speak Bulgarian text in the prompt when exercise loads
watch(() => props.exercise, (newEx) => {
  selectedIndex.value = null
  fillAnswer.value = ''
  showResult.value = false
  isCorrect.value = false
  
  // Auto-speak if there's Bulgarian text in the prompt
  if (newEx && hasCyrillic(newEx.prompt)) {
    setTimeout(() => speakText(extractCyrillic(newEx.prompt)), 300)
  }
}, { immediate: true })

function selectOption(index) {
  if (showResult.value) return
  hapticTap()
  playTap()
  selectedIndex.value = index
  isCorrect.value = index === props.exercise.correct
  showResult.value = true
  if (isCorrect.value) {
    hapticSuccess()
    playCorrect()
  } else {
    hapticError()
    playIncorrect()
  }
}

function checkFillAnswer() {
  if (showResult.value || !fillAnswer.value.trim()) return
  hapticTap()
  playTap()
  const userAnswer = fillAnswer.value.trim().toLowerCase()
  const correctAnswer = props.exercise.answer.toLowerCase()
  const accepted = [correctAnswer]
  if (props.exercise.accepted) {
    accepted.push(...props.exercise.accepted.map(a => a.toLowerCase()))
  }
  isCorrect.value = accepted.includes(userAnswer)
  showResult.value = true
  if (isCorrect.value) {
    hapticSuccess()
    playCorrect()
  } else {
    hapticError()
    playIncorrect()
  }
}

function continueNext() {
  hapticTap()
  playTap()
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
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  font-size: 1.1rem;
  text-align: left;
  transition: all 0.15s;
  box-shadow: 0 2px 0 var(--color-border);
  color: var(--color-text);
  width: 100%;
}

.option-text {
  flex: 1;
}

.speak-btn {
  background: var(--color-bg-alt);
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.1s;
}

.speak-btn:hover {
  transform: scale(1.1);
}

.speak-btn.inline {
  display: inline-flex;
  width: 28px;
  height: 28px;
  font-size: 0.9rem;
  margin-left: 0.5rem;
  vertical-align: middle;
}

.option-btn:hover:not(:disabled) {
  border-color: var(--color-secondary);
  background: var(--color-bg-alt);
}

.option-btn:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--color-border);
}

.option-btn.selected {
  border-color: var(--color-secondary);
  background: var(--color-bg-alt);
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

:root[data-theme='dark'] .option-btn.correct {
  background: #1a3a1a;
}

:root[data-theme='dark'] .option-btn.wrong {
  background: #3a1a1a;
}

.option-btn:disabled {
  cursor: default;
}

/* Fill-in-the-blank styles */
.fill-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.fill-prompt {
  font-size: 1.1rem;
  color: var(--color-text);
}

.fill-hint {
  font-size: 0.9rem;
  color: var(--color-text-light);
  background: var(--color-bg-alt);
  padding: 0.75rem;
  border-radius: var(--radius-sm);
}

.fill-input {
  width: 100%;
  padding: 1rem;
  font-size: 1.1rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-card);
  color: var(--color-text);
  transition: border-color 0.2s;
}

.fill-input:focus {
  outline: none;
  border-color: var(--color-secondary);
}

.fill-input.correct {
  border-color: var(--color-primary);
  background: #f0fff0;
}

.fill-input.wrong {
  border-color: var(--color-danger);
  background: #fff0f0;
}

:root[data-theme='dark'] .fill-input.correct {
  background: #1a3a1a;
}

:root[data-theme='dark'] .fill-input.wrong {
  background: #3a1a1a;
}

.correct-answer {
  font-size: 0.9rem;
  color: var(--color-text-light);
  padding: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.correct-answer strong {
  color: var(--color-primary);
}

.btn-check {
  background: var(--color-secondary);
  color: white;
  padding: 1rem 2rem;
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 0 var(--color-secondary-dark);
  transition: all 0.1s;
  align-self: flex-start;
}

.btn-check:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-secondary-dark);
}

.btn-check:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Feedback */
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

:root[data-theme='dark'] .feedback.correct {
  background: #1a3a1a;
}

:root[data-theme='dark'] .feedback.wrong {
  background: #3a1a1a;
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
