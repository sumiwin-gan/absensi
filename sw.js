// Service worker sederhana: membuat aplikasi bisa dipasang & cepat dibuka.
// Halaman diambil dari internet dulu (selalu versi terbaru); cadangan offline dari cache.
const CACHE = 'absensi-v9';
const FILES = ['absen', 'absen.html', 'config.js', 'icon-swm-192.png', 'icon-swm-512.png', 'icon-gan-192.png', 'icon-gan-512.png', 'manifest-swm.webmanifest', 'manifest-gan.webmanifest', 'manifest-bo.webmanifest', 'icon-bo-192.png', 'icon-bo-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});

// klik notifikasi → buka / fokus aplikasi Back Office di halaman yang dituju
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || 'index.html', self.registration.scope).href;
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    const w = list.find(c => c.url.includes('index.html'));
    return w ? w.focus().then(c => c.navigate ? c.navigate(url) : c) : clients.openWindow(url);
  }));
});
