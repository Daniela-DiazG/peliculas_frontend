import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const backendURL = env.VITE_API_URL || 'http://localhost:3000'

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/generos': backendURL,
        '/directores': backendURL,
        '/productoras': backendURL,
        '/tipos': backendURL,
        '/media': backendURL,
      }
    }
  }
})