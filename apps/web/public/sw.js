// Service worker mínimo para que la PWA sea instalable (DECISIONES.md
// bloque 6: "responsive y PWA instalable"). Solo cachea el cascarón
// estático y público (iconos, manifest, favicon); nunca intercepta ni
// cachea /app/* ni /api/* — "no cachear datos privados ni respuestas
// autenticadas offline" es una prohibición explícita, no un detalle de
// rendimiento, así que la lista de abajo es la única superficie cacheada.
const CACHE_NAME = 'inverdocs-shell-v1';
const SHELL_ASSETS = ['/favicon.svg', '/favicon.ico', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !SHELL_ASSETS.includes(url.pathname)) {
    return; // deja pasar todo lo demás a la red, sin tocar la caché (ninguna página de /app ni respuesta de /api se cachea nunca)
  }
  event.respondWith(caches.match(event.request).then((cached) => cached ?? fetch(event.request)));
});
