import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [reactRouter()],
  resolve: { tsconfigPaths: true }, // the ~/ imports come from tsconfig "paths"
  // `font` takes back the digits of one width, and the build's minifier writes `font` last: they get a rule of their own (`@media all`: so it doesn't join the two again)
  css: { postcss: { plugins: [{ postcssPlugin: 'digits', Rule(rule, { AtRule, Rule }) {
    const digits = rule.nodes.filter(n => n.type === 'decl' && n.prop === 'font-variant-numeric');
    if (digits.length && rule.some(n => n.type === 'decl' && n.prop === 'font')) rule.after(new AtRule({ name: 'media', params: 'all' }).append(new Rule({ selector: rule.selector }).append(digits)));
  } }] } },
  server: {
    port: 5173,
    watch: { ignored: ['**/build/**'] }, // a build writes thousands of files there, and the dev server hung reloading for each one
    // the Clash API only answers the live site's own pages, so in dev it's reached through here; Wavu Wank (Tekken players) doesn't let other sites read it
    proxy: { '/api/coc': { target: 'https://parchrome-coc.adriantulabut5747.workers.dev', changeOrigin: true }, '/api/tekken': { target: 'https://wank.wavu.wiki', changeOrigin: true, rewrite: p => p.replace('/api/tekken', '') } },
  },
  preview: { port: 4173 },
});
