// Service worker du Ciné Action Festival : garde le site consultable hors connexion.
// scripts/vite-plugin-offline.js le complète au build (self.__MANIFEST__ : version, fichiers, routes)
// et l'écrit dans build/sw.js. Il n'est enregistré qu'en production (src/main.jsx).
//
// - Pages : réseau d'abord ; hors ligne, réseau trop lent (4 s) ou serveur en panne, la version enregistrée.
// - Code, styles, polices et pages : enregistrés dès la première visite.
// - Images, PDF, fichiers d'agenda : enregistrés à mesure qu'on les consulte.
// - Vidéos : jamais (trop lourdes, et lues par morceaux).

const { VERSION, PRECACHE, ROUTES } = self.__MANIFEST__

const SHELL = `caf-shell-${VERSION}`
const RUNTIME = 'caf-runtime'
const NETWORK_TIMEOUT = 4000
const RUNTIME_LIMIT = 80

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(SHELL)
            .then((cache) => cache.addAll(PRECACHE))
            .then(() => self.skipWaiting()),
    )
})

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(keys.filter((key) => key.startsWith('caf-shell-') && key !== SHELL).map((key) => caches.delete(key))),
            )
            .then(() => self.clients.claim()),
    )
})

// /programme/ → /programme/index.html ; une adresse inconnue → /index.html, qui affiche « Coupez ! ».
const pageFor = (pathname) => ROUTES[pathname.replace(/(.)\/$/, '$1')] || '/index.html'

async function navigate(request) {
    const saved = () => caches.match(pageFor(new URL(request.url).pathname), { cacheName: SHELL })
    const network = fetch(request)
    network.catch(() => {})
    const slow = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT, 'slow'))
    try {
        const first = await Promise.race([network, slow])
        if (first !== 'slow' && first.status < 500) return first
        return (await saved()) || network
    } catch {
        return (await saved()) || Response.error()
    }
}

async function keep(request, response) {
    if (!response.ok || response.type !== 'basic') return
    const cache = await caches.open(RUNTIME)
    await cache.put(request, response)
    const keys = await cache.keys()
    for (const key of keys.slice(0, Math.max(0, keys.length - RUNTIME_LIMIT))) await cache.delete(key)
}

// Fichiers versionnés par Vite (/assets/…-hash.js) : leur contenu ne change jamais.
async function cacheFirst(request) {
    const hit = await caches.match(request)
    if (hit) return hit
    const response = await fetch(request)
    keep(request, response.clone())
    return response
}

// Le reste (images de public/, PDF, .ics, RSS) : toujours la dernière version, l'ancienne hors ligne.
async function networkFirst(request) {
    try {
        const response = await fetch(request)
        keep(request, response.clone())
        return response
    } catch (error) {
        const hit = await caches.match(request)
        if (hit) return hit
        throw error
    }
}

self.addEventListener('fetch', (event) => {
    const { request } = event
    const url = new URL(request.url)
    if (request.method !== 'GET' || url.origin !== self.location.origin) return
    if (request.headers.has('range') || url.pathname.endsWith('.mp4') || url.pathname === '/sw.js') return

    // Un lien vers un fichier (.pdf, .ics) est aussi une navigation : seules les pages passent par navigate().
    if (request.mode === 'navigate' && !/\.\w+$/.test(url.pathname)) event.respondWith(navigate(request))
    else if (url.pathname.startsWith('/assets/')) event.respondWith(cacheFirst(request))
    else event.respondWith(networkFirst(request))
})
