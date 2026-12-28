<template>
  <div class="quiz-component">
    <RouterLink v-if="course" :to="`/courses/${course.id}`" class="exercise-course-link">
      <span aria-hidden="true">📚</span>
      <span>Cours : {{ course.title }}</span>
    </RouterLink>

    <!-- Choice exercises (options shuffled) -->
    <div v-if="exercise.type === 'choice'" class="options-grid layout-choice">
      <div
        v-for="(option, index) in shuffledOptions"
        :key="index"
        class="option-btn"
        role="button"
        tabindex="0"
        :class="{
          selected: selectedIndex === index,
          correct: showResult && option.isCorrect,
          wrong: showResult && selectedIndex === index && !option.isCorrect
        }"
        @click="selectOption(index, option)"
        @keydown.enter.prevent="selectOption(index, option)"
        @keydown.space.prevent="selectOption(index, option)"
      >
        <span class="option-text"><BulgarianText :text="option.text" :new-words="newWords" /></span>
      </div>
    </div>

    <!-- Fill-in-the-blank exercises -->
    <div v-else-if="exercise.type === 'fill'" class="fill-container">
      <div class="fill-prompt" @click="speakIfCyrillic(exercise.prompt)">
        <BulgarianText :text="exercise.prompt" :new-words="newWords" />
      </div>
      <div class="fill-hint" v-if="exercise.hint">💡 {{ exercise.hint }}</div>
      <div class="fill-hint typing-hint">⌨️ Tu peux taper en cyrillique ou en latin</div>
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
        ref="fillInput"
      />
      <CyrillicKeyboard
        v-if="!showResult"
        @insert="insertChar"
        @backspace="backspace"
      />
      <div v-if="showResult && !isCorrect" class="correct-answer">
        Réponse attendue : <strong><BulgarianText :text="exercise.answer" :new-words="newWords" /></strong>
        <span class="translit-answer" v-if="exercise.transliteration">({{ exercise.transliteration }})</span>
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
      <div class="match-prompt"><BulgarianText :text="exercise.prompt" :new-words="newWords" /></div>
      <div class="match-grid">
        <div class="match-column">
          <div
            v-for="(item, i) in exercise.left"
            :key="'L' + i"
            class="match-item"
            role="button"
            tabindex="0"
            :class="{ selected: selectedLeft === i, matched: matchedLeft.includes(i) }"
            @click="selectLeft(i, item.text)"
            @keydown.enter.prevent="selectLeft(i, item.text)"
            @keydown.space.prevent="selectLeft(i, item.text)"
          >
            <BulgarianText :text="item.text" :new-words="newWords" />
          </div>
        </div>
        <div class="match-column">
          <div
            v-for="(item, i) in shuffledRight"
            :key="'R' + i"
            class="match-item"
            role="button"
            tabindex="0"
            :class="{ selected: selectedRight === i, matched: matchedRight.includes(i) }"
            @click="selectRight(i, item.text)"
            @keydown.enter.prevent="selectRight(i, item.text)"
            @keydown.space.prevent="selectRight(i, item.text)"
          >
            <BulgarianText :text="item.text" :new-words="newWords" />
          </div>
        </div>
      </div>
      <div v-if="allMatched && !showResult" class="match-complete">
        <button class="btn-check" @click="checkMatch">Terminer</button>
      </div>
    </div>

    <!-- Listening exercise -->
    <div v-else-if="exercise.type === 'listen'" class="listen-container">
      <div class="listen-prompt"><BulgarianText :text="exercise.prompt" :new-words="newWords" /></div>
      <button class="listen-btn" @click="playAudio">
        <span class="listen-icon">🔊</span>
        <span>Écouter</span>
      </button>
      <div class="options-grid layout-choice">
        <div
          v-for="(option, index) in shuffledOptions"
          :key="index"
          class="option-btn"
          role="button"
          tabindex="0"
          :class="{
            selected: selectedIndex === index,
            correct: showResult && option.isCorrect,
            wrong: showResult && selectedIndex === index && !option.isCorrect
          }"
          @click="selectOption(index, option)"
          @keydown.enter.prevent="selectOption(index, option)"
          @keydown.space.prevent="selectOption(index, option)"
        >
          <BulgarianText :text="option.text" :new-words="newWords" />
        </div>
      </div>
    </div>

    <!-- Word ordering exercise (with trap words) -->
    <div v-else-if="exercise.type === 'order'" class="order-container">
      <div class="order-prompt"><BulgarianText :text="exercise.prompt" :new-words="newWords" /></div>
      <div class="order-answer-area" :class="{ correct: showResult && isCorrect, wrong: showResult && !isCorrect }">
        <span
          v-for="(word, i) in orderedWords"
          :key="i"
          class="order-word"
          role="button"
          tabindex="0"
          @click="removeWord(i)"
          @keydown.enter.prevent="removeWord(i)"
          @keydown.space.prevent="removeWord(i)"
        >
          <BulgarianText :text="word" :new-words="newWords" />
        </span>
        <span v-if="orderedWords.length === 0" class="order-placeholder">Touchez les mots pour construire la phrase</span>
      </div>
      <div class="order-words-pool">
        <div
          v-for="(word, i) in availableWords"
          :key="'pool-' + i"
          class="order-word-btn"
          role="button"
          tabindex="0"
          :class="{ trap: word.trap }"
          @click="addWord(word, i)"
          @keydown.enter.prevent="addWord(word, i)"
          @keydown.space.prevent="addWord(word, i)"
        >
          <BulgarianText :text="word.text" :new-words="newWords" />
        </div>
      </div>
      <button
        v-if="!showResult && orderedWords.length > 0"
        class="btn-check"
        @click="checkOrder"
      >
        Vérifier
      </button>
      <div v-if="showResult && !isCorrect" class="correct-answer">
        Phrase correcte : <strong><BulgarianText :text="exercise.answer" :new-words="newWords" /></strong>
      </div>
    </div>

    <!-- Feedback -->
    <div v-if="showResult" class="feedback" :class="{ correct: isCorrect, wrong: !isCorrect }">
      <div class="feedback-icon">{{ isCorrect ? '✓' : '✗' }}</div>
      <div class="feedback-text">
        <strong>{{ isCorrect ? 'Correct !' : 'Incorrect' }}</strong>
        <p>{{ exercise.explanation }}</p>
      </div>
      <button class="btn-continue" :disabled="answerEmitted" @click="continueNext">Continuer</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { hapticSuccess, hapticError, hapticTap } from '../utils/haptics'
