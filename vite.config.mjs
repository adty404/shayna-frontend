import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  // owl.theme.default.css still has an old IE hack (*display)
  css: { lightningcss: { errorRecovery: true } },
  // Same port as vue-cli-service serve
  server: { port: 8080 }
})
