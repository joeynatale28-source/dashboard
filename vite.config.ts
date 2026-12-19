import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// UI-only build. No env vars, no proxies, no API calls.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
