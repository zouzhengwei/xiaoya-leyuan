#!/usr/bin/env node
// PWA 端到端验证（无头 Chrome / Playwright）：布局、全屏、交互、备份、Service Worker 离线与更新
// 用法：先 node tools/build.mjs，再 node tools/verify.mjs
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn } from 'child_process';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
process.chdir(root);
const PORT = 4183;
const BASE = `http://localhost:${PORT}/`;
const SHOTS = 'verify-shots';

function loadPlaywright() {
  const tries = [];
  const npx = path.join(os.homedir(), '.npm', '_npx');
  if (fs.existsSync(npx)) for (const d of fs.readdirSync(npx)) tries.push(path.join(npx, d, 'node_modules', 'playwright'));
  tries.push(path.join(root, 'node_modules', 'playwright'));
  for (const p of tries) { if (fs.existsSync(p)) { try { return createRequire(import.meta.url)(p); } catch (e) {} } }
  throw new Error('playwright not found (npx --yes playwright --version)');
}

let pass = 0, fail = 0;
const check = (cond, label, extra) => { if (cond) { pass++; console.log('  ✅ ' + label); } else { fail++; console.log('  ❌ ' + label + (extra !== undefined ? ' → ' + JSON.stringify(extra) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  const { chromium } = loadPlaywright();
  fs.mkdirSync(SHOTS, { recursive: true });
  const version = JSON.parse(fs.readFileSync('dist/version.json', 'utf8')).version;

  const srv = spawn(process.execPath, ['tools/serve.mjs', 'dist', String(PORT)], { stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error('server start timeout')), 5000);
    srv.stdout.on('data', d => { if (String(d).includes('serving')) { clearTimeout(t); res(); } });
    srv.stderr.on('data', d => process.stderr.write(d));
  });

  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  const errors = [];
  const newPage = async (ctx, name) => {
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`[${name}] pageerror: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error') errors.push(`[${name}] console.error: ${m.text()}`); });
    page.on('requestfailed', r => { const et = (r.failure() && r.failure().errorText) || ''; if (r.resourceType() === 'document' && /ERR_ABORTED/.test(et)) return; if (!/audio|speech/i.test(r.url())) errors.push(`[${name}] requestfailed: ${r.url()} ${et}`); });
    return page;
  };

  /* ---------- A. iPhone 390×844 ---------- */
  console.log('\n[A] iPhone 390×844（全屏、交互、备份、SW 离线与更新）');
  const iphone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  const page = await newPage(iphone, 'iphone');
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(900);

  const m = await page.evaluate(() => {
    const box = s => { const el = document.querySelector(s); if (!el) return null; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { x: r.x, y: r.y, w: r.width, h: r.height, display: cs.display, bottom: r.bottom, right: r.right }; };
    return {
      vw: innerWidth, vh: innerHeight,
      phone: box('.phone'), title: box('.stage-title'), status: box('.status'), tabbar: box('.tabbar'),
      scrollW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth,
      cards: document.querySelectorAll('#homeGrid .card').length,
      ver: (document.getElementById('appVer') || {}).textContent,
      dpr: devicePixelRatio
    };
  });
  check(m.phone && Math.abs(m.phone.w - 390) < 1 && Math.abs(m.phone.h - 844) < 1, '手机外框已铺满视口（390×844）', m.phone);
  check(!m.title || m.title.display === 'none', '演示标题 .stage-title 已移除/隐藏', m.title && m.title.display);
  check(!m.status || m.status.display === 'none', '假状态栏 .status 已移除/隐藏', m.status && m.status.display);
  check(m.scrollW <= 390 && m.bodyW <= 390, '无横向溢出', { scrollW: m.scrollW, bodyW: m.bodyW });
  check(m.cards >= 11, '首页游戏卡片数量 ≥ 11', m.cards);
  check(m.tabbar && m.tabbar.bottom <= 845 && m.tabbar.bottom >= 840, '底部导航贴底且可见', m.tabbar && m.tabbar.bottom);
  await page.screenshot({ path: `${SHOTS}/home-390.png` });

  // 进入第一款游戏
  await page.click('#homeGrid .card');
  await page.waitForTimeout(700);
  const g = await page.evaluate(() => {
    const box = s => { const el = document.querySelector(s); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, bottom: r.bottom, right: r.right }; };
    return { show: document.getElementById('game').classList.contains('show'), title: document.getElementById('gTitle').textContent, stage: box('#stage'), actions: box('.big-actions'), vh: innerHeight, vw: innerWidth };
  });
  check(g.show, '点击卡片进入游戏', g.title);
  check(g.actions && g.actions.bottom <= g.vh + 1 && g.actions.bottom >= g.vh - 24, '游戏底部按钮在视口内', g.actions);
  check(g.stage && g.stage.h > 120, '游戏舞台高度正常', g.stage && g.stage.h);
  await page.screenshot({ path: `${SHOTS}/game-390.png` });
  await page.click('.gback');
  await page.waitForTimeout(400);
  check(await page.evaluate(() => !document.getElementById('game').classList.contains('show')), '返回按钮可回到首页');

  // 12 款游戏逐一启动（捕获运行期错误）
  const ids = await page.evaluate(() => GAMES.map(g => g.id));
  for (const id of ids) {
    await page.evaluate(id => launch(id), id);
    await sleep(550);
    const ok = await page.evaluate(() => document.getElementById('game').classList.contains('show'));
    check(ok, '游戏可启动：' + id);
    if (['animal', 'hanzi', 'song'].includes(id)) await page.screenshot({ path: `${SHOTS}/game-${id}-390.png` });
    await page.evaluate(() => closeGame());
    await sleep(220);
  }

  // 家长页：版本、备份导出
  await page.click('.tab[data-go="parent"]');
  await page.waitForTimeout(500);
  const pv = await page.evaluate(() => ({ ver: document.getElementById('appVer').textContent, mode: document.getElementById('appMode').textContent, hint: document.getElementById('installHint').textContent }));
  check(pv.ver === version, '家长页显示构建版本号', pv.ver + ' vs ' + version);
  check(/浏览器标签页|独立全屏/.test(pv.mode), '运行方式识别正常', pv.mode);
  await page.click('#bakExport');
  await page.waitForTimeout(300);
  const bak = await page.evaluate(() => ({ show: document.getElementById('bakMask').classList.contains('show'), text: document.getElementById('bakText').value }));
  check(bak.show && /^XYDY1\.[A-Za-z0-9+/=]+$/.test(bak.text), '导出备份码成功', bak.text.slice(0, 24) + '…');
  let decoded = null; try { decoded = JSON.parse(Buffer.from(bak.text.slice(6), 'base64').toString('utf8')); } catch (e) {}
  check(!!(decoded && decoded.save && decoded.save.profiles && Object.keys(decoded.save.profiles).length >= 1), '备份码可解码且含存档档案', decoded && Object.keys(decoded.save.profiles || {}).length);
  await page.screenshot({ path: `${SHOTS}/parent-390.png` });
  await page.click('#bakClose');
  await page.waitForTimeout(200);

  // 备份恢复：清空存档 → 重新加载（生成新档案）→ 粘贴备份码 → 过家长门 → 还原
  await page.addInitScript(() => { try { if (!sessionStorage.getItem('xydy_test_cleared')) { sessionStorage.setItem('xydy_test_cleared', '1'); localStorage.removeItem('xydy_save_v2'); } } catch (e) {} });
  await page.reload({ waitUntil: 'load' });
  await sleep(700);
  const freshActive = await page.evaluate(() => Save.data.active);
  await page.click('.tab[data-go="parent"]');
  await sleep(350);
  await page.click('#bakImport');
  await sleep(250);
  await page.fill('#bakText', bak.text);
  await page.click('#bakApply');
  await sleep(450);
  const gateQ = await page.evaluate(() => document.getElementById('gateQ').textContent);
  for (const n of gateQ.split('→').map(x => x.trim()).filter(Boolean)) { await page.click(`#gatePad .gate-key[data-n="${n}"]`); await sleep(70); }
  let restored = null;
  for (let i = 0; i < 14; i++) {
    await sleep(350);
    try { restored = await page.evaluate(() => ({ active: Save.data.active, ids: Object.keys(Save.data.profiles) })); if (restored && restored.active === decoded.save.active) break; } catch (e) {}
  }
  check(!!restored && restored.active === decoded.save.active && restored.active !== freshActive, '备份恢复：家长门验证后存档还原', { freshActive, restored });
  let cardsAfter = 0;
  for (let i = 0; i < 12; i++) { await sleep(300); try { cardsAfter = await page.evaluate(() => document.querySelectorAll('#homeGrid .card').length); } catch (e) {} if (cardsAfter >= 11) break; }
  check(cardsAfter >= 11, '恢复后首页正常渲染', cardsAfter);

  // Service Worker
  const sw = await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    await new Promise(r => setTimeout(r, 1200));
    const keys = await caches.keys();
    let cachedIndex = 0;
    try { const c = await caches.open(keys.find(k => k.startsWith('xydy-'))); cachedIndex = (await c.match(new URL('./index.html', location.href).href)) ? 1 : 0; } catch (e) {}
    return { active: !!reg.active, scope: reg.scope, keys, cachedIndex, controller: !!navigator.serviceWorker.controller };
  });
  check(sw.active && sw.controller, 'Service Worker 已激活并接管页面', { active: sw.active, controller: sw.controller });
  check(sw.keys.some(k => k.includes(version)) && sw.cachedIndex === 1, '当前版本缓存已建立（含 index.html）', sw.keys);

  // 离线重载
  await iphone.setOffline(true);
  let offlineOk = false, offlineCards = 0;
  try {
    await page.reload({ waitUntil: 'load', timeout: 15000 });
    await page.waitForTimeout(900);
    offlineCards = await page.evaluate(() => document.querySelectorAll('#homeGrid .card').length);
    offlineOk = offlineCards >= 11;
  } catch (e) { offlineOk = false; }
  check(offlineOk, '断网后仍可打开（离线缓存生效）', { offlineCards });
  await iphone.setOffline(false);

  /* ---------- 更新流程（模拟一次发版：改 index.html + sw.js 版本） ---------- */
  console.log('\n[A2] 模拟发版：推一次静态文件 → 重开自动更新');
  const idx0 = fs.readFileSync('dist/index.html', 'utf8');
  const sw0 = fs.readFileSync('dist/sw.js', 'utf8');
  fs.writeFileSync('dist/index.html', idx0.replace('<title>小芽乐园 · 2-3岁启蒙游戏</title>', '<title>小芽乐园 · 2-3岁启蒙游戏 · UPDATED</title>'));
  fs.writeFileSync('dist/sw.js', sw0.replace(/const VERSION = '([^']+)'/, "const VERSION = '$1-t1'"));
  let updated = false;
  try {
    await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r && r.update()));
    for (let i = 0; i < 20 && !updated; i++) { await sleep(400); updated = await page.title().then(t => t.includes('UPDATED')).catch(() => false); }
  } catch (e) {}
  check(updated, '新版本推送后页面自动刷新为最新版', updated);
  const keysAfter = await page.evaluate(() => caches.keys());
  check(keysAfter.length === 1 && keysAfter[0].includes('-t1'), '旧版本缓存已清理，仅保留新版本', keysAfter);
  fs.writeFileSync('dist/index.html', idx0);
  fs.writeFileSync('dist/sw.js', sw0);

  /* ---------- B. iPad 820×1180 ---------- */
  console.log('\n[B] iPad 820×1180（居中限宽列）');
  const ipad = await browser.newContext({ viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p2 = await newPage(ipad, 'ipad');
  await p2.goto(BASE, { waitUntil: 'load' });
  await p2.waitForTimeout(900);
  const m2 = await p2.evaluate(() => { const r = document.querySelector('.phone').getBoundingClientRect(); return { x: r.x, w: r.width, h: r.height, vw: innerWidth, vh: innerHeight, scrollW: document.documentElement.scrollWidth }; });
  check(Math.abs(m2.w - 560) < 1 && Math.abs(m2.x - (820 - 560) / 2) < 1, 'iPad 上为居中 560px 列', m2);
  check(m2.h >= 1179 && m2.scrollW <= 820, 'iPad 满高且无横向溢出', m2);
  await p2.screenshot({ path: `${SHOTS}/home-820.png` });

  /* ---------- C. iPhone SE 375×667 ---------- */
  console.log('\n[C] iPhone SE 375×667（小屏）');
  const se = await browser.newContext({ viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p3 = await newPage(se, 'se');
  await p3.goto(BASE, { waitUntil: 'load' });
  await p3.waitForTimeout(900);
  const m3 = await p3.evaluate(() => { const r = document.querySelector('.phone').getBoundingClientRect(); const t = document.querySelector('.tabbar').getBoundingClientRect(); return { w: r.width, h: r.height, tabBottom: t.bottom, scrollW: document.documentElement.scrollWidth, cards: document.querySelectorAll('#homeGrid .card').length }; });
  check(Math.abs(m3.w - 375) < 1 && Math.abs(m3.h - 667) < 1 && m3.scrollW <= 375, 'SE 小屏铺满且无溢出', m3);
  check(m3.tabBottom <= 668 && m3.cards >= 11, 'SE 底部导航与卡片正常', m3);
  await p3.screenshot({ path: `${SHOTS}/home-375.png` });

  /* ---------- D. 桌面 1280×800 ---------- */
  console.log('\n[D] 桌面 1280×800');
  const desk = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const p4 = await newPage(desk, 'desktop');
  await p4.goto(BASE, { waitUntil: 'load' });
  await p4.waitForTimeout(900);
  const m4 = await p4.evaluate(() => { const r = document.querySelector('.phone').getBoundingClientRect(); return { x: r.x, w: r.width, h: r.height }; });
  check(Math.abs(m4.w - 560) < 1 && Math.abs(m4.x - (1280 - 560) / 2) < 1, '桌面端居中 560px 列', m4);

  await browser.close();
  srv.kill();

  console.log('\n---- 运行期错误 ----');
  const real = errors.filter(e => !/favicon/i.test(e));
  if (real.length) real.forEach(e => console.log('  ⚠️ ' + e)); else console.log('  （无）');
  check(real.length === 0, '无 pageerror / console.error / 资源加载失败');

  console.log(`\nRESULT: ${fail ? 'FAILED (' + fail + ')' : 'ALL PASS'}  pass=${pass} fail=${fail}`);
  console.log('截图目录：' + path.join(root, SHOTS));
  process.exit(fail ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });
