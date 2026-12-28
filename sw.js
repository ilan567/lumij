/* LumiJ hors ligne. Réseau d’abord, copie locale si la connexion manque : les mises à jour arrivent sans rien changer ici.
   Si tu ajoutes un fichier, ajoute-le à FICHIERS (tools/verifier.mjs le rappelle). */
const CACHE = 'lumij-v11';
const FICHIERS = [
  './',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'css/app.css',
  'css/base.css',
  'css/vendredi.css',
  'fonts/assistant-latin-400-normal.woff2',
  'fonts/assistant-latin-600-normal.woff2',
  'fonts/assistant-latin-700-normal.woff2',
  'fonts/david-libre-hebrew-400-normal.woff2',
  'fonts/david-libre-hebrew-700-normal.woff2',
  'fonts/david-libre-latin-400-normal.woff2',
  'fonts/david-libre-latin-700-normal.woff2',
  'fonts/suez-one-hebrew-400-normal.woff2',
  'fonts/suez-one-latin-400-normal.woff2',
  'js/art.js',
  'js/compte.js',
  'js/config.js',
  'js/fusion.js',
  'js/lib.js',
  'js/main.js',
  'js/partage.js',
  'js/photos.js',
  'js/recherche.js',
  'js/store.js',
  'js/ui.js',
  'js/vues/accueil.js',
  'js/vues/alphabet.js',
  'js/vues/apprendre.js',
  'js/vues/compte.js',
  'js/vues/famille.js',
  'js/vues/credits.js',
  'js/vues/moi.js',
  'js/vues/premier-pas.js',
  'js/vues/programmes.js',
  'js/vues/questions.js',
  'js/vues/semaine.js',
  'js/vues/vendredi.js',
  'js/vues/vivre.js',
  'images/accueil-p.webp',
  'images/chabbat-p.webp',
  'images/table-p.webp',
  'images/jour-p.webp',
  'images/soir-p.webp',
  'images/fond-p.webp',
  'images/torah-p.webp',
  'images/vivre-p.webp',
  'images/histoire-p.webp',
  'images/pensee-p.webp',
  'content/alphabet.js',
  'content/benedictions.js',
  'content/calendrier.js',
  'content/faq.js',
  'content/fetes.js',
  'content/gestes.js',
  'content/enfants.js',
  'content/index.js',
  'content/moments.js',
  'content/lecons.js',
  'content/lexique.js',
  'content/lumieres.js',
  'content/parachiot.js',
  'content/parcours.js',
  'content/programmes.js',
  'content/semaine.js',
  'content/table.js',
  'content/villes.js'
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const vieux = (await caches.keys()).filter(k => k !== CACHE && k.startsWith('lumij'));
  await Promise.all(vieux.map(k => caches.delete(k)));
  await self.clients.claim();
  /* L’ancienne version servait toujours sa copie : on recharge une fois pour montrer la nouvelle. */
  if (vieux.length) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), copie = () => c.match(e.request, { ignoreSearch: true });
    if (/\.woff2$/.test(u.pathname)) { const r = await copie(); if (r) return r; }
    const reseau = fetch(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    reseau.catch(() => {});
    const lent = new Promise(r => setTimeout(r, 3000)).then(copie);
    try { return (await Promise.race([reseau, lent])) || await reseau; } catch (x) { return (await copie()) || (e.request.mode === 'navigate' ? await c.match('./') : Response.error()); }
  })());
});
