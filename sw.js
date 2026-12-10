const CACHE_NAME = 'eg-guardian-v25';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('tankerkoenig.de')) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
