#!/usr/bin/env node
// 小芽乐园 回归校验：库存在 + 内联JS语法 + 样式自检 + 两端默认配置一致 + PWA 外壳/离线/资源引用完整
// 用法：node tools/regression.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
process.chdir(root);

const files = { mobile: 'index.html', admin: '小芽乐园-管理后台.html' };
let fail = 0;
const ok = m => console.log('✅ ' + m);
const bad = m => { console.log('❌ ' + m); fail++; };
const read = f => fs.readFileSync(f, 'utf8');

// 1) libs
['libs/anime.min.js', 'libs/interact.min.js', 'libs/hanzi-writer.min.js', 'libs/hanzi-data.js', 'libs/howler.min.js'].forEach(f =>
  fs.existsSync(f) ? ok(`lib present ${f} (${fs.statSync(f).size}B)`) : bad(`missing ${f}`));

// 2) inline JS syntax (skip <script src>)
const inlineScripts = html => {
  const out = []; const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi; let m;
  while ((m = re.exec(html))) out.push(m[1]); return out;
};
for (const [k, f] of Object.entries(files)) {
  const codes = inlineScripts(read(f));
  let err = null; for (const c of codes) { try { new Function(c); } catch (e) { err = e; break; } }
  err ? bad(`${k} syntax: ${err.message}`) : ok(`${k} inline JS syntax (${codes.length} block)`);
}
try { new Function(read('sw.template.js')); ok('sw.template.js syntax'); } catch (e) { bad('sw.template.js syntax: ' + e.message); }

// 3) 样式自检：配对元素必须有可见底色（曾漏写 background，导致「右侧颜色完全看不见」）
const cssOf = (src, sel) => {
  const i = src.indexOf(sel + '{');
  if (i < 0) return null;
  return src.slice(i, src.indexOf('}', i) + 1);
};
{
  const html = read(files.mobile);
  [['.citem.cbucket', 'background:var(--c)', '颜料桶底色'],
   ['.citem.cobj', 'linear-gradient', '小物件白底渐变']
  ].forEach(([sel, needle, label]) => {
    const rule = cssOf(html, sel);
    if (!rule) bad(`${label}: 找不到样式 ${sel}`);
    else if (rule.includes(needle)) ok(`${label} ${sel} 含 ${needle}`);
    else bad(`${label}: ${sel} 缺少 ${needle}`);
  });
  // 旧语义类 dot/bowl 已从配对元素移除；若复用，.citem.matched.dot 会在配对后“复活”并覆盖新样式
  /cls:'dot cobj'|cls:'bowl cbucket'/.test(html)
    ? bad('颜色配对仍复用旧类 dot/bowl（配对后会覆盖新样式）')
    : ok('颜色配对未复用旧类 dot/bowl');
}

// 4) default config parity（移动端 DEFAULT_CFG ↔ 管理端 DEFAULT_SEED）
function grab(src, marker) {
  const i = src.indexOf(marker); const s = src.indexOf('{', i);
  let d = 0, end = -1, q = false, es = false;
  for (let k = s; k < src.length; k++) {
    const c = src[k];
    if (q) { if (es) es = false; else if (c === '\\') es = true; else if (c === '"') q = false; continue; }
    if (c === '"') { q = true; continue; }
    if (c === '{') d++; else if (c === '}') { d--; if (d === 0) { end = k; break; } }
  }
  return new Function('return (' + src.slice(s, end + 1) + ')')();
}
function diff(a, b, p = '') {
  const o = []; const ta = Array.isArray(a) ? 'a' : typeof a, tb = Array.isArray(b) ? 'a' : typeof b;
  if (ta !== tb) { o.push(p); return o; }
  if (ta === 'a') { if (a.length !== b.length) o.push(p + ':len'); for (let i = 0; i < Math.max(a.length, b.length); i++) o.push(...diff(a[i], b[i], p + '[' + i + ']')); return o; }
  if (ta === 'object') { for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { if (!(k in a) || !(k in b)) o.push(p + '.' + k); else o.push(...diff(a[k], b[k], p + '.' + k)); } return o; }
  if (a !== b) o.push(p); return o;
}
try {
  const A = grab(read(files.mobile), 'const DEFAULT_CFG=');
  const B = grab(read(files.admin), 'const DEFAULT_SEED=');
  const d = diff(A, B);
  d.length ? bad(`default parity diff=${d.length} e.g. ${d.slice(0, 3).join(',')}`) : ok('default config parity (0 diff)');
} catch (e) { bad('default parity: ' + e.message); }

