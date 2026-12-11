// After the build: today's addresses have no trailing slash (/valorant/agents),
// but the build writes each page as a folder (valorant/agents/index.html).
// Moving it to valorant/agents.html lets static hosts (GitHub Pages, Netlify)
// serve the address as it is, without a redirect to /valorant/agents/.
// The folder is removed when nothing else is in it.
import fs from 'node:fs';
import path from 'node:path';

const client = path.resolve('build/client');
const pages = JSON.parse(fs.readFileSync('app/legacy/pages.json', 'utf8'));
let n = 0;
for (const p of pages) {
  if (p.path.endsWith('/')) continue;
  const from = path.join(client, p.path, 'index.html');
  if (!fs.existsSync(from)) continue;
  fs.renameSync(from, path.join(client, p.path + '.html'));
  const dir = path.dirname(from);
  if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
  n++;
}
// Not-found page for static hosts: the app shell shows its own message.
const fallback = path.join(client, '__spa-fallback.html');
if (fs.existsSync(fallback)) fs.copyFileSync(fallback, path.join(client, '404.html'));
console.log(`after-build: ${n} pages written as <address>.html, 404.html added`);
