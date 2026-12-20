const CACHE = 'geoarcade-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/PressStart2P-Regular.ttf',
  './icons/icon-192.png',
  './icons/icon-192.png?v=4',
  './icons/icon-512.png',
  './icons/icon-512.png?v=4',
  './icons/icon-512-maskable.png',
  './icons/icon-512-maskable.png?v=4',
  './icons/apple-touch-icon.png',
  './icons/apple-touch-icon.png?v=4'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
  );
});
