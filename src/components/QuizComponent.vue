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

    <!-- Matching pairs exercise -->
    <div v-else-if="exercise.type === 'match'" class="match-container">
      <div class="match-prompt">{{ exercise.prompt }}</div>
      <div class="match-grid">
        <div class="match-column">
          <button
            v-for="(item, i) in exercise.left"
            :key="'L' + i"
            class="match-item"
            :class="{ selected: selectedLeft === i, matched: matchedLeft.includes(i) }"
            :disabled="showResult || matchedLeft.includes(i)"
            @click="selectLeft(i)"
          >
            {{ item.text }}
            <button
              v-if="hasCyrillic(item.text)"
              class="speak-btn tiny"
              @click.stop="speakText(item.text)"
            >🔊</button>
          </button>
        </div>
        <div class="match-column">
          <button
            v-for="(item, i) in exercise.right"
            :key="'R' + i"
            class="match-item"
            :class="{ selected: selectedRight === i, matched: matchedRight.includes(i) }"
            :disabled="showResult || matchedRight.includes(i)"
            @click="selectRight(i)"
          >
            {{ item.text }}
          </button>
        </div>
      </div>
      <div v-if="allMatched && !showResult" class="match-complete">
        <button class="btn-check" @click="checkMatch">Terminer</button>
      </div>
    </div>

    <!-- Listening exercise -->
    <div v-else-if="exercise.type === 'listen'" class="listen-container">
      <div class="listen-prompt">{{ exercise.prompt }}</div>
      <button class="listen-btn" @click="playAudio">
        <span class="listen-icon">🔊</span>
        <span>Écouter</span>
      </button>
      <div class="options-grid layout-choice">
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
    </div>

    <!-- Word ordering exercise -->
    <div v-else-if="exercise.type === 'order'" class="order-container">
      <div class="order-prompt">{{ exercise.prompt }}</div>
      <div class="order-answer-area" :class="{ correct: showResult && isCorrect, wrong: showResult && !isCorrect }">
        <span
          v-for="(word, i) in orderedWords"
          :key="i"
          class="order-word"
          @click="removeWord(i)"
        >
          {{ word }}
        </span>
        <span v-if="orderedWords.length === 0" class="order-placeholder">Touchez les mots pour construire la phrase</span>
      </div>
      <div class="order-words-pool">
        <button
          v-for="(word, i) in availableWords"
          :key="'pool-' + i"
          class="order-word-btn"
          :disabled="showResult"
          @click="addWord(word, i)"
        >
          {{ word }}
        </button>
      </div>
      <button
        v-if="!showResult && orderedWords.length > 0"
        class="btn-check"
        @click="checkOrder"
      >
        Vérifier
      </button>
      <div v-if="showResult && !isCorrect" class="correct-answer">
        Phrase correcte : <strong>{{ exercise.answer }}</strong>
      </div>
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
import { ref, watch, computed } from 'vue'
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

// Choice & fill state
const selectedIndex = ref(null)
const fillAnswer = ref('')
const showResult = ref(false)
const isCorrect = ref(false)

// Match state
const selectedLeft = ref(null)
const selectedRight = ref(null)
const matchedLeft = ref([])
const matchedRight = ref([])

// Order state
const orderedWords = ref([])
const availableWords = ref([])

// Cyrillic detection
function hasCyrillic(text) {
  return /[\u0400-\u04FF]/.test(text)
}

function extractCyrillic(text) {
  const matches = text.match(/[\u0400-\u04FF\s]+/g)
  return matches ? matches.join(' ').trim() : text
}

function speakText(text) {
  if (isTtsAvailable()) {
    speakBulgarian(text)
  }
}

// Initialize exercise state
watch(() => props.exercise, (newEx) => {
  selectedIndex.value = null
  fillAnswer.value = ''
  showResult.value = false
  isCorrect.value = false
  selectedLeft.value = null
  selectedRight.value = null
  matchedLeft.value = []
  matchedRight.value = []
  orderedWords.value = []
  
  if (newEx?.type === 'order') {
    // Shuffle words for the pool
    availableWords.value = [...newEx.words].sort(() => Math.random() - 0.5)
  }
  
  // Auto-speak Bulgarian text
  if (newEx && hasCyrillic(newEx.prompt)) {
    setTimeout(() => speakText(extractCyrillic(newEx.prompt)), 300)
  }
  if (newEx?.type === 'listen') {
    setTimeout(() => playAudio(), 500)
  }
}, { immediate: true })

// Choice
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

// Fill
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

