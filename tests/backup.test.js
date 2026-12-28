import test from 'node:test'
import assert from 'node:assert/strict'
import { createBackup, parseBackup, validateBackup, applyBackup } from '../src/utils/backup.js'
import { setupStore } from './test-utils.js'

const reviewWord = {
  key: 'здравейте',
  bulgarian: 'Здравейте',
  french: 'Bonjour',
  errors: 1
}

test('a backup round trip restores all Bulgaro data', () => {
  const storage = setupStore()
  storage.setItem('bulgaro_progress', JSON.stringify({ alphabet: { completed: true } }))
  storage.setItem('bulgaro_review', JSON.stringify([reviewWord]))
  storage.setItem('bulgaro_favorites', JSON.stringify([reviewWord]))
  storage.setItem('bulgaro_lives', JSON.stringify({ hearts: 3, lastRecharge: 123 }))

  const backup = createBackup()
  assert.equal(backup.app, 'bulgaro')
  assert.equal(backup.version, 1)
  assert.equal(backup.data.bulgaro_progress.alphabet.completed, true)

  storage.setItem('bulgaro_progress', JSON.stringify({}))
  storage.removeItem('bulgaro_review')
  storage.removeItem('bulgaro_lives')
  applyBackup(parseBackup(JSON.stringify(backup)))

  assert.equal(JSON.parse(storage.getItem('bulgaro_progress')).alphabet.completed, true)
  assert.deepEqual(JSON.parse(storage.getItem('bulgaro_review')), [reviewWord])
  assert.equal(JSON.parse(storage.getItem('bulgaro_lives')).hearts, 3)
})

test('backup validation rejects malformed or unknown data', () => {
  setupStore()
  assert.throws(() => parseBackup('{'), /JSON/)
  assert.throws(() => validateBackup({ app: 'other' }), /valide/)
  assert.throws(() => validateBackup({
    app: 'bulgaro',
    version: 1,
    data: { unknown: true }
  }), /inconnue/)
  assert.throws(() => validateBackup({
    app: 'bulgaro',
    version: 1,
    data: { bulgaro_review: 'not-an-array' }
  }), /invalides/)
})

test('applying a backup removes keys absent from the backup and sanitizes words', () => {
  const storage = setupStore()
  storage.setItem('bulgaro_lives', JSON.stringify({ hearts: 1 }))
  const backup = {
    app: 'bulgaro',
    version: 1,
    data: {
      bulgaro_review: [reviewWord, { key: 'legacy' }]
    }
  }

  applyBackup(backup)
  assert.equal(storage.getItem('bulgaro_lives'), null)
  assert.deepEqual(JSON.parse(storage.getItem('bulgaro_review')), [reviewWord])
})
