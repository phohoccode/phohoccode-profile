import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from "fs";
import path from "path";
import sitemap from "vite-plugin-sitemap";
import { VitePWA } from "vite-plugin-pwa";

function findFirstPdfInPublic(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return null;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = findFirstPdfInPublic(fullPath, baseDir);
      if (found) return found;
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) {
      return "/" + path.relative(baseDir, fullPath).replace(/\\/g, "/");
    }
  }
  return null;
}

// https://vite.dev/config/
export default defineConfig({
  define: {
    __CV_FILE_PATH__: JSON.stringify(
      findFirstPdfInPublic(path.resolve(__dirname, "public"))
    ),
  },
  plugins: [
    tailwindcss(),
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    sitemap({
      hostname: 'https://me.phodev.xyz'
    }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'images/header-logo.png',
        'images/profile.png',
        'icons/icon-192x192.png',
        'icons/icon-512x512.png',
      ],
      manifest: {
        name: 'phohoccode | Portfolio',
        short_name: 'phohoccode',
        description: 'Portfolio cá nhân của phohoccode — Lập trình viên Web (NestJS, Next.js, React, TypeScript).',
        theme_color: '#0c0a09',
        background_color: '#0c0a09',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        lang: 'vi',
        icons: [
          {
            src: '/icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff2}'],
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") }
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    allowedHosts: ['all']
  }
})
