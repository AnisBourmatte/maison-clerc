import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'node:path'

export default defineConfig({
  // BASE_PATH : sous-dossier de publication (ex. /maison-clerc/ sur GitHub Pages) ; racine par défaut.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
})
