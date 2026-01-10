import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: '0.0.0.0', // Allows access from your local network
    port: 5173,
    proxy: {
      // This only works during 'npm run dev' (Local development)
      '/api': {
        target: 'https://fit-track-1pd0.onrender.com',
        changeOrigin: true,
        secure: true, // Set to true since Render uses HTTPS
      },
    },
  },
  // Adding build options to ensure Vercel handles the folder structure correctly
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  }
})