import { playCorrect, playIncorrect, playTap } from '../utils/sounds'
import { speakBulgarian, isTtsAvailable } from '../utils/tts'
import CyrillicKeyboard from './CyrillicKeyboard.vue'
import BulgarianText from './BulgarianText.vue'

const props = defineProps({
  exercise: {
    type: Object,
    required: true
  },
  newWords: {
    type: Boolean,
    default: false
  },
  course: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['answer'])

const selectedIndex = ref(null)
const fillAnswer = ref('')
const showResult = ref(false)
const isCorrect = ref(false)
const fillInput = ref(null)

const selectedLeft = ref(null)
const selectedRight = ref(null)
const matchedLeft = ref([])
const matchedRight = ref([])
const matchMistakes = ref(0)
const answerEmitted = ref(false)

const orderedWords = ref([])
const availableWords = ref([])

// Shuffled options for choice/listen exercises
const shuffledOptions = ref([])
// Shuffled right column for match exercises
const shuffledRight = ref([])

function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = arr[i]
    arr[i] = arr[j]
    arr[j] = temp
  }
  return arr
}

function hasCyrillic(text) {
  return /[\u0400-\u04FF]/.test(text)
}

function extractCyrillic(text) {
  const matches = text.match(/[\u0400-\u04FF\s]+/g)
  return matches ? matches.join(' ').trim() : text
}

function speakText(text) {
  if (isTtsAvailable() && hasCyrillic(text)) {
    speakBulgarian(text)
  }
}

function speakIfCyrillic(text) {
  if (hasCyrillic(text)) {
    speakText(text)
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
  matchMistakes.value = 0
  answerEmitted.value = false
  orderedWords.value = []
  
  if (!newEx) return
  
  // Shuffle choice/listen options
  if (newEx.type === 'choice' || newEx.type === 'listen') {
    shuffledOptions.value = shuffle(
      newEx.options.map((text, i) => ({
        text,
        isCorrect: i === newEx.correct
      }))
    )
  }
  
  // Shuffle match right column
  if (newEx.type === 'match') {
    shuffledRight.value = shuffle(newEx.right)
  }
  
  // Order exercise: combine correct words + trap words, then shuffle
  if (newEx.type === 'order') {
    const correctWords = newEx.words.map(w => ({ text: w, trap: false }))
    const trapWords = (newEx.traps || []).map(w => ({ text: w, trap: true }))
    availableWords.value = shuffle([...correctWords, ...trapWords])
  }
  
  // Auto-speak Bulgarian text in prompt
  if (hasCyrillic(newEx.prompt)) {
    setTimeout(() => speakText(extractCyrillic(newEx.prompt)), 300)
  }
  if (newEx.type === 'listen') {
    setTimeout(() => playAudio(), 500)
  }
}, { immediate: true })

