import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// UI-only build. No env vars, no proxies, no API calls.
// base './' keeps every asset path relative, so dist/ works under the
// GitHub Pages subpath (/dashboard/) or any other folder.
export default defineConfig({
  base: './',
  plugins: [react()],
})
