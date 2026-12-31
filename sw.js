// Service worker: keeps the app shell available offline, but always tries the network first
// for pages and data so news stays fresh.
const CACHE = 'pr-v12';
const SHELL = ['/', '/index.html', '/feed.html', '/lenses.html', '/tracker.html', '/search.html', '/profile.html', '/politics101.html', '/about.html', '/methodology.html', '/privacy.html', '/support.html', '/start.html', '/new-here.html', '/guide.js',
  '/site.css', '/site.js', '/stories.js', '/lenses.js', '/tracker.js', '/icons/icon-192.png', '/icons/logo-mark.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // never touch the AI/search Worker or fonts
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('/index.html') : Response.error())))
  );
});
