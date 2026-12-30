// Service worker for the installed app: opens offline, and never holds on to an old version.
//
// Online, every file comes from the network and a copy is kept. Offline, the copies are used.
// So a normal push reaches installed phones the next time the app is opened: nothing here
// needs a version bump. Saves are in localStorage, which this file never touches.
const PREFIX = "pkmn-red-";          // other pages on this domain have caches too: only touch ours
const CACHE = PREFIX + "files-v1";   // change only if the way files are stored changes
const HOME = new URL("./", self.registration.scope).href;
const SLOW_MS = 6000;                // with a saved copy, give a bad connection this long

// Pages opened from the saved copy. Their scripts come from there too, so versions never mix.
const offlineClients = new Set();

self.addEventListener("install", (event) => {
  event.waitUntil(saveEverything().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

// Pick up the page's scripts and links, plus the optional wallpaper referenced by CSS.
async function saveEverything() {
  const page = await fetch(HOME, { cache: "no-cache" });
  if (!page.ok) throw new Error("page " + page.status);
  const html = await page.clone().text();
  const files = [...html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"#]+)"/g)]
    .map((m) => new URL(m[1], HOME).href)
    .filter((url) => url.startsWith(HOME));
  files.push(new URL("assets/couch-view.webp", HOME).href);
  const cache = await caches.open(CACHE);
  await Promise.all([...new Set(files)].map(async (url) => {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error(url + " " + res.status);
    await cache.put(url, res);
  }));
  await cache.put(HOME, page);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || !(url.origin + url.pathname).startsWith(HOME)) return;
  const file = url.origin + url.pathname;
  const isPage = req.mode === "navigate";
  if (isPage && file !== HOME && file !== HOME + "index.html") return;
  event.respondWith(isPage ? openPage(event) : loadFile(event, file));
});

async function openPage(event) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(HOME);
  try {
    const res = await fromNetwork(HOME, saved);
    if (res.ok) {
      event.waitUntil(cache.put(HOME, res.clone()));
      return res;
    }
    if (!saved) return res;
  } catch (err) {
    if (!saved) throw err;
  }
  if (event.resultingClientId) offlineClients.add(event.resultingClientId);
  return saved;
}

async function loadFile(event, file) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(file);
  if (saved && offlineClients.has(event.clientId)) return saved;
  try {
    const res = await fromNetwork(file, null);
    if (res.ok) event.waitUntil(cache.put(file, res.clone()));
    return res.ok || !saved ? res : saved;
  } catch (err) {
    if (saved) return saved;
    throw err;
  }
}

// "no-cache" asks the server whether the file changed instead of trusting the browser's copy.
function fromNetwork(url, saved) {
  const load = fetch(url, { cache: "no-cache" });
  if (!saved) return load;
  return Promise.race([load, new Promise((_, no) => setTimeout(() => no(new Error("slow")), SLOW_MS))]);
}
