import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/REACT-TRABAJO-DE-CLASE/',
  plugins: [
    react(),
    tailwindcss()
  ],
})
