#!/usr/bin/env node
// 构建 PWA 产物到 dist/：注入版本号与 iOS 启动图链接、生成版本化 sw.js 与预缓存清单
// 用法：node tools/build.mjs
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
process.chdir(root);

const DIST = 'dist';
const COPY_FILES = ['index.html', 'manifest.webmanifest', '_headers'];
const COPY_DIRS = ['libs', 'assets', 'icons', 'splash'];
/* 不进 Service Worker 预缓存的文件（仍会随包发布） */
const NOT_PRECACHED = new Set(['sw.js', '_headers', 'version.json', 'icons/icon-1024.png', 'icons/icon-round-512.png']);
const isNotPrecached = rel => NOT_PRECACHED.has(rel) || rel.startsWith('splash/') || rel.startsWith('.');

const walk = (dir, base = '') => {
  let out = [];
  for (const name of fs.readdirSync(dir).sort()) {
    if (name.startsWith('.')) continue;
    const abs = path.join(dir, name), rel = base ? base + '/' + name : name;
    if (fs.statSync(abs).isDirectory()) out = out.concat(walk(abs, rel));
    else out.push(rel);
  }
  return out;
};

/* 1) 回归校验：不过就中止构建 */
execFileSync(process.execPath, ['tools/regression.mjs'], { stdio: 'inherit' });

/* 2) 清理并拷贝 */
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
for (const f of COPY_FILES) fs.copyFileSync(f, path.join(DIST, f));
for (const d of COPY_DIRS) fs.cpSync(d, path.join(DIST, d), { recursive: true });

/* 3) 注入 iOS 启动图链接 */
let html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('<!--XYDY_SPLASH-->')) throw new Error('index.html 缺少 <!--XYDY_SPLASH--> 占位');
const links = fs.existsSync('splash/links.html') ? fs.readFileSync('splash/links.html', 'utf8').trim() : '';
html = html.replace('<!--XYDY_SPLASH-->', links);

/* 4) 预缓存清单 + 版本号（内容哈希） */
const all = walk(DIST);
const precache = all.filter(rel => rel === 'index.html' || !isNotPrecached(rel)).map(rel => './' + rel);
const h = crypto.createHash('sha1');
h.update(html);
h.update(fs.readFileSync('sw.template.js', 'utf8')); // SW 逻辑变化也要触发版本更新
for (const rel of precache) {
  if (rel === './index.html') continue;
  h.update(rel);
  h.update(fs.readFileSync(path.join(DIST, rel)));
}
const now = new Date();
const pad = n => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
const version = `v${stamp}-${h.digest('hex').slice(0, 8)}`;

/* 5) 注入版本号 → 写 index.html */
const TOKEN = "'dev';/*__APP_VERSION__*/";
if (!html.includes(TOKEN)) throw new Error('index.html 缺少版本占位 ' + TOKEN);
html = html.replace(TOKEN, JSON.stringify(version));
fs.writeFileSync(path.join(DIST, 'index.html'), html);

/* 6) 生成 sw.js 与 version.json */
let sw = fs.readFileSync('sw.template.js', 'utf8');
if (!sw.includes('__VERSION__') || !sw.includes('__PRECACHE__')) throw new Error('sw.template.js 缺少占位符');
sw = sw.replace('__VERSION__', version).replace('__PRECACHE__', JSON.stringify(precache, null, 2));
fs.writeFileSync(path.join(DIST, 'sw.js'), sw);
fs.writeFileSync(path.join(DIST, 'version.json'), JSON.stringify({ version, builtAt: now.toISOString(), precache: precache.length }, null, 2) + '\n');

/* 7) 汇报 */
const total = walk(DIST).reduce((n, rel) => n + fs.statSync(path.join(DIST, rel)).size, 0);
console.log('\n================ 构建完成 ================');
console.log('版本号   :', version);
console.log('预缓存   :', precache.length, '个文件');
console.log('产物目录 :', path.join(root, DIST), '(' + (total / 1024 / 1024).toFixed(2) + ' MB)');
console.log('本地预览 : node tools/serve.mjs dist 4173  →  http://localhost:4173/');
console.log('==========================================\n');
