import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [reactRouter()],
  resolve: { tsconfigPaths: true }, // the ~/ imports come from tsconfig "paths"
  server: {
    port: 5173,
    watch: { ignored: ['**/build/**'] }, // a build writes thousands of files there, and the dev server hung reloading for each one
    // the Clash API only answers the live site's own pages, so in dev it's reached through here
    proxy: { '/api/coc': { target: 'https://parchrome-coc.adriantulabut5747.workers.dev', changeOrigin: true } },
  },
  preview: { port: 4173 },
});
