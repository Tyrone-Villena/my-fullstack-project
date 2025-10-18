import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // The port the Vite dev server will run on inside the container
    port: 3000, 
    // Set the proxy for API calls
    proxy: {
      '/api': {
        // This MUST match the service name in docker-compose.yml
        target: 'http://backend:5000', 
        changeOrigin: true,
        secure: false,
      }
    }
  }
})