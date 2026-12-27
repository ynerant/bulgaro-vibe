<template>
  <div id="bulgaro-app">
    <RouterView />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useGamificationStore } from './stores/gamification'
import { setSoundEnabled } from './utils/sounds'
import { setTtsEnabled } from './utils/tts'

const gamification = useGamificationStore()

onMounted(() => {
  gamification.loadFromStorage()
  setSoundEnabled(gamification.soundEnabled)
  setTtsEnabled(gamification.ttsEnabled)
})
</script>

<style>
#bulgaro-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
