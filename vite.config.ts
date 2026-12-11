import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/maggie_tseng_page_by_react/',
  plugins: [react()],
  define: {
    // Shown in the footer as "Last updated", so it never goes stale by hand.
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
})
