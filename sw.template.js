/* 小芽乐园 Service Worker 模板 —— 由 tools/build.mjs 注入版本号与预缓存清单后生成 dist/sw.js，请勿手改产物 */
const VERSION = '__VERSION__';
const PRECACHE = __PRECACHE__;
const CACHE = 'xydy-' + VERSION;
const INDEX = new URL('./index.html', self.location.href).href;
const ROOT = new URL('./', self.location.href).href;

/* 安装：逐个缓存本版本静态资源；单个失败不阻断安装（弱网容错，未命中资源会在后续访问时按需回填） */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(PRECACHE.map(url => c.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
  );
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
