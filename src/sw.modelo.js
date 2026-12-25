// Modelo do service worker. vite.config.ts preenche a versão e a lista de arquivos.
// As cópias são divididas com os outros sites da mesma conta no GitHub Pages: só mexa nas que têm este prefixo.
const PREFIXO = 'leis-'
const CACHE = PREFIXO + '__VERSAO__'
const ARQUIVOS = __ARQUIVOS__

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  // Página: rede primeiro, para receber atualizações; sem rede ou com erro do servidor, a cópia guardada.
  const guardada = () => caches.match('./', { ignoreSearch: true, ignoreVary: true })
  if (request.mode === 'navigate') e.respondWith(fetch(request).then(async (r) => (r.ok || r.type === 'opaqueredirect' ? r : (await guardada()) ?? r), guardada))
  // Os arquivos têm o hash no nome: a cópia vale qualquer que seja o cabeçalho Vary do servidor.
  else e.respondWith(caches.match(request, { ignoreVary: true }).then((r) => r ?? fetch(request)))
})
