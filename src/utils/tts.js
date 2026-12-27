// Bulgarian text-to-speech using Web Speech API

let voice = null
let ttsEnabled = true

function loadVoices() {
  const voices = speechSynthesis.getVoices()
  // Look for Bulgarian voice
  voice = voices.find(v => v.lang.startsWith('bg')) || null
}

if ('speechSynthesis' in window) {
  loadVoices()
  speechSynthesis.onvoiceschanged = loadVoices
}

export function setTtsEnabled(enabled) {
  ttsEnabled = enabled
}

export function isTtsAvailable() {
  return 'speechSynthesis' in window
}

export function speakBulgarian(text, rate = 0.85) {
  if (!ttsEnabled || !isTtsAvailable() || !text) return
  
  // Cancel any ongoing speech
  speechSynthesis.cancel()
  
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'bg-BG'
  utterance.rate = rate
  utterance.pitch = 1.0
  
  if (voice) {
    utterance.voice = voice
  }
  
  speechSynthesis.speak(utterance)
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel()
  }
}
