import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/bulgaro-vibe/',
  build: {
    outDir: 'dist'
  }
})
