import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about.html'),
        founder: resolve(import.meta.dirname, 'founder.html'),
        internship: resolve(import.meta.dirname, 'internship-program.html'),
        research: resolve(import.meta.dirname, 'research-influencers.html'),
        contact: resolve(import.meta.dirname, 'contact.html'),
      },
    },
  },
})
