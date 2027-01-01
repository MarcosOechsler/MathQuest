// Abre o app direto da cópia guardada no aparelho e busca a versão nova por trás (ela aparece na abertura seguinte).
// Os dados do jogo não passam por aqui: vêm sempre do servidor.
const CACHE = 'mathquest-2027.46';
const ARQS = ['./', 'index.html', 'professor.html', 'config.js', 'corrida-dados.json', 'costas-dados.json', 'manifest.webmanifest', 'cinzel.woff2', 'nunito.woff2', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const chave = u.origin + u.pathname; // sem ?instalar=1 e parecidos
  const rede = fetch(e.request).then(r => {
    if (!r.ok) return r;
    const c = r.clone();
    return caches.open(CACHE).then(k => k.put(chave, c)).then(() => r, () => r);
  });
  e.waitUntil(rede.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(k => k.match(chave)).then(g => g || rede.catch(() =>
    e.request.mode === 'navigate' ? caches.match('index.html').then(r => r || Response.error()) : Response.error())));
});
