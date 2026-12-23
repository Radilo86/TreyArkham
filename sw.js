// Guarda la aplicación en el dispositivo para poder abrirla sin conexión.
const CACHE = 'arkham-v5';
const ARCHIVOS = ['./', 'icono.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('arkham-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const clave = e.request.mode === 'navigate' ? './' : e.request;
  const red = fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(clave, c))); } return r; });
  const guardado = () => caches.open(CACHE).then(c => c.match(clave));
  const espera = new Promise((_, no) => setTimeout(no, 3000));
  e.respondWith(Promise.race([red, espera]).catch(() => guardado().then(r => r || red)));
});
