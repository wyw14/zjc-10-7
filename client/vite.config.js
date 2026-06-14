import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5207,
    proxy: {
      '/api': {
        target: 'http://localhost:3107',
        changeOrigin: true
      }
    }
  }
})
