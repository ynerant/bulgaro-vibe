<template>
  <span class="bulgarian-text">
    <template v-for="(token, index) in tokens" :key="index">
      <span v-if="token.type === 'text'">{{ token.text }}</span>
      <span
        v-else
        class="bulgarian-word"
        :class="{ 'word-new': newWords }"
        @click="selectWord(token)"
      >{{ token.text }}</span>
    </template>
  </span>

  <Teleport to="body">
    <div v-if="selectedWord" class="word-popover" role="status" @click.stop>
      <div class="word-popover-header">
        <strong>{{ selectedWord.text }}</strong>
        <button type="button" class="word-popover-close" aria-label="Fermer" @click="selectedWord = null">✕</button>
      </div>
      <p v-if="selectedWord.info?.french">{{ selectedWord.info.french }}</p>
      <p v-else>Traduction non disponible</p>
      <p v-if="selectedWord.info?.conjugation" class="word-conjugation">
        <strong>Conjugaison :</strong> {{ selectedWord.info.conjugation }}
      </p>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { getWordInfo } from '../utils/dictionary'

const props = defineProps({
  text: { type: String, default: '' },
  newWords: { type: Boolean, default: false }
})

const emit = defineEmits(['word-click'])
const selectedWord = ref(null)

function hasBulgarian(text) {
  return /[\u0400-\u04FF]/.test(text)
}

const tokens = computed(() => {
  const text = props.text || ''
  const matches = [...text.matchAll(/[\p{L}]+(?:['’\-][\p{L}]+)*/gu)]
  const result = []
  let cursor = 0

  for (let index = 0; index < matches.length; index++) {
    const match = matches[index]
    const word = match[0]

    if (!hasBulgarian(word)) {
      const end = match.index + word.length
      if (end > cursor) {
        result.push({ type: 'text', text: text.slice(cursor, end) })
        cursor = end
      }
      continue
    }

    if (match.index > cursor) {
      result.push({ type: 'text', text: text.slice(cursor, match.index) })
    }

    let selected = null
    for (let length = Math.min(4, matches.length - index); length > 0; length--) {
      const group = matches.slice(index, index + length)
      let valid = true
      for (let part = 0; part < group.length - 1; part++) {
        const between = text.slice(
          group[part].index + group[part][0].length,
          group[part + 1].index
        )
        if (!/^\s+$/.test(between)) {
          valid = false
          break
        }
      }
      if (!valid) continue

      const containsConjugatedVerb = group.length > 1 && group.some(part => getWordInfo(part[0])?.conjugation)
      if (containsConjugatedVerb) continue

      const start = group[0].index
      const last = group[group.length - 1]
      const end = last.index + last[0].length
      const candidate = text.slice(start, end)
      const info = getWordInfo(candidate)
      if (info) {
        selected = { start, end, text: candidate, info, wordCount: group.length }
        break
      }
    }

    if (selected) {
      result.push({ type: 'word', text: selected.text, info: selected.info, bulgarian: true })
      cursor = selected.end
      index += selected.wordCount - 1
    } else {
      result.push({ type: 'word', text: word, info: getWordInfo(word), bulgarian: true })
      cursor = match.index + word.length
    }
  }

  if (cursor < text.length) {
    result.push({ type: 'text', text: text.slice(cursor) })
  }
  return result
})

watch(() => props.text, () => {
  selectedWord.value = null
})

function selectWord(token) {
  selectedWord.value = token
  emit('word-click', token)
}
</script>

<style scoped>
.bulgarian-text {
  display: inline;
}

.bulgarian-word {
  color: var(--color-text);
  cursor: pointer;
  border-bottom: 1px dashed var(--color-secondary);
}

.bulgarian-word:hover {
  color: var(--color-secondary);
}

.bulgarian-word.word-new {
  color: var(--color-secondary);
  font-weight: 700;
  background: var(--color-bg-alt);
  border-radius: 4px;
}

.word-popover {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  width: max-content;
  max-width: min(320px, calc(100vw - 2rem));
  padding: 0.75rem 1rem;
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid var(--color-secondary);
  border-radius: var(--radius-md);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}

.word-popover-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.35rem;
}

.word-popover-close {
  padding: 0.15rem 0.35rem;
  color: var(--color-text-light);
}

.word-popover p {
  margin-top: 0.25rem;
}

.word-conjugation {
  color: var(--color-text-light);
  font-size: 0.8rem;
}
</style>
