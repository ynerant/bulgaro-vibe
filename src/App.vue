<template>
  <div id="bulgaro-app">
    <RouterView />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useGamificationStore } from './stores/gamification'
import { useCosmeticsStore } from './stores/cosmetics'
import { useLivesStore } from './stores/lives'
import { useFavoritesStore } from './stores/favorites'
import { setSoundEnabled } from './utils/sounds'
import { setTtsEnabled, setTtsRate } from './utils/tts'

const gamification = useGamificationStore()
const cosmetics = useCosmeticsStore()
const lives = useLivesStore()
const favorites = useFavoritesStore()

let livesInterval = null

onMounted(() => {
  gamification.loadFromStorage()
  cosmetics.loadFromStorage()
  lives.load()
  favorites.load()
  setSoundEnabled(gamification.soundEnabled)
  setTtsEnabled(gamification.ttsEnabled)
  setTtsRate(gamification.ttsRate)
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
  // Check lives recharge every minute
  livesInterval = setInterval(() => lives.checkRecharge(), 60000)
})

onUnmounted(() => {
  if (livesInterval) clearInterval(livesInterval)
})
</script>

<style>
#bulgaro-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