// Match
function selectLeft(i) {
  if (showResult.value || matchedLeft.value.includes(i)) return
  hapticTap()
  selectedLeft.value = selectedLeft.value === i ? null : i
  tryMatch()
}

function selectRight(i) {
  if (showResult.value || matchedRight.value.includes(i)) return
  hapticTap()
  selectedRight.value = selectedRight.value === i ? null : i
  tryMatch()
}

function tryMatch() {
  if (selectedLeft.value === null || selectedRight.value === null) return
  const left = props.exercise.left[selectedLeft.value]
  const right = props.exercise.right[selectedRight.value]
  if (left.pair === right.pair) {
    matchedLeft.value.push(selectedLeft.value)
    matchedRight.value.push(selectedRight.value)
    playCorrect()
    hapticSuccess()
  } else {
    playIncorrect()
    hapticError()
  }
  selectedLeft.value = null
  selectedRight.value = null
}

const allMatched = computed(() => {
  return props.exercise?.type === 'match' &&
    matchedLeft.value.length === props.exercise.left.length
})

function checkMatch() {
  isCorrect.value = allMatched.value
  showResult.value = true
  if (isCorrect.value) {
    playCorrect()
  } else {
    playIncorrect()
  }
}

// Listen
function playAudio() {
  if (props.exercise?.audioText) {
    speakText(props.exercise.audioText)
  }
}

// Order
function addWord(word, poolIndex) {
  if (showResult.value) return
  hapticTap()
  playTap()
  orderedWords.value.push(word)
  availableWords.value.splice(poolIndex, 1)
}

function removeWord(index) {
  if (showResult.value) return
  const word = orderedWords.value.splice(index, 1)[0]
  availableWords.value.push(word)
}

function checkOrder() {
  const userSentence = orderedWords.value.join(' ').toLowerCase()
  const correctSentence = props.exercise.answer.toLowerCase()
  isCorrect.value = userSentence === correctSentence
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

/* Choice */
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

.speak-btn.tiny {
  width: 24px;
  height: 24px;
  font-size: 0.75rem;
  margin-left: 0.25rem;
}

.option-btn:hover:not(:disabled) {
  border-color: var(--color-secondary);
  background: var(--color-bg-alt);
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

/* Fill */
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

/* Match */
.match-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.match-prompt {
  font-size: 1.1rem;
  text-align: center;
  color: var(--color-text);
}

.match-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.match-column {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.match-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.15s;
  color: var(--color-text);
}

.match-item:hover:not(:disabled) {
  border-color: var(--color-secondary);
}

.match-item.selected {
  border-color: var(--color-secondary);
  background: var(--color-bg-alt);
}

.match-item.matched {
  border-color: var(--color-primary);
  background: #f0fff0;
  opacity: 0.6;
}

:root[data-theme='dark'] .match-item.matched {
  background: #1a3a1a;
}

.match-item:disabled {
  cursor: default;
}

.match-complete {
  text-align: center;
  margin-top: 1rem;
}

/* Listen */
.listen-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.listen-prompt {
  font-size: 1.1rem;
  text-align: center;
  color: var(--color-text);
}

.listen-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--color-secondary);
  color: white;
  padding: 1.5rem;
  border-radius: var(--radius-lg);
  font-size: 1.25rem;
  font-weight: bold;
  box-shadow: 0 4px 0 var(--color-secondary-dark);
  transition: all 0.1s;
}

.listen-btn:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-secondary-dark);
}

.listen-icon {
  font-size: 2rem;
}

/* Order */
.order-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.order-prompt {
  font-size: 1.1rem;
  color: var(--color-text);
}

.order-answer-area {
  min-height: 60px;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 1rem;
  background: var(--color-bg-alt);
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-md);
  align-items: center;
}

.order-answer-area.correct {
  border-color: var(--color-primary);
  border-style: solid;
  background: #f0fff0;
}

.order-answer-area.wrong {
  border-color: var(--color-danger);
  border-style: solid;
  background: #fff0f0;
}

:root[data-theme='dark'] .order-answer-area.correct {
  background: #1a3a1a;
}

:root[data-theme='dark'] .order-answer-area.wrong {
  background: #3a1a1a;
}

.order-placeholder {
  color: var(--color-text-light);
  font-size: 0.9rem;
}

.order-word {
  background: var(--color-secondary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 1rem;
  cursor: pointer;
}

.order-words-pool {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.order-word-btn {
  background: var(--color-card);
  border: 2px solid var(--color-border);
  color: var(--color-text);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.15s;
}

.order-word-btn:hover:not(:disabled) {
  border-color: var(--color-secondary);
}

.order-word-btn:disabled {
  opacity: 0.5;
  cursor: default;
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
