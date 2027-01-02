const APP_VERSION = '1798367601-r5meta';
const CACHE_NAME = 'fatwa-search-' + APP_VERSION;
const APP_SHELL = [
  "./",
  "./index.html",
  "./ask-ai.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res && res.ok) {
          const cleanRes = res.redirected
            ? new Response(await res.arrayBuffer(), {
                status: res.status,
                statusText: res.statusText,
                headers: res.headers
              })
            : res;
          await cache.put(new Request(url), cleanRes);
        }
      } catch (err) {}
    }));
    const hasIndex = await cache.match(new Request('./index.html'), { ignoreSearch: true })
      || await cache.match(new Request('./'), { ignoreSearch: true });
    if (!hasIndex) {
      throw new Error('Could not precache index.html');
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const newCache = await caches.open(CACHE_NAME);
    const hasNewIndex = await newCache.match(new Request('./index.html'), { ignoreSearch: true })
      || await newCache.match(new Request('./'), { ignoreSearch: true });
    if (hasNewIndex) {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\/sw\.js$/i.test(url.pathname)) return;
  if (/\.jsonl?(\?|$)/i.test(url.pathname)) return;
  if (/\.gz(\?|$)/i.test(url.pathname)) return;

  const scopePath = new URL('./', self.registration.scope).pathname;
  const askAiPath = new URL('./ask-ai.html', self.registration.scope).pathname;
  const isIndex = url.pathname === scopePath || /\/index\.html$/i.test(url.pathname);
  const isAskAi = url.pathname === askAiPath;

  if (req.mode === 'navigate' || isIndex || isAskAi) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = (await cache.match(req, { ignoreSearch: true }))
        || (isAskAi ? await cache.match(new URL('./ask-ai.html', self.registration.scope).href, { ignoreSearch: true }) : null)
        || (await cache.match('./index.html'))
        || (await cache.match('./'));
      const refresh = fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })).then(async (res) => {
        if (res && res.ok && !res.redirected) {
          if (isIndex) {
            const scopeRoot = new URL('./', self.registration.scope).href;
            const scopeIndex = new URL('./index.html', self.registration.scope).href;
            await Promise.all([
              cache.put(scopeRoot, res.clone()),
              cache.put(scopeIndex, res.clone())
            ]).catch(() => {});
          } else if (isAskAi) {
            await cache.put(new URL('./ask-ai.html', self.registration.scope).href, res.clone()).catch(() => {});
          }
        }
        return res;
      }).catch(() => null);
      if (cached) {
        event.waitUntil(refresh);
        return cached;
      }
      const res = await refresh;
      if (res && res.ok) {
        return res && res.redirected ? Response.redirect(res.url, 302) : res;
      }
      return Response.error();
    })());
    return;
  }

  if (/(?:^|\/)(?:manifest\.webmanifest|icon(?:-192|-512)?\.(?:png|svg))$/i.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req, { ignoreSearch: true });
      const netPromise = fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }))
        .then(async (res) => {
          if (res && res.ok) {
            await cache.put(req, res.clone()).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || netPromise;
    })());
  }
});
