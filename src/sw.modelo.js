// Modelo do service worker. vite.config.ts preenche a versão e a lista de arquivos.
const CACHE = 'trilha-12153-__VERSAO__'
const ARQUIVOS = __ARQUIVOS__

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('trilha-12153-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  // Página: rede primeiro, para receber atualizações; sem rede, a cópia guardada.
  if (request.mode === 'navigate') e.respondWith(fetch(request).catch(() => caches.match('./', { ignoreSearch: true, ignoreVary: true })))
  // Os arquivos têm o hash no nome: a cópia vale qualquer que seja o cabeçalho Vary do servidor.
  else e.respondWith(caches.match(request, { ignoreVary: true }).then((r) => r ?? fetch(request)))
})
