// Haptic feedback utilities for mobile

export function haptic(type = 'light') {
  if (!navigator.vibrate) return
  const patterns = {
    light: [10],
    medium: [20],
    heavy: [30],
    success: [10, 50, 10],
    error: [30, 50, 30, 50, 30],
    notification: [20, 100, 20]
  }
  navigator.vibrate(patterns[type] || patterns.light)
}

export function hapticSuccess() {
  haptic('success')
}

export function hapticError() {
  haptic('error')
}

export function hapticTap() {
  haptic('light')
}
