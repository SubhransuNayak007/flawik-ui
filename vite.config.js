// perf: vendor chunk splitting for three.js and framer-motion to eliminate blocking main thread
import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seo } from './scripts/vite-seo.mjs'
import { clips } from './scripts/vite-clips.mjs'
import { sources } from './scripts/vite-sources.mjs'

const hasR2 = Boolean(
  process.env.R2_ACCOUNT_ID &&
  process.env.R2_ACCESS_KEY_ID &&
  process.env.R2_SECRET_ACCESS_KEY &&
  process.env.R2_BUCKET
)

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  // Only request /clips/gallery/* when R2 is configured for production or
  // local recorded clips exist on disk. Prevents 503/404 console floods when
  // deploying without R2 credentials while keeping live-component fallbacks.
  const hasGalleryClips =
    command === 'serve'
      ? existsSync('clips/gallery')
      : hasR2 || existsSync('public/clips/gallery')

  return {
    define: {
      __FLAWIK_GALLERY_CLIPS__: JSON.stringify(hasGalleryClips),
    },
    plugins: [
      react(),
      tailwindcss(),
      seo(),
      clips(),
      sources(),
    ],
    optimizeDeps: {
      entries: ['index.html'],
      include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'lucide-react'],
    },
    server: {
      watch: {
        ignored: [
          '**/vendor-sources/**',
          '**/icons-d2/**',
          '**/public/icons-data/**',
          '**/dist/**',
          '**/registry/**',
          '**/cli/**',
          '**/mcp/**',
        ],
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-three': ['three'],
            'vendor-motion': ['framer-motion'],
          },
        },
      },
      chunkSizeWarningLimit: 650,
    },
  }
})
