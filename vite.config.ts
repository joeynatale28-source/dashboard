import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// UI-only build. No env vars, no proxies, no API calls.
// base './' makes every asset path relative, so dist/ works from any folder:
// a GitHub Pages subpath (/dashboard/), a custom domain root, or opened locally.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
