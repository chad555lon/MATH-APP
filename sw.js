const cacheName = 'forma-v2';
const assets = [
  './', 'index.html', 'style.css',
  'math_utils.js', 'topics.js', 'topics_foundations.js',
  'topics_probability.js', 'topics_statistics.js', 'topics_extra.js',
  'adaptive.js', 'visuals.js', 'sync.js', 'app.js',
  '180.png', '192.png', '512.png', 'app.webmanifest'
];

self.oninstall = e => e.waitUntil(
  caches.open(cacheName).then(c => c.addAll(assets)).then(() => self.skipWaiting())
);

self.onactivate = e => e.waitUntil(
  caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('forma-') && k !== cacheName).map(k => caches.delete(k)))
  ).then(() => self.clients.claim())
);

self.onfetch = e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Never intercept cross-origin sync requests (GitHub Gist / custom endpoints)
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.open(cacheName).then(async c => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request))
  );
};
