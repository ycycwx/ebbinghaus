const CACHE_NAME = "ebbinghaus-v2"

const APP_SHELL = [
    "/",
    "/favicon.ico",
    "/manifest.webmanifest",
    "/ebbinghaus-192.png",
    "/ebbinghaus-512.png"
]

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
    )
})

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(names =>
            Promise.all(
                names
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            )
        )
    )
})

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") {
        return
    }

    event.respondWith(
        fetch(event.request).catch(async () => {
            const cached = await caches.match(event.request)
            return cached ?? Response.error()
        })
    )
})
