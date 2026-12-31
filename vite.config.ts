import staticAdapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      alias: { $lib: 'src/lib' },
      // GitHub Pages cannot route /play/3 to the app, least of all in a pull request preview, so
      // the route goes after the `#`. This also turns server rendering off, which could not know
      // the progress and the settings kept in localStorage.
      router: { type: 'hash' },
      paths: { base: (process.env.VITE_BASE_URL ?? '') as '' | `/${string}` },
      // The game has no server: it is a static single-page app and keeps the
      // progress in localStorage.
      adapter: staticAdapter({ fallback: 'index.html' }),
    }),
  ],
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
  },
  resolve: {
    alias: {
      // The package does not export its .dic file, which the /test page reads.
      'dictionary-cs': path.resolve(import.meta.dirname, 'node_modules/dictionary-cs'),
    },
    // Tests need Svelte's client runtime, not its server build.
    ...(process.env.VITEST ? { conditions: ['browser'] } : {}),
  },
  test: {
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
  },
})
