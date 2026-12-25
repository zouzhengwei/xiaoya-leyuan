#!/usr/bin/env node
// 生成 PWA 图标与 iOS 启动图（依赖本机 Playwright/Chromium 与 macOS sips）
// 用法：node tools/gen-icons.mjs
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
process.chdir(root);

function loadPlaywright() {
  const tries = [];
  const npx = path.join(os.homedir(), '.npm', '_npx');
  if (fs.existsSync(npx)) {
    for (const d of fs.readdirSync(npx)) tries.push(path.join(npx, d, 'node_modules', 'playwright'));
  }
  tries.push(path.join(root, 'node_modules', 'playwright'));
  for (const p of tries) {
    if (fs.existsSync(p)) { try { return createRequire(import.meta.url)(p); } catch (e) {} }
  }
  throw new Error('未找到 playwright，可先执行：npx --yes playwright --version');
}

const SPLASH = [
  { w: 1320, h: 2868, dw: 440, dh: 956, dpr: 3 },
  { w: 1206, h: 2622, dw: 402, dh: 874, dpr: 3 },
  { w: 1290, h: 2796, dw: 430, dh: 932, dpr: 3 },
  { w: 1179, h: 2556, dw: 393, dh: 852, dpr: 3 },
  { w: 1284, h: 2778, dw: 428, dh: 926, dpr: 3 },
  { w: 1170, h: 2532, dw: 390, dh: 844, dpr: 3 },
  { w: 1242, h: 2688, dw: 414, dh: 896, dpr: 3 },
  { w: 1125, h: 2436, dw: 375, dh: 812, dpr: 3 },
  { w: 828, h: 1792, dw: 414, dh: 896, dpr: 2 },
  { w: 750, h: 1334, dw: 375, dh: 667, dpr: 2 },
  { w: 2048, h: 2732, dw: 1024, dh: 1366, dpr: 2 },
  { w: 1668, h: 2388, dw: 834, dh: 1194, dpr: 2 },
  { w: 1640, h: 2360, dw: 820, dh: 1180, dpr: 2 },
  { w: 1620, h: 2160, dw: 810, dh: 1080, dpr: 2 },
  { w: 1536, h: 2048, dw: 768, dh: 1024, dpr: 2 },
  { w: 1488, h: 2266, dw: 744, dh: 1133, dpr: 2 }
];

const kb = f => (fs.statSync(f).size / 1024).toFixed(1) + ' KB';

async function main() {
  const { chromium } = loadPlaywright();
  fs.mkdirSync('icons', { recursive: true });
  fs.mkdirSync('splash', { recursive: true });

  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(root, 'tools/icon.html')).href);
  await page.waitForTimeout(150);
  await page.screenshot({ path: 'icons/icon-1024.png' });
  console.log('icons/icon-1024.png', kb('icons/icon-1024.png'));

  const rp = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
  await rp.goto(pathToFileURL(path.join(root, 'tools/icon-round.html')).href);
  await rp.waitForTimeout(150);
  await rp.screenshot({ path: 'icons/icon-round-512.png', omitBackground: true });
  console.log('icons/icon-round-512.png', kb('icons/icon-round-512.png'));

  for (const [size, name] of [[512, 'icon-512.png'], [192, 'icon-192.png'], [180, 'apple-touch-icon.png']]) {
    execFileSync('sips', ['-z', String(size), String(size), 'icons/icon-1024.png', '--out', 'icons/' + name], { stdio: 'ignore' });
    console.log('icons/' + name, kb('icons/' + name));
  }

  const sp = await browser.newPage({ viewport: { width: 1179, height: 2556 }, deviceScaleFactor: 1 });
  await sp.goto(pathToFileURL(path.join(root, 'tools/splash.html')).href);
  await sp.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
  const links = [];
  for (const s of SPLASH) {
    await sp.setViewportSize({ width: s.w, height: s.h });
    await sp.waitForTimeout(60);
    const file = `splash-${s.w}x${s.h}.png`;
    await sp.screenshot({ path: 'splash/' + file });
    links.push(`<link rel="apple-touch-startup-image" href="splash/${file}" media="(device-width: ${s.dw}px) and (device-height: ${s.dh}px) and (-webkit-device-pixel-ratio: ${s.dpr}) and (orientation: portrait)">`);
  }
  console.log('splash images:', SPLASH.length, 'total', (SPLASH.reduce((n, s) => n + fs.statSync(`splash/splash-${s.w}x${s.h}.png`).size, 0) / 1024).toFixed(1) + ' KB');
  fs.writeFileSync('splash/links.html', links.join('\n') + '\n');
  console.log('splash/links.html written');
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });
