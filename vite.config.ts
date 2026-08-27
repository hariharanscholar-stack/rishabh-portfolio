import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/rishabh-portfolio/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 600,
  }
})
