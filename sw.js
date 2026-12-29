const C = 'hp-v1';
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  const ok = u.origin === location.origin || ['cdn.tailwindcss.com', 'www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(u.hostname);
  if (e.request.method !== 'GET' || !ok) return;
  e.respondWith(fetch(e.request).then((r) => {
    const copy = r.clone(); caches.open(C).then((c) => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request)));
});
