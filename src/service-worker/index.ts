// Keeps the whole game in the browser, so that it opens at once and without a connection.
import { dev, version } from '$app/env'
import { assets, immutable } from '$app/manifest'
import { self } from '$app/service-worker'

// The routes are behind the `#`, so this is the only page there is. It lies next to this script;
// `resolve('/')` would only give the `#/`.
const page = new URL('./', self.location.href).pathname

// The game and its previews share one origin and with it the caches: the build's own path in the
// name keeps one from deleting those of another
const PREFIX = `slovolam${page}:`
const CACHE = `${PREFIX}${version}`

const toUrl = ({ path }: { path: string }) => page + path.replace(/^\//, '')
const hashed = immutable.map(toUrl)
// These keep their names between versions, so the browser's own cache may hold old ones
const named = [page, ...assets.map(toUrl)]
const files = new Set([...hashed, ...named])

async function store() {
  const cache = await caches.open(CACHE)
  await cache.addAll([...hashed, ...named.map((url) => new Request(url, { cache: 'reload' }))])
}

async function removeOld() {
  const names = await caches.keys()
  await Promise.all(
    names.filter((name) => name.startsWith(PREFIX) && name !== CACHE).map((n) => caches.delete(n)),
  )
}

async function respond(request: Request, path: string) {
  const cache = await caches.open(CACHE)
  return (await cache.match(path)) ?? fetch(request)
}

// The development server changes its files all the time
if (!dev) {
  // A new version waits until the game is closed (no `skipWaiting`): one that is open may still
  // need the files of its own version
  self.addEventListener('install', (event) => event.waitUntil(store()))
  self.addEventListener('activate', (event) => event.waitUntil(removeOld()))

  // Everything else, the previews under this path included, goes to the network as usual
  self.addEventListener('fetch', (event) => {
    const { origin, pathname } = new URL(event.request.url)
    if (event.request.method !== 'GET' || origin !== self.location.origin) return
    if (files.has(pathname)) event.respondWith(respond(event.request, pathname))
  })
}
