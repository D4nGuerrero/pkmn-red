// Art switch: shows drawings from art/<pack>/*.png in place of the art the game draws in code.
//
// Every piece has a name that is also its file name, like "character_red" or "tile_water".
// The getters in sprites.js, tiles.js and pokemon_art.js are wrapped here: if the chosen pack has
// that piece they return the drawing, and in every other case they return the original. The
// originals keep their own caches, so switching back is instant.
//
// Drawings come from the folders listed in art/packs.js:
// - art/game/ is finished art. Every player sees it, always.
// - art/drawn/ is Pokémon drawn by hand, big and smooth (see js/drawings.js). POKéMON ART on the
//   OPTION screen switches between these and the pixel ones.
// - The other folders are packs for trying things out, on top of the finished art, in dev mode only.
//   The sprite browser (art.html) can also load a PNG into a pack on this device only. That copy is
//   kept in IndexedDB, away from the saves in localStorage, and wins over the file of the same name.
//
// Dev mode: open the game with ?dev at the end of its address to turn it on, and ?dev=0 to turn it
// off. The device remembers, because the installed app has no address bar. It brings the ART switch
// (the art drawn in code, the game as players see it, or a pack) and the sprite browser. With dev
// mode off nothing that was loaded is deleted. This hides the tools, it does not lock them.
window.Art = (function() {
  const KEY = "pokemon_red_art_v1"; // { show: "code" | "game" | pack folder, pack: last pack shown, rev }
  const DEV_KEY = "pokemon_red_dev";
  const dev = readDev();
  function readDev() {
    const asked = new URLSearchParams(location.search).get("dev");
    const on = asked !== null && !["0", "off", "false"].includes(asked.toLowerCase());
    try {
      if (on) localStorage.setItem(DEV_KEY, "1");
      else if (asked !== null) localStorage.removeItem(DEV_KEY);
      return localStorage.getItem(DEV_KEY) === "1";
    } catch (_) { return on; } // storage switched off: dev mode lasts until the page is closed
  }
  const DIRS = ["down", "up", "left", "right"];
  const listed = Array.isArray(window.ART_PACKS)
    ? window.ART_PACKS.filter((p) => p && /^[\w-]+$/.test(p.folder) && p.folder !== "code") : [];
  const finished = listed.find((p) => p.folder === "game");
  const drawn = listed.find((p) => p.folder === "drawn");
  const packs = listed.filter((p) => p !== finished && p !== drawn);
  if (!packs.length) packs.push({ folder: "mine", name: "MINE", files: [] });
  const shows = [["code", "ORIGINAL"], ["game", "GAME"], ...packs.map((p) => [p.folder, p.name])];
  const original = {
    character: Sprites.getOverworld,
    portrait: Sprites.getPortrait,
    tile: Tiles.get,
    pokemon: PokemonArt.getSprite,
    pokemonMoving: PokemonArt.getBattleSprite,
    item: PokemonArt.getItemIcon
  };

  // ---- The choice, shared with the sprite browser ----
  let choice = readChoice();
  function readChoice() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
    const pack = saved && packs.some((p) => p.folder === saved.pack) ? saved.pack : packs[0].folder;
    return { show: dev && saved && shows.some(([id]) => id === saved.show) ? saved.show : "game", pack };
  }
  function saveChoice() {
    try { localStorage.setItem(KEY, JSON.stringify({ ...choice, rev: Date.now() })); } catch (_) {}
  }
  function choose(show) {
    if (!dev) return Promise.resolve();
    choice = { show, pack: packs.some((p) => p.folder === show) ? show : choice.pack };
    saveChoice();
    return load();
  }

  // ---- Drawings kept on this device ----
  function db(mode, work) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open("pkmn-red-art", 1);
      open.onupgradeneeded = () => open.result.createObjectStore("drawings");
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const base = open.result;
        const tx = base.transaction("drawings", mode);
        const requests = work(tx.objectStore("drawings"));
        tx.oncomplete = () => { base.close(); resolve(requests.map((r) => r.result)); };
        tx.onerror = tx.onabort = () => { base.close(); reject(tx.error); };
      };
    });
  }
  async function readDevice(pack) {
    const found = new Map();
    try {
      const [keys, files] = await db("readonly", (s) => [s.getAllKeys(), s.getAll()]);
      keys.forEach((k, i) => { if (k.startsWith(pack + "/")) found.set(k.slice(pack.length + 1), files[i]); });
    } catch (_) {} // private mode, or storage switched off
    return found;
  }

  // ---- Loading ----
  // piece name -> { image, from: "device" | "files", cells }
  let gameSheets = new Map(); // finished art
  let sheets = new Map();     // the chosen pack
  const tilesNow = new Map(); // tile's own key -> what to draw for it, until the next load
  let loading = 0;
  let wantSheets = false; // the sprite browser shows the pack's drawings even while the game doesn't
  const listeners = [];

  function readImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("not a picture"));
      img.src = src;
    });
  }
  async function readBlob(blob) {
    const url = URL.createObjectURL(blob);
    try { return await readImage(url); } finally { URL.revokeObjectURL(url); }
  }

  // Files of a pack. A missing or broken one just leaves the art under it in place.
  async function readFiles(pack, skip = new Map()) {
    const found = new Map();
    await Promise.allSettled((pack && Array.isArray(pack.files) ? pack.files : []).map(async (file) => {
      const name = String(file).replace(/\.png$/i, "");
      if (!skip.has(name)) found.set(name, { image: await readImage("art/" + pack.folder + "/" + file), from: "files", cells: new Map() });
    }));
    return found;
  }

  async function load() {
    const turn = ++loading;
    let next = new Map();
    if (packs.some((p) => p.folder === choice.show) || wantSheets) {
      const pack = packs.find((p) => p.folder === choice.pack);
      const device = await readDevice(pack.folder);
      next = await readFiles(pack, device);
      await Promise.allSettled([...device].map(async ([name, blob]) =>
        next.set(name, { image: await readBlob(blob), from: "device", cells: new Map() })));
    }
    if (turn !== loading) return;
    sheets = next;
    changed();
  }
  function changed() {
    tilesNow.clear();
    for (const fn of listeners) fn();
  }

  // The sprite browser writes from its own page: follow it, whether it is in a frame or another tab.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY && e.key !== null) return;
    choice = readChoice();
    load();
  });

  async function put(name, blob) {
    await db("readwrite", (s) => [s.put(blob, choice.pack + "/" + name)]);
    saveChoice();
    return load();
  }
  async function remove(name) {
    await db("readwrite", (s) => [s.delete(choice.pack + "/" + name)]);
    saveChoice();
    return load();
  }

  // ---- Finding a drawing ----
  // The folders to look in, first one first: the pack being tried, then the finished art.
  const layers = () => choice.show === "code" ? [] : choice.show === "game" ? [gameSheets] : [sheets, gameSheets];

  // One drawing out of a sheet, or null when there is none of the right size.
  function cell(name, w, h, col = 0, row = 0, cols = 1, rows = 1) {
    const sheet = layers().map((l) => l.get(name))
      .find((s) => s && s.image.width === w * cols && s.image.height === h * rows);
    if (!sheet) return null;
    const at = col + "," + row;
    if (!sheet.cells.has(at)) {
      const c = Pixel.makeCanvas(w, h);
      c.getContext("2d").drawImage(sheet.image, col * w, row * h, w, h, 0, 0, w, h);
      sheet.cells.set(at, c);
    }
    return sheet.cells.get(at);
  }

  // Many places share a look: the light tree is the same in six kinds of area. A drawing made for
  // one of them counts for all. Returns the names that can stand in for a tile, best first.
  const themes = ["default", ...[...new Set(Object.keys(GameMaps.MAPS).map(Tiles.themeFor))]
    .filter((t) => t !== "default").sort()];
  const tileNames = new Map();
  function tileInfo(code, theme) {
    const at = code + theme;
    if (tileNames.has(at)) return tileNames.get(at);
    const look = (t) => {
      const seen = new Map(); // picture number -> canvas. x picks the variant, frame the movement.
      let name = "", moves = false;
      for (let x = 0; x < 4; x++) for (let frame = 0; frame < 4; frame++) {
        const c = original.tile(code, frame, x, 0, t);
        const [, base, n] = /^(.*?)(?:_(\d))?$/.exec(c.artKey);
        name = "tile_" + base;
        if (x === 0 && frame > 0 && +(n || 0) > 0) moves = true;
        seen.set(+(n || 0), c);
      }
      const frames = [...seen.keys()].sort().map((k) => seen.get(k));
      return { name, moves, frames, same: frames.map((c) => c.toDataURL()).join() };
    };
    const own = look(theme);
    const names = themes.map(look).filter((o) => o.same === own.same).map((o) => o.name);
    const info = { names: [...new Set([own.name, ...names])], first: names[0] || own.name, frames: own.frames, moves: own.moves };
    tileNames.set(at, info);
    return info;
  }

  // ---- The game's getters ----
  const swap = (orig, name, ...at) => cell(name, orig.width, orig.height, ...at) || orig;

  Sprites.getOverworld = (style, dir = "down", step = 0) =>
    swap(original.character(style, dir, step), "character_" + style, step, Math.max(0, DIRS.indexOf(dir)), 3, 4);
  Sprites.getPortrait = (who) => swap(original.portrait(who), "portrait_" + who);
  Tiles.get = (code, frame = 0, x = 0, y = 0, theme = "default") => {
    const orig = original.tile(code, frame, x, y, theme);
    if (!tilesNow.has(orig.artKey)) tilesNow.set(orig.artKey, findTile(orig, code, theme));
    return tilesNow.get(orig.artKey);
  };
  function findTile(orig, code, theme) {
    // Comparing looks takes a moment, so only do it for kinds of tile that have a drawing at all.
    const kind = "tile_" + orig.artKey.replace(/_\d$/, "").replace(new RegExp("_" + theme + "$"), "");
    if (!layers().some((l) => [...l.keys()].some((name) => name.startsWith(kind)))) return orig;
    const { names, frames } = tileInfo(code, theme);
    const n = /_(\d)$/.exec(orig.artKey);
    for (const name of names) {
      const drawing = cell(name, orig.width, orig.height, n ? +n[1] : 0, 0, frames.length);
      if (drawing) return drawing;
    }
    return orig;
  }
  const side = (id, back) => "pokemon_" + id + (back ? "_back" : "_front");
  // Hand-drawn Pokémon are files named by Pokédex number: 004.png, and 004_back.png from behind.
  // One without a drawing keeps its pixel art. In dev mode, a pack being tried comes first.
  let drawings = new Map();
  const cutOuts = new Map();
  function drawing(id, back) {
    if (choice.show === "code" || !window.GameOptions || !GameOptions.drawnPokemon) return null;
    const mon = GameData.SPECIES[id];
    const name = mon && String(mon.num).padStart(3, "0") + (back ? "_back" : "");
    if (!drawings.has(name) || sheets.has(side(id, back))) return null;
    if (!cutOuts.has(name)) cutOuts.set(name, Drawings.cutOut(drawings.get(name).image));
    return cutOuts.get(name);
  }
  PokemonArt.getSprite = (id, back = false) => drawing(id, back) || swap(original.pokemon(id, back), side(id, back));
  PokemonArt.getBattleSprite = (id, back, time) => drawing(id, back) || swap(original.pokemonMoving(id, back, time), side(id, back));
  PokemonArt.getItemIcon = (id) => swap(original.item(id), "item_" + id);

  // Pieces with a getter of their own, one PNG each. The sprite browser lists these too.
  const singles = new Map(); // name -> { cols, draw(frame) }
  function single(owner, fn, name, cols = 1) {
    const draw = owner[fn];
    singles.set(name, { cols, draw });
    owner[fn] = (frame = 0) => swap(draw(frame), name, frame % cols, 0, cols);
  }
  single(PokemonArt, "getPokeball", "object_pokeball", 4);
  single(Sprites, "getSnorlaxOverworld", "object_snorlax", 2);
  single(Sprites, "getBoulderOverworld", "object_boulder");
  const legend = Sprites.getLegendaryOverworld;
  for (const style of ["bird_ice", "bird_elec", "bird_fire", "mewtwo_ow"]) {
    singles.set("object_" + style, { cols: 2, draw: (frame) => legend(style, frame) });
  }
  Sprites.getLegendaryOverworld = (style, frame = 0) => swap(legend(style, frame), "object_" + style, frame & 1, 0, 2);
  for (const fn of Object.keys(PokemonArt).filter((k) => /^get\w+Badge$/.test(k))) {
    single(PokemonArt, fn, "badge_" + fn.slice(3, -5).toLowerCase());
  }

  // ---- The sprite browser, on top of the game so nothing unsaved is lost ----
  let dialog = null;
  function openBrowser() {
    if (!dev) return;
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "art-browser";
      dialog.setAttribute("aria-label", "Sprite browser");
      dialog.addEventListener("close", () => { dialog.replaceChildren(); });
      document.body.appendChild(dialog);
    }
    const frame = document.createElement("iframe");
    frame.src = "art.html?dev";
    frame.title = "Sprite browser";
    dialog.replaceChildren(frame);
    dialog.showModal();
  }

  // The game waits for this before its first picture, so nobody sees the old art first.
  const ready = Promise.all([
    readFiles(finished).then((found) => { gameSheets = found; changed(); }),
    readFiles(drawn).then((found) => { drawings = found; }),
    load()
  ]);

  return {
    dev, ready, shows, packs, original, themes, singles, tileInfo, readBlob, load, choose, put, remove, openBrowser,
    get show() { return choice.show; },
    get pack() { return packs.find((p) => p.folder === choice.pack); },
    get browserOpen() { return !!dialog && dialog.open; },
    sheet: (name) => sheets.get(name) || null,         // in the pack
    gameSheet: (name) => gameSheets.get(name) || null, // finished
    // True when the game is showing a drawing in place of this character.
    replaced: (name, w, h, cols, rows) => !!cell(name, w, h, 0, 0, cols, rows),
    scene: (biome) => cell("scene_" + biome, 320, 174),
    keepSheets() { wantSheets = true; return load(); },
    onChange(fn) { listeners.push(fn); }
  };
})();
