#!/usr/bin/env node
// 零依赖静态服务器：本地预览 / 无头浏览器验证用
// 用法：node tools/serve.mjs [dir=dist] [port=4173]    （HOST=0.0.0.0 可让局域网设备访问）
import http from 'http';
import fs from 'fs';
import path from 'path';
import os from 'os';

const dir = path.resolve(process.argv[2] || 'dist');
const port = Number(process.env.PORT || process.argv[3] || 4173);
const host = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg',
  '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(dir, p);
    if (!file.startsWith(dir)) { res.writeHead(403).end('forbidden'); return; }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 ' + p); return; }
    const ext = path.extname(file).toLowerCase();
    const noCache = ['.html', '.webmanifest', '.json'].includes(ext) || path.basename(file) === 'sw.js';
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': noCache ? 'no-cache, max-age=0, must-revalidate' : 'public, max-age=0',
      'Service-Worker-Allowed': '/'
    });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    res.writeHead(500).end('error');
  }
});
server.listen(port, host, () => {
  console.log(`serving ${dir} → http://localhost:${port}/`);
  if (host === '0.0.0.0') {
    for (const list of Object.values(os.networkInterfaces())) for (const n of list || []) if (n.family === 'IPv4' && !n.internal) console.log('  LAN:', 'http://' + n.address + ':' + port + '/  (手机浏览器预览用；安装 PWA 需 HTTPS)');
  }
});
