/* 离线功能 Offline support
   - 网页和资料：先上网拿最新的，没网络就用存在手机里的
   - 地图、程式库、字体：存过就直接用
   - 投票、分账、大家标的（Supabase）和网上搜索：一定要网络，不存
   一般不用改这个文件。 */
const APP = 'gz-app-v36', LIBS = 'gz-libs-v1', MAP = 'gz-map-v1';
const APP_FILES = ['./', 'index.html', 'config.js', 'trip-data.js', 'meals-data.js', 'explore-data.js', 'supabase-2.120.1.js', 'leaflet-1.9.4.js', 'leaflet-1.9.4.css', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const LIB_FILES = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css',
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js',
  'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'
];
const LIB_HOSTS = ['unpkg.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const MAP_HOSTS = ['tiles.openfreemap.org', 'tile.openstreetmap.org', 'is.autonavi.com'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const a = await caches.open(APP);
  await Promise.all(APP_FILES.map(u => fetch(u, { cache: 'no-cache' }).then(r => r.ok && a.put(u, r)).catch(() => {})));
  const l = await caches.open(LIBS);
  await Promise.all(LIB_FILES.map(u => fetch(u).then(r => r.ok && l.put(u, r)).catch(() => {})));
  self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (![APP, LIBS, MAP].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) { e.respondWith(networkFirst(req, APP, 5000)); return; }
  if (LIB_HOSTS.includes(url.hostname)) { e.respondWith(cacheFirst(req, LIBS)); return; }
  if (MAP_HOSTS.some(h => url.hostname === h || url.hostname.endsWith('.' + h))) {
    // 地图索引和样式每周会更新：先上网，2 秒没回应就用存的
    if (url.pathname === '/planet' || url.pathname.startsWith('/styles/')) e.respondWith(networkFirst(req, MAP, 2000));
    else e.respondWith(cacheFirst(req, MAP));
  }
});

async function networkFirst(req, cacheName, wait) {
  const cache = await caches.open(cacheName);
  const key = req.mode === 'navigate' ? './' : req;
  const net = fetch(req, { cache: 'no-cache' }).then(r => { if (r && r.ok) cache.put(key, r.clone()); return r; });
  const saved = await cache.match(key, { ignoreSearch: req.mode === 'navigate' });
  if (!saved) return net.catch(() => new Response('offline', { status: 503 }));
  const timer = new Promise(res => setTimeout(() => res(null), wait));
  try { return (await Promise.race([net, timer])) || saved; } catch { return saved; }
}
async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const saved = await cache.match(req);
  if (saved) return saved;
  try { const r = await fetch(req); if (r && (r.ok || r.type === 'opaque')) cache.put(req, r.clone()); return r; }
  catch { return new Response('', { status: 504 }); }
}
