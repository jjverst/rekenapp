const CACHE = 'rekenapp-v20';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'prenten.js', 'img/hond-en-kat.jpg', 'img/kat-haard.jpg', 'img/puppy-cadeau.jpg', 'img/puppy-boom.jpg', 'img/kat-cadeau.jpg', 'img/puppy.jpg', 'img/pinguin.jpg', 'img/kerstman.jpg', 'img/vrolijke-kerstboom.jpg', 'img/kerstvos.jpg', 'img/hond-sjaal.jpg', 'img/kerstvriendjes.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Eerst online proberen (zo krijg je altijd de nieuwste versie), anders uit de cache (offline).
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
