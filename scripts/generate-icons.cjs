const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')

async function main() {
  const browser = await chromium.launch()
  const root = path.join(__dirname, '..', 'public', 'icons')
  const jobs = [
    ['icon.svg', 'icon-180.png', 180],
    ['icon.svg', 'icon-192.png', 192],
    ['icon.svg', 'icon-512.png', 512],
    ['icon-maskable.svg', 'icon-maskable-512.png', 512]
  ]

  for (const [source, destination, size] of jobs) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 })
    const svg = fs.readFileSync(path.join(root, source), 'utf8')
    await page.setContent(`<style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}svg{display:block;width:100%;height:100%}</style>${svg}`)
    await page.screenshot({ path: path.join(root, destination), omitBackground: true })
    await page.close()
  }

  await browser.close()
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
