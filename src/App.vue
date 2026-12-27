<template>
  <div id="bulgaro-app">
    <RouterView />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useGamificationStore } from './stores/gamification'
import { useCosmeticsStore } from './stores/cosmetics'
import { setSoundEnabled } from './utils/sounds'
import { setTtsEnabled } from './utils/tts'

const gamification = useGamificationStore()
const cosmetics = useCosmeticsStore()

onMounted(() => {
  gamification.loadFromStorage()
  cosmetics.loadFromStorage()
  setSoundEnabled(gamification.soundEnabled)
  setTtsEnabled(gamification.ttsEnabled)
  // Apply system theme on load
  if (gamification.darkModeAuto && window.matchMedia) {
    try {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      gamification.darkMode = isDark
      if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark')
      } else {
        document.documentElement.removeAttribute('data-theme')
      }
    } catch (e) {
      // matchMedia not supported, keep current theme
    }
  }
})
</script>

<style>
#bulgaro-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
