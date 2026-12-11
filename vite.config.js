import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH: GitHub Pages uchun repo nomi, masalan "/bilim-akademiyasi/".
// Workflow uni avtomatik beradi; lokal ishga tushirishda "/" ishlatiladi.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
