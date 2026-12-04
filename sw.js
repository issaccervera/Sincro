/* Sincro — service worker: la app funciona sin internet; las voces se guardan al escucharlas o al "Descargar todas las voces". */
const VERSION = 'sincro-v5';
const SHELL = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'fonts/nunito-latin.woff2',
  'js/core.js', 'js/delfi.js', 'js/terms.js', 'js/illus.js', 'js/pics.js', 'js/codes.js', 'js/defs.js', 'js/app.js', 'js/content/glossary.js', 'js/content/vcases.js', 'js/content/videos_b1.js', 'js/content/videos_b234.js', 'js/content/zq_b234.js',
  ...Array.from({ length: 16 }, (_, i) => `js/content/u${String(i + 1).padStart(2, '0')}.js`),
  'img/icon-192.png', 'img/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'sincro-media').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const media = /\/(audio|img)\//.test(url.pathname);
  if (media) {
    /* Voces e imágenes: primero la copia guardada; si no hay, se descarga y se guarda */
    e.respondWith(caches.open('sincro-media').then(async c => {
      const hit = await c.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok && res.status === 200) c.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  /* App y contenido: red primero (para recibir correcciones), copia guardada si no hay internet */
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) caches.open(VERSION).then(c => c.put(e.request, res.clone()));
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
