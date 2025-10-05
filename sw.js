const CACHE_NAME = 'pangui-png-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/app.js',
  '/offline.html',
  '/manifest.json',
  '/assets/pangui.png',
  '/assets/icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('fetch', e => {
  // navegación: intentar red, luego cache, luego fallback
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request).then(r => r || caches.match('/offline.html')))
    );
    return;
  }

  // cache-first para assets
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request).then(r => {
      caches.open(CACHE_NAME).then(c => c.put(e.request, r.clone()));
      return r;
    })).catch(() => caches.match('/offline.html'))
  );
});
