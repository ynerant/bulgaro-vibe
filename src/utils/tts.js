let voice = null
let ttsEnabled = true
let preferredRate = 0.85

function loadVoices() {
  const voices = speechSynthesis.getVoices()
  voice = voices.find(item => item.lang.startsWith('bg')) || null
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices()
  speechSynthesis.onvoiceschanged = loadVoices
}

export function normalizeTtsRate(rate) {
  if (rate === null || rate === undefined || rate === '' || typeof rate === 'boolean') return 0.85
  const numeric = Number(rate)
  return Number.isFinite(numeric) ? Math.min(1.5, Math.max(0.5, numeric)) : 0.85
}

export function setTtsEnabled(enabled) {
  ttsEnabled = enabled
}

export function setTtsRate(rate) {
  preferredRate = normalizeTtsRate(rate)
}

export function isTtsAvailable() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speakBulgarian(text, rate = preferredRate) {
  if (!ttsEnabled || !isTtsAvailable() || !text) return

  speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'bg-BG'
  utterance.rate = normalizeTtsRate(rate)
  utterance.pitch = 1.0

  if (voice) {
    utterance.voice = voice
  }

  speechSynthesis.speak(utterance)
}

export function stopSpeaking() {
  if (isTtsAvailable()) {
    speechSynthesis.cancel()
  }
}
