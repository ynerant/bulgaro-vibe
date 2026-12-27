import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/styles/main.css'

// Global error handler - display errors on screen for debugging
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error)
  const div = document.createElement('div')
  div.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#ff4b4b;color:white;padding:1rem;z-index:9999;font-family:monospace;font-size:12px;'
  div.textContent = 'Erreur: ' + (event.error?.message || event.message)
  document.body.appendChild(div)
})

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled rejection:', event.reason)
})

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Handle SPA redirect from 404.html after router is ready
router.isReady().then(() => {
  const params = new URLSearchParams(window.location.search)
  const redirectPath = params.get('p')
  if (redirectPath) {
    const cleanUrl = window.location.pathname + window.location.hash
    window.history.replaceState({}, '', cleanUrl)
    router.push(redirectPath).catch(() => {})
  }
})

app.mount('#app')

// Register service worker for PWA
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/bulgaro-vibe/sw.js')
      .then(registration => console.log('SW registered:', registration.scope))
      .catch(error => console.log('SW registration failed:', error))
  })
}
