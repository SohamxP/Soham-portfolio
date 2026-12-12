import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), {
    name: 'preview-static-routes',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const [path, query] = req.url.split('?')
        if (path !== '/now') {
          if (/^([/][a-z0-9-]+)+$/.test(path)) req.url = path + '/index.html' + (query ? '?' + query : '')
          return next()
        }
        res.writeHead(301, { Location: '/lately' }).end()
      })
    },
  }],
}))
