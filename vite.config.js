import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, resolve, sep } from 'node:path'

async function listFiles(directory, root = directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(entries.map(async entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? listFiles(path, root) : relative(root, path)
  }))
  return files.flat()
}

function precacheServiceWorker() {
  let base = '/'
  return {
    name: 'bulgaro-precache-service-worker',
    apply: 'build',
    configResolved(config) {
      base = config.base.endsWith('/') ? config.base : `${config.base}/`
    },
    async closeBundle() {
      const outDir = resolve('dist')
      const files = await listFiles(outDir)
      const urls = files
        .filter(file => file !== 'sw.js')
        .map(file => `${base}${file.split(sep).join('/')}`)
      if (!urls.includes(base)) urls.push(base)

      const swPath = join(outDir, 'sw.js')
      const source = await readFile(swPath, 'utf8')
      const marker = 'const PRECACHE_URLS = [APP_SHELL]'
      if (!source.includes(marker)) throw new Error('Service worker precache marker is missing')
      const manifest = JSON.stringify(urls)
      await writeFile(swPath, source.replace(marker, `const PRECACHE_URLS = [...new Set([APP_SHELL, ...${manifest}].map(url => new URL(url, APP_SHELL).href))]`))
    }
  }
}

export default defineConfig({
  plugins: [vue(), precacheServiceWorker()],
  base: '/bulgaro-vibe/',
  build: {
    outDir: 'dist'
  }
})
