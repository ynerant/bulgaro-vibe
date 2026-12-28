const CACHE_PREFIX = 'bulgaro-'
const STATIC_CACHE = 'bulgaro-static-v5'
const APP_SHELL = self.registration.scope
const PRECACHE_URLS = [APP_SHELL]

function matchCached(request) {
  return caches.match(request, { ignoreVary: true })
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(error => {
        console.error('Bulgaro precache failed:', error)
        throw error
      })
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => Promise.all(
        cacheNames
          .filter(cacheName => cacheName.startsWith(CACHE_PREFIX) && cacheName !== STATIC_CACHE)
          .map(cacheName => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (!response.ok) return response
          const clone = response.clone()
          return caches.open(STATIC_CACHE)
            .then(cache => cache.put(event.request, clone))
            .then(() => response)
        })
        .catch(() => matchCached(event.request)
          .then(response => response || matchCached(APP_SHELL)))
    )
    return
  }

  event.respondWith(
    matchCached(event.request).then(cached => {
      if (cached) return cached
      return fetch(event.request).then(response => {
        if (!response.ok) return response
        const clone = response.clone()
        return caches.open(STATIC_CACHE)
          .then(cache => cache.put(event.request, clone))
          .then(() => response)
      })
    })
  )
})
