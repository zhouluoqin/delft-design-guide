import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  publicDir: false,
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
  plugins: [
    react(),
    {
      name: 'source-entry',
      // Opening the repository root without Vite falls through to docs/index.html.
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(
            /<meta http-equiv="refresh"[^>]+>/,
            '<link rel="icon" type="image/svg+xml" href="./luka.svg" />\n    <script type="module" src="./src/main.tsx"></script>',
          )
        },
      },
    },
    {
      name: 'offline-entry',
      apply: 'build',
      // A classic script works even when index.html is opened directly via file://.
      transformIndexHtml(html) {
        return html.replace('type="module"', 'defer').replaceAll(' crossorigin', '')
      },
    },
  ],
  build: {
    outDir: 'docs',
    // docs/images holds the one authoritative copy of each illustration.
    emptyOutDir: false,
    modulePreload: false,
    cssCodeSplit: false,
    // Includes the full text so file:// needs no JSON request or extra chunks.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/guide.js',
        assetFileNames: (asset) =>
          asset.names[0]?.endsWith('.woff2') ? 'assets/fonts/[name][extname]' : 'assets/[name][extname]',
      },
    },
  },
})
