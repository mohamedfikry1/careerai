// CareerAI service worker.
// Caches the app shell so the installed app opens without a network, and never
// touches /api/ so the CV agent always talks to the live server.
const CACHE_NAME = 'careerai-shell-v1'
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      // Add each asset on its own so one missing file cannot fail the whole install.
      await Promise.all(
        SHELL_ASSETS.map((asset) => cache.add(new Request(asset, { cache: 'reload' })).catch(() => null)),
      )
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)))
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  let url
  try {
    url = new URL(request.url)
  } catch {
    return
  }
  if (url.origin !== self.location.origin) return
  // The agent endpoints and the API server are never cached or intercepted.
  if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return

  // Page navigations: fresh HTML when the network works, cached shell when it does not.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request)
          const cache = await caches.open(CACHE_NAME)
          cache.put('/index.html', response.clone()).catch(() => null)
          return response
        } catch {
          const cache = await caches.open(CACHE_NAME)
          const cached = (await cache.match('/index.html')) || (await cache.match('/'))
          if (cached) return cached
          return new Response(
            '<!doctype html><meta charset="utf-8"><title>CareerAI is offline</title><body style="font-family:system-ui;padding:2rem;text-align:center"><h1>You are offline</h1><p>CareerAI needs a connection for the AI writer. Reconnect and try again.</p></body>',
            { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
          )
        }
      })(),
    )
    return
  }

  // Static assets: cache first, then network, and keep what the network returns.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      const cached = await cache.match(request)
      if (cached) return cached
      try {
        const response = await fetch(request)
        if (response && response.ok && response.type === 'basic') {
          cache.put(request, response.clone()).catch(() => null)
        }
        return response
      } catch (error) {
        const fallback = await cache.match(request)
        if (fallback) return fallback
        throw error
      }
    })(),
  )
})
