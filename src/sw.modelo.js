// Modelo do service worker. vite.config.ts preenche a versão e a lista de arquivos.
// As cópias são divididas com os outros sites da mesma conta no GitHub Pages: só mexa nas que têm este prefixo.
const PREFIXO = 'leis-'
const CACHE = PREFIXO + '__VERSAO__'
const ARQUIVOS = __ARQUIVOS__
/** Quanto esperar pela rede antes de abrir a cópia guardada, em milissegundos. */
const ESPERA = 1200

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
  // O APK vai direto do servidor: não fica guardado nem é trocado pela página.
  if (new URL(request.url).pathname.includes('/baixar/')) return
  // Página: rede primeiro, para receber atualizações. Sem rede, com erro ou se a rede demorar, a cópia guardada;
  // nesse caso a versão nova entra na próxima abertura.
  const guardada = () => caches.match('./', { ignoreSearch: true, ignoreVary: true })
  if (request.mode === 'navigate') {
    const rede = fetch(request).then(async (r) => (r.ok || r.type === 'opaqueredirect' ? r : (await guardada()) ?? r), async (erro) => { const c = await guardada(); if (c) return c; throw erro })
    const pressa = new Promise((ok) => setTimeout(ok, ESPERA)).then(guardada).then((c) => c ?? rede)
    e.respondWith(Promise.race([rede, pressa]))
  }
  // Os arquivos têm o hash no nome: a cópia vale qualquer que seja o cabeçalho Vary do servidor.
  else e.respondWith(caches.match(request, { ignoreVary: true }).then((r) => r ?? fetch(request)))
})
