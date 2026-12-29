const CACHE = 'dailywalk-shell-v3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('dailywalk-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {if(e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return; if(e.request.mode === 'navigate'){e.respondWith(fetch(e.request).catch(() => caches.open(CACHE).then(c => c.match('./index.html'))));return;} if(SHELL.some(p => new URL(p,self.registration.scope).href === e.request.url)) e.respondWith(fetch(e.request).catch(() => caches.open(CACHE).then(c => c.match(e.request))));});
