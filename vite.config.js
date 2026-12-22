import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Local dev only: forward /api/... to the Node backend, like nginx does on the server.
    // /api/login -> http://localhost:3000/login
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        ws: true, // also forward websocket (socket.io) connections
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
