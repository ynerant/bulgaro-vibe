<template>
  <span class="bulgarian-text">
    <template v-for="(token, index) in tokens" :key="index">
      <span v-if="token.type === 'text'">{{ token.text }}</span>
      <span
        v-else
        class="bulgarian-word"
        :class="{ 'word-new': newWords }"
        lang="bg"
        role="button"
        tabindex="0"
        @click="selectWord(token, $event)"
        @keydown.enter.prevent.stop="selectWord(token, $event)"
        @keydown.space.prevent.stop="selectWord(token, $event)"
      >{{ token.text }}</span>
    </template>
  </span>

  <Teleport to="body">
    <div
      v-if="selectedWord"
      ref="popoverRef"
      class="word-popover"
      :style="popoverStyle"
      role="status"
      @click.stop
    >
      <div class="word-popover-header">
        <strong>{{ selectedWord.text }}</strong>
        <div class="word-popover-actions">
          <button
            v-if="selectedWord.info?.french"
            type="button"
            class="word-popover-favorite"
            :class="{ active: favorites.isFavorite(selectedWord.text) }"
            :aria-label="favorites.isFavorite(selectedWord.text) ? 'Retirer des favoris' : 'Ajouter aux favoris'"
            :aria-pressed="favorites.isFavorite(selectedWord.text)"
            @click="toggleFavorite"
          >{{ favorites.isFavorite(selectedWord.text) ? '★' : '☆' }}</button>
          <button type="button" class="word-popover-close" aria-label="Fermer" @click="closePopover">✕</button>
        </div>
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
import { computed, ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { getWordInfo } from '../utils/dictionary'
import { useFavoritesStore } from '../stores/favorites'

const favorites = useFavoritesStore()

const props = defineProps({
  text: { type: String, default: '' },
  newWords: { type: Boolean, default: false }
})

const emit = defineEmits(['word-click'])
const selectedWord = ref(null)
const popoverRef = ref(null)
const popoverStyle = ref({ visibility: 'hidden' })
let anchorElement = null
let anchorRect = null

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

function removePopoverListeners() {
  window.removeEventListener('resize', updatePopoverPosition)
  window.removeEventListener('scroll', updatePopoverPosition, true)
  document.removeEventListener('click', handleDocumentClick)
}

function addPopoverListeners() {
  window.addEventListener('resize', updatePopoverPosition)
  window.addEventListener('scroll', updatePopoverPosition, true)
  document.addEventListener('click', handleDocumentClick)
}

function handleDocumentClick(event) {
  const popover = popoverRef.value
  if (!selectedWord.value || !popover) return
  if (popover.contains(event.target) || anchorElement?.contains(event.target)) return
  closePopover()
}

function updatePopoverPosition() {
  const popover = popoverRef.value
  if (!selectedWord.value || !popover) return
  const anchor = anchorElement?.isConnected ? anchorElement.getBoundingClientRect() : anchorRect
  if (!anchor) {
    closePopover()
    return
  }

  const popup = popover.getBoundingClientRect()
  const margin = 8
  const gap = 8
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  const maxLeft = Math.max(margin, viewportWidth - popup.width - margin)
  const centeredLeft = anchor.left + anchor.width / 2 - popup.width / 2
  const left = Math.min(Math.max(centeredLeft, margin), maxLeft)
  const belowTop = anchor.bottom + gap
  const aboveTop = anchor.top - popup.height - gap
  const fitsBelow = belowTop + popup.height <= viewportHeight - margin
  const fitsAbove = aboveTop >= margin
  const spaceBelow = viewportHeight - anchor.bottom - gap - margin
  const spaceAbove = anchor.top - gap - margin
  const placeBelow = fitsBelow || (!fitsAbove && spaceBelow >= spaceAbove)
  let top = placeBelow ? belowTop : aboveTop
  const maxTop = Math.max(margin, viewportHeight - popup.height - margin)
  top = Math.min(Math.max(top, margin), maxTop)

  popoverStyle.value = {
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`,
    visibility: 'visible'
  }
}

function toggleFavorite() {
  const word = selectedWord.value
  if (!word?.info?.french) return
  favorites.toggle({
    bulgarian: word.text,
    french: word.info.french,
    transliteration: word.info.transliteration || ''
  })
}

function closePopover() {
  selectedWord.value = null
  anchorElement = null
  anchorRect = null
  popoverStyle.value = { visibility: 'hidden' }
  removePopoverListeners()
}

async function selectWord(token, event) {
  anchorElement = event?.currentTarget || null
  anchorRect = anchorElement?.getBoundingClientRect() || null
  selectedWord.value = token
  popoverStyle.value = { visibility: 'hidden' }
  emit('word-click', token)
  await nextTick()
  if (!popoverRef.value) return
  addPopoverListeners()
  updatePopoverPosition()
}

watch(() => props.text, closePopover)

onBeforeUnmount(removePopoverListeners)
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
  z-index: 1000;
  width: max-content;
  max-width: min(320px, calc(100vw - 2rem));
  max-height: calc(100vh - 1rem);
  overflow-y: auto;
  overflow-wrap: anywhere;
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

.word-popover-actions {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.word-popover-favorite {
  padding: 0.15rem 0.35rem;
  color: var(--color-text-light);
  font-size: 1.1rem;
}

.word-popover-favorite.active {
  color: var(--color-gold);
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
