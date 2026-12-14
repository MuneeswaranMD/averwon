import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev only: another project served on the same localhost port can leave a
// service worker behind that keeps answering with stale files. The browser
// re-checks /sw.js on each visit, so serving this one removes the old worker.
const removeStaleServiceWorker = {
  name: 'remove-stale-service-worker',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/sw.js', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript')
      res.setHeader('Cache-Control', 'no-store')
      res.end(`
        self.addEventListener('install', () => self.skipWaiting())
        self.addEventListener('activate', (event) => event.waitUntil((async () => {
          for (const key of await caches.keys()) await caches.delete(key)
          await self.registration.unregister()
          for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url)
        })()))
      `)
    })
  },
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), removeStaleServiceWorker],
  esbuild: {
    drop: ['console', 'debugger'],
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
    rollupOptions: {
      // Chunk splitting is for the browser only, not the build-time renderer
      output: isSsrBuild ? {} : {
        manualChunks(id) {
          // Core React runtime — tiny, always needed
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/react-router-dom/') || id.includes('node_modules/scheduler/')) {
            return 'vendor-react';
          }
          // Framer Motion — used on public pages but large, split out
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          // Lucide icons — used everywhere, moderate size
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          // Firebase — only used in employee portal
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
            return 'vendor-firebase';
          }
          // Chart.js — only used in employee portal
          if (id.includes('node_modules/chart.js') || id.includes('node_modules/react-chartjs-2')) {
            return 'vendor-charts';
          }
          // Swiper — used in some pages
          if (id.includes('node_modules/swiper')) {
            return 'vendor-swiper';
          }
          // Employee portal source files — only loaded on /employee routes
          if (id.includes('/src/employee/')) {
            return 'employee-portal';
          }
          // Remaining node_modules
          if (id.includes('node_modules/')) {
            return 'vendor-misc';
          }
        },
      },
    },
  },
  // Always load a single copy of React, and pre-bundle every client dependency
  // at startup so Vite doesn't re-bundle mid-session (which leaves open tabs
  // mixing old and new chunks: "Invalid hook call").
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    include: [
      'react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime',
      'react-router-dom', 'framer-motion', 'lucide-react', 'swiper/react', 'swiper/modules',
      'chart.js', 'react-chartjs-2', '@emailjs/browser',
    ],
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
}))
