import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  appType: 'mpa',
  plugins: [
    vue(),
    tailwindcss(),
    {
      name: 'landing-page-rewrite',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/landing-page' || req.url?.startsWith('/landing-page?')) {
            req.url = req.url.replace('/landing-page', '/landing-page/')
          }
          next()
        })
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/landing-page' || req.url?.startsWith('/landing-page?')) {
            req.url = req.url.replace('/landing-page', '/landing-page/')
          }
          next()
        })
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        landingPage: fileURLToPath(
          new URL('./landing-page/index.html', import.meta.url),
        ),
      },
    },
  },
  test: {
    environment: 'node',
  },
})
