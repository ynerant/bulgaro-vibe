import { readStorage, writeStorage, removeStorage } from './storage.js'

export const BACKUP_VERSION = 1
export const BACKUP_KEYS = Object.freeze([
  'bulgaro_progress',
  'bulgaro_gamification',
  'bulgaro_settings',
  'bulgaro_lives',
  'bulgaro_cosmetics',
  'bulgaro_review',
  'bulgaro_favorites'
])

const RECORD_KEYS = new Set([
  'bulgaro_progress',
  'bulgaro_gamification',
  'bulgaro_settings',
  'bulgaro_lives',
  'bulgaro_cosmetics'
])

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isValidEntry(key, value) {
  if (RECORD_KEYS.has(key)) return isRecord(value)
  if (key === 'bulgaro_review' || key === 'bulgaro_favorites') {
    return Array.isArray(value) && value.every(item => isRecord(item))
  }
  return false
}

function sanitizeWords(value) {
  return value.filter(item =>
    typeof item.bulgarian === 'string' && item.bulgarian.trim() &&
    typeof item.french === 'string' && item.french.trim()
  )
}

export function createBackup() {
  const data = {}
  for (const key of BACKUP_KEYS) {
    const value = readStorage(key, null)
    if (value !== null && value !== undefined) data[key] = value
  }
  return {
    app: 'bulgaro',
    version: BACKUP_VERSION,
    createdAt: new Date().toISOString(),
    data
  }
}

export function validateBackup(value) {
  if (!isRecord(value) || value.app !== 'bulgaro' || value.version !== BACKUP_VERSION || !isRecord(value.data)) {
    throw new Error('Le fichier ne contient pas une sauvegarde Bulgaro valide.')
  }

  const data = {}
  for (const key of Object.keys(value.data)) {
    if (!BACKUP_KEYS.includes(key)) throw new Error('La sauvegarde contient une donnée inconnue.')
    const entry = value.data[key]
    if (entry === null) continue
    if (!isValidEntry(key, entry)) throw new Error('Certaines données de la sauvegarde sont invalides.')
    data[key] = key === 'bulgaro_review' || key === 'bulgaro_favorites'
      ? sanitizeWords(entry)
      : entry
  }

  return {
    app: 'bulgaro',
    version: BACKUP_VERSION,
    createdAt: typeof value.createdAt === 'string' ? value.createdAt : new Date().toISOString(),
    data
  }
}

export function parseBackup(text) {
  let value
  try {
    value = JSON.parse(text)
  } catch {
    throw new Error('Le fichier de sauvegarde n’est pas un JSON valide.')
  }
  return validateBackup(value)
}

export function applyBackup(value) {
  const backup = validateBackup(value)
  for (const key of BACKUP_KEYS) {
    if (Object.hasOwn(backup.data, key)) {
      if (!writeStorage(key, backup.data[key])) throw new Error('Impossible d’écrire la sauvegarde locale.')
    } else {
      removeStorage(key)
    }
  }
  return backup
}
