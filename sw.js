// GitHub Pages fija la caché HTTP. Pedir siempre a la red los archivos de WikiApp.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
    event.respondWith(fetch(request, { cache: 'no-store' }));
});