// Choice / Listen — click selects AND speaks if Cyrillic
function selectOption(index, option) {
  if (showResult.value) return
  hapticTap()
  playTap()
  if (hasCyrillic(option.text)) {
    speakText(extractCyrillic(option.text))
  }
  selectedIndex.value = index
  isCorrect.value = option.isCorrect
  showResult.value = true
  if (isCorrect.value) {
    hapticSuccess()
    playCorrect()
  } else {
    hapticError()
    playIncorrect()
  }
}

// Fill — keyboard integration
function insertChar(char) {
  fillAnswer.value += char
  if (fillInput.value) fillInput.value.focus()
}

function backspace() {
  fillAnswer.value = fillAnswer.value.slice(0, -1)
  if (fillInput.value) fillInput.value.focus()
}

function normalizeAnswer(str) {
  return str.trim().toLowerCase()
}

function checkFillAnswer() {
  if (showResult.value || !fillAnswer.value.trim()) return
  hapticTap()
  playTap()
  const userAnswer = normalizeAnswer(fillAnswer.value)
  const correctAnswer = normalizeAnswer(props.exercise.answer)
  const accepted = [correctAnswer]
  if (props.exercise.accepted) {
    accepted.push(...props.exercise.accepted.map(a => normalizeAnswer(a)))
  }
  if (props.exercise.transliteration) {
    accepted.push(normalizeAnswer(props.exercise.transliteration))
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

// Match — click selects AND speaks if Cyrillic
function selectLeft(i, text) {
  if (showResult.value || matchedLeft.value.includes(i)) return
  hapticTap()
  if (hasCyrillic(text)) speakText(text)
  selectedLeft.value = selectedLeft.value === i ? null : i
  tryMatch()
}

function selectRight(i, text) {
  if (showResult.value || matchedRight.value.includes(i)) return
  hapticTap()
  if (hasCyrillic(text)) speakText(text)
  selectedRight.value = selectedRight.value === i ? null : i
  tryMatch()
}

function tryMatch() {
  if (selectedLeft.value === null || selectedRight.value === null) return
  const left = props.exercise.left[selectedLeft.value]
  const rightItem = shuffledRight.value[selectedRight.value]
  const right = props.exercise.right.find(r => r.text === rightItem.text && r.pair === rightItem.pair)
  if (left.pair === right?.pair) {
    matchedLeft.value.push(selectedLeft.value)
    matchedRight.value.push(selectedRight.value)
    playCorrect()
    hapticSuccess()
  } else {
    matchMistakes.value++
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
  isCorrect.value = allMatched.value && matchMistakes.value === 0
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
function addWord(wordObj, poolIndex) {
  if (showResult.value) return
  hapticTap()
  playTap()
  if (hasCyrillic(wordObj.text)) speakText(wordObj.text)
  orderedWords.value.push(wordObj.text)
  availableWords.value.splice(poolIndex, 1)
}

function removeWord(index) {
  if (showResult.value) return
  const word = orderedWords.value.splice(index, 1)[0]
  // Find the original word object to put back
  const original = props.exercise.words.includes(word)
    ? { text: word, trap: false }
    : { text: word, trap: true }
  availableWords.value.push(original)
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
  if (answerEmitted.value) return
  answerEmitted.value = true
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

.exercise-course-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.35rem;
  max-width: 100%;
  padding: 0.45rem 0.65rem;
  color: var(--color-secondary);
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 700;
  overflow-wrap: anywhere;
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
  cursor: pointer;
}

.option-text {
  flex: 1;
}

.option-btn:hover {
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

.fill-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.fill-prompt {
  font-size: 1.1rem;
  color: var(--color-text);
  cursor: pointer;
}

.fill-prompt:hover {
  color: var(--color-secondary);
}

.fill-hint {
  font-size: 0.9rem;
  color: var(--color-text-light);
  background: var(--color-bg-alt);
  padding: 0.75rem;
  border-radius: var(--radius-sm);
}

.typing-hint {
  font-size: 0.8rem;
  font-style: italic;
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
  flex-wrap: wrap;
}

.correct-answer strong {
  color: var(--color-primary);
}

.translit-answer {
  color: var(--color-text-light);
  font-style: italic;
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
  cursor: pointer;
}

.btn-check:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-secondary-dark);
}

.btn-check:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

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

.match-item:hover {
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
  cursor: default;
}

:root[data-theme='dark'] .match-item.matched {
  background: #1a3a1a;
}

.match-complete {
  text-align: center;
  margin-top: 1rem;
}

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
  cursor: pointer;
}

.listen-btn:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 var(--color-secondary-dark);
}

.listen-icon {
  font-size: 2rem;
}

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

.order-word-btn:hover {
  border-color: var(--color-secondary);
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
  cursor: pointer;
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
