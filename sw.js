// Service worker for the installed app: opens offline, and never holds on to an old version.
//
// Online, every file comes from the network and a copy is kept. Offline, the copies are used.
// So a normal push reaches installed phones the next time the app is opened: nothing here
// needs a version bump. Saves are in localStorage, which this file never touches.
const PREFIX = "pkmn-red-";          // other pages on this domain have caches too: only touch ours
const CACHE = PREFIX + "files-v1";   // change only if the way files are stored changes
const HOME = new URL("./", self.registration.scope).href;
const ART_PAGE = HOME + "art.html";      // the sprite browser
const PACKS = HOME + "art/packs.js";     // lists the drawings that can replace the original art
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

async function saveEverything() {
  const cache = await caches.open(CACHE);
  await savePage(cache, HOME, [
    new URL("assets/couch-view.webp", HOME).href,
    new URL("assets/fonts/ro-spritendo.otf", HOME).href,
  ]);
  // Extras: the game still installs if one of these is missing.
  await savePage(cache, ART_PAGE).catch(() => {});
  await saveDrawings(cache).catch(() => {});
}

// A page with its scripts and links, plus files it uses in other ways (the wallpaper in the CSS).
async function savePage(cache, address, files = []) {
  const page = await fetch(address, { cache: "no-cache" });
  if (!page.ok) throw new Error("page " + page.status);
  const html = await page.clone().text();
  files.push(...[...html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"#]+)"/g)]
    .map((m) => new URL(m[1], HOME).href)
    .filter((url) => url.startsWith(HOME)));
  await Promise.all([...new Set(files)].map((url) => saveFile(cache, url)));
  await cache.put(address, page);
}

async function saveFile(cache, url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) throw new Error(url + " " + res.status);
  await cache.put(url, res);
}

// Drawings listed in art/packs.js that have no copy yet, so the art switch works offline too.
async function saveDrawings(cache) {
  const list = await (await cache.match(PACKS)).text();
  const packs = JSON.parse(list.slice(list.indexOf("= [") + 2, list.lastIndexOf("]") + 1));
  const urls = packs.flatMap((p) => p.files.map((f) => HOME + "art/" + p.folder + "/" + f));
  await Promise.allSettled(urls.map(async (url) => { if (!await cache.match(url)) await saveFile(cache, url); }));
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || !(url.origin + url.pathname).startsWith(HOME)) return;
  const file = url.origin + url.pathname;
  const isPage = req.mode === "navigate";
  if (isPage && ![HOME, HOME + "index.html", ART_PAGE].includes(file)) return;
  event.respondWith(isPage ? openPage(event, file === ART_PAGE ? ART_PAGE : HOME) : loadFile(event, file));
});

async function openPage(event, address) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(address);
  try {
    const res = await fromNetwork(address, saved);
    if (res.ok) {
      event.waitUntil(cache.put(address, res.clone()));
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
    if (res.ok) {
      const kept = cache.put(file, res.clone());
      event.waitUntil(file === PACKS ? kept.then(() => saveDrawings(cache)).catch(() => {}) : kept);
    }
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
