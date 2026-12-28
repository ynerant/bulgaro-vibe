import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { openHome } from './helpers.js'

test('progress can be exported, restored and validated', async ({ page }) => {
  await openHome(page)
  await page.evaluate(() => {
    localStorage.setItem('bulgaro_progress', JSON.stringify({
      alphabet: { completed: true, score: 100 }
    }))
  })
  await page.goto('/bulgaro-vibe/settings')

  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Exporter', exact: true }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toMatch(/^bulgaro-sauvegarde-.*\.json$/)
  const path = await download.path()
  if (!path) throw new Error('Downloaded backup is unavailable')
  const backup = JSON.parse(await readFile(path, 'utf8'))
  expect(backup.app).toBe('bulgaro')
  expect(backup.data.bulgaro_progress.alphabet.completed).toBe(true)

  await page.evaluate(() => localStorage.setItem('bulgaro_progress', JSON.stringify({})))
  await page.locator('input[type="file"]').setInputFiles({
    name: 'bulgaro-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup))
  })
  await expect(page.getByRole('status').filter({ hasText: 'Sauvegarde importée avec succès' })).toBeVisible()
  const restored = await page.evaluate(() => JSON.parse(localStorage.getItem('bulgaro_progress')))
  expect(restored.alphabet.completed).toBe(true)

  await page.locator('input[type="file"]').setInputFiles({
    name: 'invalid.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{invalid')
  })
  await expect(page.getByRole('status').filter({ hasText: 'JSON valide' })).toBeVisible()
})
