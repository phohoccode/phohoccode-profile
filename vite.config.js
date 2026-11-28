import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from "fs";
import path from "path";
import sitemap from "vite-plugin-sitemap";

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
      hostname: 'https://sajincl-porfolio.vercel.app'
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
