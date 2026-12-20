const CACHE = 'rekenspellen-v15';
const FILES = ['./', 'index.html', 'manifest.json', 'zinnen.js', 'dieren.js', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('rekenspellen') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Eerst online (altijd de nieuwste versie), anders uit de cache (offline). Gespeelde mp3's worden zo ook bewaard.
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
