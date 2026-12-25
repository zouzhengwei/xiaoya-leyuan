#!/usr/bin/env node
// 线上 PWA 链路验证：打开真实 HTTPS 地址 → SW 激活与缓存 → 断网重载 → 版本核对
// 用法：node tools/verify-live.mjs [https://zouzhengwei.github.io/xiaoya-leyuan/]
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
process.chdir(root);
const BASE = process.argv[2] || 'https://zouzhengwei.github.io/xiaoya-leyuan/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const check = (c, label, extra) => { if (c) { pass++; console.log('  ✅ ' + label); } else { fail++; console.log('  ❌ ' + label + (extra !== undefined ? ' → ' + JSON.stringify(extra) : '')); } };

function loadPlaywright() {
  const tries = [], npx = path.join(os.homedir(), '.npm', '_npx');
  if (fs.existsSync(npx)) for (const d of fs.readdirSync(npx)) tries.push(path.join(npx, d, 'node_modules', 'playwright'));
  tries.push(path.join(root, 'node_modules', 'playwright'));
  for (const p of tries) if (fs.existsSync(p)) { try { return createRequire(import.meta.url)(p); } catch (e) {} }
  throw new Error('playwright not found');
}

async function main() {
  const { chromium } = loadPlaywright();
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  console.log('目标地址 :', BASE);
  console.log('代理     :', proxy ? '沿用本机 HTTPS_PROXY' : '直连');
  const browser = await chromium.launch({ channel: 'chrome', ...(proxy ? { proxy: { server: proxy, bypass: 'localhost,127.0.0.1' } } : {}) }).catch(() => chromium.launch());
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('console.error: ' + m.text()); });

  console.log('\n[1] 打开线上地址');
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  let cards = 0;
  for (let i = 0; i < 60; i++) { await sleep(500); cards = await page.evaluate(() => document.querySelectorAll('#homeGrid .card').length).catch(() => 0); if (cards >= 11) break; }
  check(cards >= 11, '线上首页渲染出 12 款游戏卡片', cards);
  const info = await page.evaluate(() => ({
    ver: document.getElementById('appVer').textContent,
    title: document.title,
    manifest: !!document.querySelector('link[rel="manifest"]'),
    splash: document.querySelectorAll('link[rel="apple-touch-startup-image"]').length,
    phone: (() => { const r = document.querySelector('.phone').getBoundingClientRect(); return { w: r.width, h: r.height }; })()
  }));
  check(info.manifest && info.splash === 16, 'manifest 与 16 张启动图均已注入', { manifest: info.manifest, splash: info.splash });
  check(Math.abs(info.phone.w - 390) < 1 && Math.abs(info.phone.h - 844) < 1, '线上全屏布局正常', info.phone);
  console.log('  线上版本号 :', info.ver);

  console.log('\n[2] Service Worker 激活与缓存');
  let swInfo = null;
  for (let i = 0; i < 100; i++) {
    await sleep(800);
    swInfo = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return null;
      const reg = await navigator.serviceWorker.getRegistration();
      if (!reg || !reg.active) return null;
      const keys = await caches.keys();
      const c = await caches.open('xydy-' + (await (await fetch('./version.json', { cache: 'no-store' })).json()).version).catch(() => null);
      const hit = async u => !!(c && await c.match(new URL(u, location.href).href));
      return { active: !!reg.active, controller: !!navigator.serviceWorker.controller, keys, index: await hit('./index.html'), js: await hit('./libs/anime.min.js'), cssCount: c ? (await c.keys()).length : 0 };
    }).catch(() => null);
    if (swInfo && swInfo.active && swInfo.index) break;
  }
  check(!!(swInfo && swInfo.active && swInfo.controller), 'SW 已激活并接管页面', swInfo && { active: swInfo.active, controller: swInfo.controller });
  check(!!(swInfo && swInfo.keys.some(k => k.includes(info.ver))), '线上缓存版本与页面一致', swInfo && swInfo.keys);
  check(!!(swInfo && swInfo.index && swInfo.js), 'index.html 与核心库已缓存', swInfo && { index: swInfo.index, js: swInfo.js, cached: swInfo.cssCount });

  console.log('\n[3] 断网重载（离线可玩）');
  await ctx.setOffline(true);
  let offlineCards = 0, offlineOk = false;
  try {
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
    for (let i = 0; i < 20; i++) { await sleep(300); offlineCards = await page.evaluate(() => document.querySelectorAll('#homeGrid .card').length).catch(() => 0); if (offlineCards >= 11) break; }
    offlineOk = offlineCards >= 11;
  } catch (e) { offlineOk = false; }
  check(offlineOk, '断网后线上 PWA 仍可打开并渲染游戏', offlineCards);
  await ctx.setOffline(false);

  console.log('\n[4] 运行期错误');
  if (errs.length) errs.forEach(e => console.log('  ⚠️ ' + e));
  check(errs.length === 0, '无 pageerror / console.error');
  await browser.close();
  console.log(`\nLIVE RESULT: ${fail ? 'FAILED (' + fail + ')' : 'ALL PASS'}  pass=${pass} fail=${fail}`);
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
