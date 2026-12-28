export function normalizeReviewText(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function frenchFromPrompt(prompt) {
  let text = String(prompt ?? '').trim()
  const prefixes = [/^Construis\s*:\s*/, /^Comment dit-on\s+/, /^Traduis\s*:\s*/]
  const prefix = prefixes.find(pattern => pattern.test(text))
  if (!prefix) return ''
  text = text.replace(prefix, '')
  return text
    .replace(/\?$/, '')
    .trim()
    .replace(/^[«"']|[«"']$/g, '')
    .trim()
}

function makeEntry(bulgarian, french, transliteration = '') {
  if (!bulgarian || !french) return null
  return {
    key: normalizeReviewText(bulgarian),
    bulgarian,
    transliteration: transliteration || '',
    french,
    errors: 1,
    lastSeen: new Date().toISOString()
  }
}

function entryFromExplanation(exercise, bulgarian) {
  const explanation = String(exercise.explanation || '')
  const [left, ...right] = explanation.split('=')
  if (!right.length || normalizeReviewText(left) !== normalizeReviewText(bulgarian)) return ''
  return right.join('=').replace(/\.$/, '').trim()
}

export function getReviewEntries(exercise) {
  if (!exercise) return []

  if (exercise.type === 'match') {
    return (exercise.left || []).map(left => {
      const right = (exercise.right || []).find(item => item.pair === left.pair)
      return right ? makeEntry(left.text, right.text, exercise.transliteration) : null
    }).filter(Boolean)
  }

  let bulgarian = ''
  let french = ''

  if (exercise.type === 'listen') {
    bulgarian = exercise.audioText || ''
    french = exercise.options?.[exercise.correct] || ''
  } else if (exercise.type === 'choice' || exercise.type === 'order') {
    bulgarian = exercise.type === 'order'
      ? exercise.answer || ''
      : exercise.options?.[exercise.correct] || ''
    french = frenchFromPrompt(exercise.prompt) || entryFromExplanation(exercise, bulgarian)
  }

  const entry = makeEntry(bulgarian, french, exercise.transliteration)
  return entry ? [entry] : []
}

export function getReviewKeys(exercise) {
  return getReviewEntries(exercise).map(entry => entry.key)
}

export function mergeReviewEntries(existing, incoming) {
  const result = Array.isArray(existing)
    ? existing.map(word => ({ ...word }))
    : []
  const words = Array.isArray(incoming) ? incoming : []

  for (const word of words) {
    const entry = makeEntry(word?.bulgarian, word?.french, word?.transliteration)
    if (!entry) continue
    entry.errors = 0
    const index = result.findIndex(item =>
      item?.key === entry.key || normalizeReviewText(item?.bulgarian) === entry.key
    )
    if (index < 0) {
      result.push(entry)
    } else {
      result[index] = {
        ...result[index],
        ...entry,
        errors: result[index].errors || 0
      }
    }
  }
  return result
}
