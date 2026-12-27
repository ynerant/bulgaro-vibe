import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const publicDir = path.join(root, 'public')

function assertPng(file, size) {
  const data = fs.readFileSync(file)
  assert.equal(data.toString('hex', 0, 8), '89504e470d0a1a0a', file)
  assert.equal(data.readUInt32BE(16), size, file)
  assert.equal(data.readUInt32BE(20), size, file)
}

test('PWA icons have the expected PNG dimensions and manifest entries', () => {
  const icons = [
    ['icon-180.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512],
    ['icon-maskable-512.png', 512]
  ]
  for (const [file, size] of icons) {
    assertPng(path.join(publicDir, 'icons', file), size)
  }

  const manifest = JSON.parse(fs.readFileSync(path.join(publicDir, 'manifest.json'), 'utf8'))
  assert.equal(manifest.start_url, '/bulgaro-vibe/')
  const sources = manifest.icons.map(icon => icon.src)
  for (const source of sources) {
    assert.ok(fs.existsSync(path.join(publicDir, source.replace('/bulgaro-vibe/', ''))), source)
  }
  assert.ok(manifest.icons.some(icon => icon.purpose === 'maskable'))
})

test('logo, app icon and favicon are custom SVG assets', () => {
  const logo = fs.readFileSync(path.join(publicDir, 'icons', 'logo.svg'), 'utf8')
  const icon = fs.readFileSync(path.join(publicDir, 'icons', 'icon.svg'), 'utf8')
  const favicon = fs.readFileSync(path.join(publicDir, 'favicon.svg'), 'utf8')

  assert.ok(logo.includes('Bulgaro'))
  assert.ok(logo.includes('linearGradient'))
  assert.ok(icon.includes('linearGradient'))
  assert.ok(icon.includes('Б'))
  assert.ok(favicon.includes('linearGradient'))
  assert.ok(fs.readFileSync(path.join(root, 'index.html'), 'utf8').includes('icons/icon-180.png'))
})
