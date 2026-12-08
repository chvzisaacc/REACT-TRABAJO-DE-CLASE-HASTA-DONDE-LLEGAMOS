import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/REACT-TRABAJO-DE-CLASE-HASTA-DONDE-LLEGAMOS/',
  plugins: [
    react(),
    tailwindcss()
  ],
})
