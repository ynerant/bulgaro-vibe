// Sound effects using Web Audio API

let audioContext = null
let soundEnabled = true

function getContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }
  return audioContext
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled
}

function playTone(frequency, duration, type = 'sine', volume = 0.3, delay = 0) {
  if (!soundEnabled) return
  const ctx = getContext()
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + delay)

  gainNode.gain.setValueAtTime(volume, ctx.currentTime + delay)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + delay + duration)

  oscillator.start(ctx.currentTime + delay)
  oscillator.stop(ctx.currentTime + delay + duration)
}

export function playCorrect() {
  // Pleasant ascending ding
  playTone(523.25, 0.15, 'sine', 0.3, 0)    // C5
  playTone(659.25, 0.15, 'sine', 0.3, 0.1)  // E5
  playTone(783.99, 0.25, 'sine', 0.3, 0.2)  // G5
}

export function playIncorrect() {
  // Low buzz
  playTone(160, 0.3, 'sawtooth', 0.2, 0)
  playTone(120, 0.3, 'sawtooth', 0.2, 0.1)
}

export function playTap() {
  playTone(800, 0.05, 'square', 0.1, 0)
}

export function playComplete() {
  // Fanfare
  const notes = [523.25, 659.25, 783.99, 1046.5] // C5 E5 G5 C6
  notes.forEach((freq, i) => {
    playTone(freq, 0.2, 'sine', 0.3, i * 0.12)
  })
  playTone(1318.5, 0.4, 'sine', 0.3, 0.5) // E6
}

export function playQuest() {
  // Coin sound
  playTone(987.77, 0.1, 'square', 0.2, 0)   // B5
  playTone(1318.5, 0.15, 'square', 0.2, 0.08) // E6
}
