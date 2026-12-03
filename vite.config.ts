import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const envBase = process.env.VITE_BASE_PATH
  const base = envBase
    ? `${envBase.replace(/\/+$/, '')}/`
    : command === 'build'
      ? './'
      : '/'

  return {
    base,
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    server: {
      port: 5173,
      host: true
    }
  }
})
