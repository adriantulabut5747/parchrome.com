// Serves build/client the way the static hosts do: /page -> page.html,
// /folder -> redirect to /folder/ -> folder/index.html, anything else -> 404.html.
// Usage: node scripts/serve.mjs [port]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve('build/client');
const port = Number(process.argv[2] || 4173);
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/') === '/' ? '' : (process.env.BASE_PATH || '').replace(/\/?$/, '/');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.wasm': 'application/wasm',
  '.data': 'text/x-script', '.txt': 'text/plain', '.xml': 'application/xml', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

function send(res, file, status = 200) {
  res.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch { rel = url.pathname; }
  // a build made with BASE_PATH=/parchrome.com/ is served under that path, as on GitHub Pages
  if (base) {
    if (rel === base.slice(0, -1)) { res.writeHead(301, { Location: base + url.search }); return res.end(); }
    if (!rel.startsWith(base)) { res.writeHead(404); return res.end(); }
    rel = rel.slice(base.length - 1);
  }
  const file = path.join(root, rel);
  if (!file.startsWith(root)) { res.writeHead(400); return res.end(); }
  const isFile = f => fs.existsSync(f) && fs.statSync(f).isFile();
  if (isFile(file)) return send(res, file);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!rel.endsWith('/')) { res.writeHead(301, { Location: (base ? base.slice(0, -1) : '') + rel + '/' + url.search }); return res.end(); }
    if (isFile(path.join(file, 'index.html'))) return send(res, path.join(file, 'index.html'));
  }
  if (isFile(file + '.html')) return send(res, file + '.html');
  send(res, path.join(root, '404.html'), 404);
}).listen(port, '127.0.0.1', () => console.log(`Serving build/client on http://127.0.0.1:${port}`));
