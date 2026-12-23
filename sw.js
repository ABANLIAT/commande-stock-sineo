/* Hors ligne : réseau d'abord (toujours la dernière version), sinon copie gardée sur le téléphone. */
const VERSION = 'cs-20261223155305';
const FICHIERS = ['./', 'index.html', 'config.js', 'catalogue.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // le script Google n'est jamais mis en cache
  const cache = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : undefined));
  const reseau = fetch(e.request, { cache: 'no-store' }).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copie)); }
    return r;
  });
  // réseau faible (dépôt, chantier) : au bout de 4 s on prend la copie du téléphone
  const delai = new Promise(ok => setTimeout(ok, 4000)).then(cache);
  e.respondWith(Promise.race([reseau.catch(cache), delai.then(r => r || reseau)]));
});
