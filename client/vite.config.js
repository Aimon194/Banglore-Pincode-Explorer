import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// simple vite config, added proxy so I don't have to write full backend URL everywhere
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
})
