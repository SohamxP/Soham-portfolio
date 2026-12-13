import { defineConfig } from 'vite'
import { fallbackRatings } from './src/chessRatings.js'
import react from '@vitejs/plugin-react'
import { semanticColors, radius } from 'frappe-ui/tailwind/tokens'

// Resolve Frappe UI's theme at build time, keeping the browser bundle React-only.
function theme({ surface, ink, outline }) {
  return `
    --background: ${surface.base};
    --foreground: ${ink['gray-8']};
    --muted: ${ink['gray-6']};
    --border: ${outline['gray-2']};
    --soft: ${surface['gray-1']};
    --hover: ${surface['gray-2']};
    --tag: ${surface['gray-2']};
    --control-radius: ${radius[3]};
    --image-radius: ${radius[5]};`
}

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), {
    name: 'frappe-theme',
    enforce: 'pre',
    transform(css, id) {
      if (!id.endsWith('/src/index.css')) return
      return css.replace('@frappe-light;', theme(semanticColors.light))
        .replace('@frappe-dark;', theme(semanticColors.dark))
    },
  }, {
    name: 'preview-static-routes',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const [path, query] = req.url.split('?')
        // Static preview has no Netlify Functions runtime.
        if (path === '/.netlify/functions/chess-ratings') {
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(fallbackRatings))
          return
        }
        if (path !== '/now') {
          if (/^([/][a-z0-9-]+)+$/.test(path)) req.url = path + '/index.html' + (query ? '?' + query : '')
          return next()
        }
        res.writeHead(301, { Location: '/lately' }).end()
      })
    },
  }],
}))
