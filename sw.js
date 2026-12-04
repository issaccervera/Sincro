/* Sincro — service worker: la app funciona sin internet; las voces se guardan al escucharlas o al "Descargar todas las voces". */
const VERSION = 'sincro-v6';
const MEDIA = 'sincro-media';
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
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== MEDIA).map(k => caches.delete(k))))
    /* paquetes de voz guardados sin versión (de versiones anteriores de la app): se borran para no mezclarlos */
    .then(() => caches.open(MEDIA)).then(c => c.keys().then(rs => Promise.all(rs.filter(r => { const u = new URL(r.url); return /\/audio\/packs\/.+\.mp3$/.test(u.pathname) && !u.search; }).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});

/* Red con límite de tiempo: si el internet está lento, se usa la copia guardada para que la app abra rápido */
const withTimeout = (p, ms) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('lento')), ms); p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }); });

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const path = url.pathname;

  /* Índice de voces: siempre el más nuevo si hay internet (dice qué versión de cada paquete usar) */
  if (path.endsWith('/audio/packs/index.json')) {
    e.respondWith(fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(MEDIA).then(c => c.put(path, copy)); } return res; })
      .catch(() => caches.open(MEDIA).then(c => c.match(path))));
    return;
  }

  /* Voces e imágenes: primero la copia guardada; si no hay, se descarga y se guarda.
     Los paquetes de voz llevan ?v=versión: se guarda solo la versión vigente y se borran las viejas. */
  if (/\/(audio|img)\//.test(path)) {
    const versioned = url.searchParams.has('v');
    e.respondWith(caches.open(MEDIA).then(async c => {
      const hit = await c.match(e.request, { ignoreSearch: !versioned });
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok && res.status === 200) {
        const copy = res.clone();
        if (versioned) (await c.keys()).filter(r => { const u = new URL(r.url); return u.pathname === path && u.search !== url.search; }).forEach(r => c.delete(r));
        c.put(e.request, copy);
      }
      return res;
    }));
    return;
  }

  /* App y contenido: red primero (para recibir correcciones), pero si tarda más de 3 s o no hay internet, la copia guardada */
  const net = fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  });
  e.respondWith(withTimeout(net, 3000).catch(async () => {
    const cached = await caches.match(e.request, { ignoreSearch: true });
    if (cached) return cached;
    try { return await net; } catch { return caches.match('index.html'); }
  }));
});
