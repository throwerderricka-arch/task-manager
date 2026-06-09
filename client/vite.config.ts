import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    /**
     * Proxy: when the React app calls /api/..., Vite forwards it to the
     * Express server on port 3001. This avoids CORS issues during development.
     */
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
