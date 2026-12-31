/* الشبكة أولاً: تظهر آخر نسخة مرفوعة، والمخزنة تُستعمل فقط دون اتصال */
const CACHE = 'car-app-v20261231';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(r, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); }
        return res;
      })
      .catch(() => caches.match(r, { cacheName: CACHE }).then(m => m || Response.error()))
  );
});
