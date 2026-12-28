<template>
  <div class="cyrillic-keyboard">
    <div class="kb-row" v-for="(row, rowIndex) in keyboardRows" :key="rowIndex">
      <button
        v-for="letter in row"
        :key="letter"
        type="button"
        class="kb-key"
        @click="insertLetter(letter)"
      >
        {{ letter }}
      </button>
      <button
        v-if="rowIndex === keyboardRows.length - 1"
        type="button"
        class="kb-key kb-key-wide"
        aria-label="Insérer une espace"
        @click="insertSpace"
      >
        Espace
      </button>
      <button
        v-if="rowIndex === keyboardRows.length - 1"
        type="button"
        class="kb-key kb-key-wide"
        aria-label="Effacer le dernier caractère"
        @click="backspace"
      >
        ⌫
      </button>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['insert', 'backspace'])

const keyboardRows = [
  ['а', 'б', 'в', 'г', 'д', 'е', 'ж', 'з'],
  ['и', 'й', 'к', 'л', 'м', 'н', 'о', 'п'],
  ['р', 'с', 'т', 'у', 'ф', 'х', 'ц', 'ч'],
  ['ш', 'щ', 'ъ', 'ь', 'ю', 'я']
]

function insertLetter(letter) {
  emit('insert', letter)
}

function insertSpace() {
  emit('insert', ' ')
}

function backspace() {
  emit('backspace')
}
</script>

<style scoped>
.cyrillic-keyboard {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  background: var(--color-bg-alt);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
}

.kb-row {
  display: flex;
  gap: 4px;
  justify-content: center;
}

.kb-key {
  min-width: 36px;
  height: 36px;
  padding: 0 8px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.1s;
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
}

.kb-key:hover {
  background: var(--color-secondary);
  color: white;
  border-color: var(--color-secondary);
}

.kb-key:active {
  transform: scale(0.95);
}

.kb-key-wide {
  min-width: 60px;
  font-size: 0.85rem;
}
</style>
