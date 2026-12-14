import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The API's http profile already uses 5173 (Vite's default), so the web app runs on 3000
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, strictPort: true },
})
