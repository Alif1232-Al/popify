const CACHE = 'popify-v1'

const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/iconLogo.png',
  '/favicon.ico',
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(STATIC_ASSETS))
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  )
})

self.addEventListener('fetch', event => {
  if (event.request.url.includes('supabase') || event.request.url.includes('googleusercontent')) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request) as Promise<Response>)
    )
    return
  }

  event.respondWith(
    caches.match(event.request).then(cached =>
      cached || fetch(event.request).then(response => {
        if (response.status === 200) {
          const clone = response.clone()
          caches.open(CACHE).then(cache => cache.put(event.request, clone))
        }
        return response
      })
    )
  )
})