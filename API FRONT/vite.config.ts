import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Importação correta do plugin

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), // Primeiro plugin
    tailwindcss(), // Segundo plugin, separado por vírgula
  ],
})