import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  const config = { plugins: [react()], envPrefix: [] }

  if (command === 'serve' && process.env.NETLIFY_DEV !== 'true') {
    const localEnv = loadEnv(mode, process.cwd(), 'VITE_API_BASE_URL')
    config.server = {
      proxy: {
        '/api': { target: localEnv.VITE_API_BASE_URL || 'http://127.0.0.1:5000' }
      }
    }
  }

  return config
})
