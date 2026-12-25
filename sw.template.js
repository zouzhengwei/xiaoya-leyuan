/* 小芽乐园 Service Worker 模板 —— 由 tools/build.mjs 注入版本号与预缓存清单后生成 dist/sw.js，请勿手改产物 */
const VERSION = '__VERSION__';
const PRECACHE = __PRECACHE__;
const CACHE = 'xydy-' + VERSION;
const INDEX = new URL('./index.html', self.location.href).href;
const ROOT = new URL('./', self.location.href).href;

/* 安装：先缓存核心资源（页面/清单/本地库/图标/常用音频）并立即接管；
   其余资源后台尽力预热，失败不阻断激活，后续访问由 fetch 处理器按需回填。弱网下不会长时间卡在安装中。 */
const CORE = PRECACHE.filter(u =>
  /\/(index\.html|manifest\.webmanifest|libs\/|icons\/icon-192\.png|icons\/apple-touch-icon\.png)/.test(u) ||
  /assets\/audio\/(praise1|win1|hello|try)\.mp3/.test(u)
);
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(CORE.map(url => c.add(url).catch(() => null)));
    await self.skipWaiting();
    Promise.all(PRECACHE.filter(u => CORE.indexOf(u) < 0).map(url => c.add(url).catch(() => null))).catch(() => {});
  })());
});

/* 激活：清掉旧版本缓存，立即接管页面 */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.indexOf('xydy-') === 0 && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* 抓取：
   - 页面导航：网络优先（重开即最新），断网回退缓存 index.html
   - 静态资源：缓存优先（同版本缓存名，发版即整体换新），未命中回源并回填 */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const cp = res.clone();
          caches.open(CACHE).then(c => c.put(INDEX, cp));
        }
        return res;
      }).catch(() =>
        caches.match(INDEX, { ignoreSearch: true })
          .then(r => r || caches.match(ROOT, { ignoreSearch: true }))
          .then(r => r || new Response('当前离线，请联网后再打开一次小芽乐园。', { status: 503, headers: { 'Content-Type': 'text/plain;charset=utf-8' } }))
      )
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') {
        const cp = res.clone();
        caches.open(CACHE).then(c => c.put(req, cp));
      }
      return res;
    }))
  );
});
