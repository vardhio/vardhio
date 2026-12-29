import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    tailwindcss(),
    // The Cloudflare plugin is for the client/static build. The SSR bundle is only
    // used by scripts/prerender.mjs and must keep a stable output filename.
    ...(isSsrBuild ? [] : [cloudflare()]),
  ],
  ...(isSsrBuild
    ? {
        build: {
          rollupOptions: {
            output: { entryFileNames: 'entry-server.js' },
          },
        },
      }
    : {}),
}))