// 5) PWA 外壳
const html = read('index.html');
const has = (re, label) => (re.test(html) ? ok(label) : bad('missing ' + label));
has(/<meta name="viewport"[^>]*viewport-fit=cover/, 'viewport-fit=cover');
has(/<link rel="manifest" href="manifest\.webmanifest">/, 'manifest link');
has(/<meta name="apple-mobile-web-app-capable" content="yes">/, 'apple-mobile-web-app-capable');
has(/<meta name="apple-mobile-web-app-status-bar-style" content="default">/, 'apple status bar style');
has(/<link rel="apple-touch-icon"[^>]*href="icons\/apple-touch-icon\.png"/, 'apple-touch-icon');
has(/<meta name="theme-color"/, 'theme-color');
has(/<!--XYDY_SPLASH-->/, 'splash placeholder');
has(/id="xydy-pwa"/, 'PWA fullscreen css block');
has(/id="pwaToast"/, 'update toast element');
has(/id="bakMask"/, 'backup modal');
has(/id="askMask"/, 'ask modal');
has(/id="appVer"/, 'app version element');
has(/navigator\.serviceWorker\.register\('\.\/sw\.js'/, 'SW registration');
has(/const APP_VERSION='dev';\/\*__APP_VERSION__\*\//, 'version token');

try {
  const mf = JSON.parse(read('manifest.webmanifest'));
  const need = ['name', 'short_name', 'start_url', 'display', 'icons'];
  const miss = need.filter(k => !mf[k]);
  miss.length ? bad('manifest missing ' + miss.join(',')) : ok('manifest.webmanifest valid');
  if (mf.display !== 'standalone') bad('manifest display != standalone');
  const iconBad = (mf.icons || []).filter(i => !fs.existsSync(i.src));
  iconBad.length ? bad('manifest icons missing: ' + iconBad.map(i => i.src).join(',')) : ok('manifest icons exist (' + mf.icons.length + ')');
} catch (e) { bad('manifest.webmanifest: ' + e.message); }

if (fs.existsSync('splash/links.html')) {
  const links = read('splash/links.html').split('\n').filter(l => l.includes('apple-touch-startup-image'));
  const miss = links.map(l => (l.match(/href="([^"]+)"/) || [])[1]).filter(h => !h || !fs.existsSync(h));
  (links.length >= 10 && !miss.length) ? ok(`iOS splash links (${links.length}, files exist)`) : bad(`splash links broken: count=${links.length} missing=${miss.join(',')}`);
} else bad('missing splash/links.html (run tools/gen-icons.mjs)');

if (/__VERSION__/.test(read('sw.template.js')) && /__PRECACHE__/.test(read('sw.template.js'))) ok('sw.template.js placeholders'); else bad('sw.template.js placeholders missing');

// 6) 零外链：不允许任何外部 http(s) 资源（SVG 命名空间除外）
const urls = [...html.matchAll(/https?:\/\/[^\s"'<>)]+/g)].map(m => m[0]).filter(u => !/^http:\/\/www\.w3\.org\//.test(u));
urls.length ? bad('external urls in index.html: ' + [...new Set(urls)].slice(0, 5).join(', ')) : ok('zero external URLs in index.html');
/commons\.wikimedia\.org|AN_AUDIO_BASE/.test(html) ? bad('remote animal audio base still present') : ok('animal audio local-only (no wikimedia base)');

// 7) 本地资源引用全部存在
const refs = new Set();
for (const m of html.matchAll(/(?:assets|libs|icons|splash)\/[A-Za-z0-9_\-./]+\.(?:mp3|svg|png|js|css|json|webmanifest|html)/g)) refs.add(m[0]);
const missing = [...refs].filter(r => !fs.existsSync(r));
missing.length ? bad('missing local assets: ' + missing.slice(0, 8).join(', ')) : ok(`local asset refs exist (${refs.size} unique)`);

// 8) 固定引导语本地音频齐全（CLIPS 中 assets/audio/phrases/*.mp3）
const phrases = [...html.matchAll(/assets\/audio\/phrases\/([a-z_]+\.mp3)/g)].map(m => m[1]);
const missPhrase = [...new Set(phrases)].filter(f => !fs.existsSync('assets/audio/phrases/' + f));
(missPhrase.length ? bad('missing phrase clips: ' + missPhrase.join(',')) : ok(`phrase clips present (${new Set(phrases).size})`));

console.log('\n' + (fail ? ('RESULT: FAILED (' + fail + ')') : 'RESULT: ALL PASS'));
process.exit(fail ? 1 : 0);
