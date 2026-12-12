// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'node',
    include: ['src/__tests__/**/*.test.ts'],
  },
})
