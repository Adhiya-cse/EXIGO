import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  const config = { plugins: [react()], envPrefix: [] }
  if (command !== 'serve') return config

  const { VITE_API_BASE_URL } = loadEnv(mode, process.cwd(), 'VITE_API_BASE_URL')

  return {
    ...config,
    server: {
      proxy: {
        '/api/': {
          target: VITE_API_BASE_URL || 'http://127.0.0.1:5000',
          changeOrigin: true
        }
      }
    }
  }
})
