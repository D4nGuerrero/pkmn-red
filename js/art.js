// Art switch: shows drawings from art/<pack>/*.png in place of the art the game draws in code.
//
// Every piece has a name that is also its file name, like "character_red" or "tile_water".
// The getters in sprites.js, tiles.js and pokemon_art.js are wrapped here: if the chosen pack has
// that piece they return the drawing, and in every other case they return the original. The
// originals keep their own caches, so switching back is instant.
//
// Drawings come from two places. art/packs.js lists the PNGs that are part of the game. The
// sprite browser (art.html) can also load one on this device only, to try it: that copy is kept in
// IndexedDB, away from the saves in localStorage, and wins over the file of the same name.
//
// All of this is only there in dev mode: open the game with ?dev at the end of its address to turn
// it on, and ?dev=0 to turn it off. The device remembers, because the installed app has no address
// bar. With dev mode off everyone sees the original art; nothing that was loaded is deleted.
// This hides the tools, it does not lock them.
window.Art = (function() {
  const KEY = "pokemon_red_art_v1"; // { show: "original" | pack folder, pack: last pack shown, rev }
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
    ? window.ART_PACKS.filter((p) => p && /^[\w-]+$/.test(p.folder) && p.folder !== "original") : [];
  const packs = listed.length ? listed : [{ folder: "mine", name: "MINE", files: [] }];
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
    const known = (f) => packs.some((p) => p.folder === f);
    const pack = saved && known(saved.pack) ? saved.pack : packs[0].folder;
    return { show: dev && saved && known(saved.show) ? saved.show : "original", pack };
  }
  function saveChoice() {
    try { localStorage.setItem(KEY, JSON.stringify({ ...choice, rev: Date.now() })); } catch (_) {}
  }
  function choose(show) {
    if (!dev) return Promise.resolve();
    choice = { show, pack: show === "original" ? choice.pack : show };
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
  let sheets = new Map(); // piece name -> { image, from: "device" | "game", cells }
  const tilesNow = new Map(); // tile's own key -> what to draw for it, until the next load
  let loading = 0;
  let wantSheets = false; // the sprite browser shows the pack's drawings even while the game shows the originals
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

  async function load() {
    const turn = ++loading;
    const next = new Map();
    if (choice.show !== "original" || wantSheets) {
      const pack = packs.find((p) => p.folder === choice.pack);
      const device = await readDevice(pack.folder);
      const jobs = (Array.isArray(pack.files) ? pack.files : [])
        .map((file) => [String(file).replace(/\.png$/i, ""), "art/" + pack.folder + "/" + file])
        .filter(([name]) => !device.has(name))
        .map(async ([name, src]) => next.set(name, { image: await readImage(src), from: "game", cells: new Map() }));
      for (const [name, blob] of device) {
        jobs.push(readBlob(blob).then((image) => next.set(name, { image, from: "device", cells: new Map() })));
      }
      await Promise.allSettled(jobs); // a missing or broken file just leaves the original in place
    }
    if (turn !== loading) return;
    sheets = next;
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
  // One drawing out of a sheet, or null when there is none or the sheet has the wrong size.
  function cell(name, w, h, col = 0, row = 0, cols = 1, rows = 1) {
    if (choice.show === "original") return null;
    const sheet = sheets.get(name);
    if (!sheet || sheet.image.width !== w * cols || sheet.image.height !== h * rows) return null;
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
    if (choice.show === "original") return orig;
    if (!tilesNow.has(orig.artKey)) tilesNow.set(orig.artKey, findTile(orig, code, theme));
    return tilesNow.get(orig.artKey);
  };
  function findTile(orig, code, theme) {
    // Comparing looks takes a moment, so only do it for kinds of tile that the pack has at all.
    const kind = "tile_" + orig.artKey.replace(/_\d$/, "").replace(new RegExp("_" + theme + "$"), "");
    if (![...sheets.keys()].some((name) => name.startsWith(kind))) return orig;
    const { names, frames } = tileInfo(code, theme);
    const name = names.find((n) => sheets.has(n));
    const n = /_(\d)$/.exec(orig.artKey);
    return name ? swap(orig, name, n ? +n[1] : 0, 0, frames.length) : orig;
  }
  const side = (id, back) => "pokemon_" + id + (back ? "_back" : "_front");
  PokemonArt.getSprite = (id, back = false) => swap(original.pokemon(id, back), side(id, back));
  PokemonArt.getBattleSprite = (id, back, time) => swap(original.pokemonMoving(id, back, time), side(id, back));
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

  if (choice.show !== "original") load();

  return {
    dev, packs, original, themes, singles, tileInfo, readBlob, load, choose, put, remove, openBrowser,
    get show() { return choice.show; },
    get pack() { return packs.find((p) => p.folder === choice.pack); },
    get browserOpen() { return !!dialog && dialog.open; },
    sheet: (name) => sheets.get(name) || null,
    // True when the game is showing a drawing in place of this character.
    replaced: (name, w, h, cols, rows) => !!cell(name, w, h, 0, 0, cols, rows),
    scene: (biome) => cell("scene_" + biome, 320, 174),
    keepSheets() { wantSheets = true; return load(); },
    onChange(fn) { listeners.push(fn); }
  };
})();
