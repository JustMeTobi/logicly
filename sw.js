/* Makes Logicly work offline. Bump VERSION whenever any file changes.
   The files are kept in IndexedDB, not the Cache API: QuestFit runs on the same
   web address, and its service worker deletes every cache that isn't its own. */
const VERSION = 'logicly-v1';
const FILES = ['./', 'manifest.json', 'css/style.css', 'js/app.js', 'fonts/gabarito.woff2', 'fonts/figtree.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const url = f => new URL(f, self.registration.scope).href;

function store(mode, run) {
  return new Promise((ok, no) => {
    const o = indexedDB.open('logicly-files', 1);
    o.onupgradeneeded = () => o.result.createObjectStore('app');
    o.onerror = () => no(o.error);
    o.onsuccess = () => {
      const db = o.result, t = db.transaction('app', mode), r = run(t.objectStore('app'));
      t.oncomplete = () => { db.close(); ok(r.result); };
      t.onerror = t.onabort = () => { db.close(); no(t.error); };
    };
  });
}
let saved = null;
const load = async () => saved || (saved = await store('readonly', s => s.get('files')));

self.addEventListener('install', e => e.waitUntil((async () => {
  const all = {};
  await Promise.all(FILES.map(async f => {
    const r = await fetch(url(f), { cache: 'reload' });
    if (!r.ok) throw new Error(f + ' ' + r.status);
    all[url(f)] = { type: r.headers.get('content-type') || '', body: await r.arrayBuffer() };
  }));
  // One record, so an update replaces everything or nothing.
  await store('readwrite', s => s.put({ version: VERSION, all }, 'files'));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Saved copy first, so a weak signal never makes the app wait.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const key = e.request.mode === 'navigate' ? url('./') : e.request.url.split(/[?#]/)[0];
    try {
      const f = (await load())?.all[key];
      if (f) return new Response(f.body.slice(0), { headers: { 'content-type': f.type } });
    } catch {}
    return fetch(e.request);
  })());
});
