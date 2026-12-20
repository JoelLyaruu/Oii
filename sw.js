// Oii service worker: opens instantly and keeps working with a weak signal.
const VERSION = 'oii-v2';
const SHELL = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'map.bin', 'meta.json',
  'fonts/Coelacanth.otf', 'fonts/CoelacanthBold.otf', 'fonts/CoelacanthIt.otf', 'fonts/CoelacanthDisplay.otf',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const HEAVY = /\.(otf|png|bin)$/;   // rarely change: serve from the cache first

self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // 'no-cache' makes the browser check with the server, so a new release shows up on the next launch
  const fresh = () => fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(HEAVY.test(url.pathname)
    ? caches.match(e.request).then(hit => hit || fresh())
    : fresh().catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});
