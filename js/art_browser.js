// The sprite browser (art.html): look through every piece of art, save it as a PNG, and try your own.
//
// The list is read from the game's own code and data each time, so new characters, tiles or items
// show up here by themselves. A name without a label below is shown with its underscores removed.
(function() {
  const byId = (id) => document.getElementById(id);
  if (!Art.dev) { // see art.js
    byId("off").hidden = false;
    byId("top").hidden = true;
    return;
  }
  const { MAPS } = GameMaps;

  const KINDS = [
    ["all", "All"], ["mine", "Mine"], ["character", "Characters"], ["portrait", "Portraits"], ["pokemon", "Pokémon"],
    ["tile", "Tiles"], ["object", "Objects"], ["item", "Items"], ["badge", "Badges"], ["scene", "Battle scenes"]
  ];
  const PEOPLE = {
    red: "Main character", red_bike: "Main character, bike", red_surf: "Main character, surfing", blue: "Rival",
    oak: "Prof. Oak", mom: "Mom", bug: "Bug catcher", jrtrainer: "Jr. trainer", oldman: "Old man", surge: "Lt. Surge",
    fuji: "Mr. Fuji", jiggly: "Jigglypuff on the map", rocket: "Team Rocket", clerk: "Shop clerk", aide: "Lab aide"
  };
  const OBJECTS = {
    pokeball: "Poké Ball, throwing", snorlax: "Snorlax, asleep on the road", boulder: "Boulder to push",
    bird_ice: "Articuno on the map", bird_elec: "Zapdos on the map", bird_fire: "Moltres on the map", mewtwo_ow: "Mewtwo on the map"
  };
  const SCENES = {
    grass: "Meadow", indoor: "Fights in a house", water: "Sea", tower: "Pokémon Tower", building: "Lab and offices",
    e4_ice: "Lorelei's room", e4_fight: "Bruno's room", e4_ghost: "Agatha's room", e4_dragon: "Lance's room", champion: "Champion's room"
  };
  const TILES = {
    grass: "Grass", ffloor: "Forest floor", tgrass: "Tall grass", ftgrass: "Tall grass, forest", path: "Path", plaza: "City paving",
    roof_city: "Roof, city", tower_crown: "Tower top", tfloor: "Tiled floor", fac_wall: "Factory wall", fac_desk: "Factory desk",
    fac_plant: "Potted plant", card_door: "Card key door", elev_door: "Elevator door", hedge: "Hedge", water: "Water",
    flw_r: "Flowers, red", flw_y: "Flowers, yellow", tree_l: "Tree", tree_d: "Tree, forest", ledge: "Ledge to jump", fence: "Fence",
    sign_l: "Sign", sign_d: "Sign, forest", roof_r: "Roof, red", roof_b: "Roof, blue", roof_g: "Roof, gray", roof_grn: "Roof, green",
    wall_h: "House wall", wall_s: "Stone wall", win_h: "House window", door_h: "House door", door_c: "Pokémon Center door",
    door_m: "Shop door", plate_c: "Pokémon Center sign", plate_m: "Shop sign", plate_g: "Gym sign", silph_roof: "Silph Co. roof",
    silph_glass: "Silph Co. windows", silph_wall: "Silph Co. wall", dept_roof: "Department store roof", dept_win: "Department store window",
    game_roof: "Game Corner roof", game_win: "Game Corner window", dojo_roof: "Dojo roof", safari_roof: "Safari lodge roof",
    timber_wall: "Timber wall", wood: "Wood floor", gfloor: "Gym floor", iwall: "Inside wall", gwall: "Gym wall", mat: "Door mat",
    table: "Table", cnt_r: "Counter, red", cnt_b: "Counter, blue", heal: "Healing machine", books: "Shelf", pc: "PC", tv: "TV", bed: "Bed",
    st_d: "Stairs down", st_u: "Stairs up", rock: "Rock", statue: "Statue", ball_t: "Item ball on a table", ball_f: "Item ball",
    cfloor: "Cave floor", cwall: "Cave wall", lad_d: "Ladder down", lad_u: "Ladder up", fossil: "Fossil", tele: "Teleporter",
    cut_tree: "Tree to cut", trash_can: "Trash can", elec_bar: "Electric barrier", ship_deck: "Ship deck", ship_carp: "Ship carpet",
    ship_wall: "Ship wall", ship_port: "Ship porthole", ug_floor: "Tunnel floor", bike_disp: "Bike on display", hole_exit: "Hole in the floor",
    spin_u: "Spinner, up", spin_d: "Spinner, down", spin_l: "Spinner, left", spin_r: "Spinner, right", spin_s: "Spinner, stop",
    rh_flr: "Hideout floor", rh_wall: "Hideout wall", slot_m: "Slot machine", r_post: "Rocket poster", vend_m: "Vending machine",
    tomb: "Gravestone", hpad: "Healing pad"
  };
  const THEMES = {
    default: "", house: "house", center: "Pokémon Center", mart: "shop", lab: "lab", mansion: "mansion", dojo: "dojo",
    gym_rock: "Pewter Gym", gym_water: "Cerulean Gym", gym_electric: "Vermilion Gym", gym_grass: "Celadon Gym", gym_poison: "Fuchsia Gym",
    gym_psychic: "Saffron Gym", gym_fire: "Cinnabar Gym", gym_ground: "Viridian Gym", route_pier: "piers", route_coast: "coast",
    route_cycling: "Cycling Road", route_sea: "sea routes", route_mid: "Routes 5 to 11"
  };
  const plain = (id) => id.charAt(0).toUpperCase() + id.slice(1).replace(/_/g, " ");

  // ---- The list of pieces ----
  // { name, kind, label, w, h, cols, rows, frame(col, row), moves, seen, layout, note }
  const pieces = [];
  function add(piece) {
    const p = { cols: 1, rows: 1, moves: false, seen: new Set(), layout: "", note: "", ...piece, kind: piece.name.split("_")[0] };
    pieces.push(p);
    return p;
  }
  // The names a getter knows, read from its code, plus any others that the maps use.
  const known = (getter, pattern, used) => [...new Set([...[...getter.toString().matchAll(pattern)].map((m) => m[1]), ...used])];

  const peopleSeen = new Map(), fightersSeen = new Map(), tiles = new Map();
  const note = (map, key, place) => { if (!map.has(key)) map.set(key, new Set()); map.get(key).add(place); };
  for (const [id, map] of Object.entries(MAPS)) {
    const place = map.name || plain(id);
    for (const npc of map.npcs || []) {
      note(peopleSeen, npc.style, place);
      if (npc.trainer && npc.trainer.portrait) note(fightersSeen, npc.trainer.portrait, place);
    }
    const theme = Tiles.themeFor(id);
    for (const code of new Set(map.grid.flatMap((row) => [...row]))) {
      const info = Art.tileInfo(code, theme);
      if (!tiles.has(info.first)) tiles.set(info.first, { info, seen: new Set() });
      tiles.get(info.first).seen.add(place);
    }
  }

  function buildList() {
    const FACING = ["down", "up", "left", "right"];
    const walkers = ["red", "red_bike", "red_surf"];
    const onMap = [...peopleSeen.keys()].filter((s) => !Art.singles.has("object_" + s));
    for (const id of new Set([...walkers, ...known(Art.original.character, /^\s+(\w+):\s*\{\s*(?:hat|special):/gm, onMap)])) {
      const walks = walkers.includes(id);
      add({
        name: "character_" + id, label: PEOPLE[id] || plain(id), w: 16, h: 20, cols: 3, rows: 4,
        frame: (col, row) => Art.original.character(id, FACING[row], col),
        moves: walks, seen: peopleSeen.get(id),
        layout: "Across: standing, step 1, step 2. Down: facing you, facing away, left, right.",
        note: walks ? "" : "The game only shows this one standing still, so only the first column matters."
      });
    }
    for (const id of known(Art.original.portrait, /who === "(\w+)"/g, fightersSeen.keys())) {
      add({ name: "portrait_" + id, label: (PEOPLE[id] || plain(id)) + ", portrait", w: 48, h: 56, frame: () => Art.original.portrait(id), seen: fightersSeen.get(id) });
    }
    for (const [id, sp] of Object.entries(GameData.SPECIES)) {
      for (const back of [false, true]) {
        add({
          name: "pokemon_" + id + (back ? "_back" : "_front"), label: plain(sp.name.toLowerCase()) + (back ? ", back" : ""), w: 80, h: 80,
          frame: () => Art.original.pokemon(id, back),
          note: ["charizard", "alakazam"].includes(id) || (id === "starmie" && !back)
            ? "The original has a small moving glint or flame in battle. A drawing of yours stays still." : ""
        });
      }
    }
    for (const [name, { info, seen }] of tiles) {
      const theme = Art.themes.find((t) => name.endsWith("_" + t)) || "default";
      const base = name.slice(5).replace(new RegExp("_" + theme + "$"), "");
      const n = info.frames.length;
      add({
        name, label: (TILES[base] || plain(base)) + (THEMES[theme] ? ", " + THEMES[theme] : ""), w: 16, h: 16, cols: n,
        frame: (col) => info.frames[col], moves: info.moves, seen,
        layout: n === 1 ? "" : info.moves ? n + " pictures side by side, played one after the other." : n + " versions side by side, mixed over the map."
      });
    }
    for (const [name, { cols, draw }] of Art.singles) {
      const id = name.slice(name.indexOf("_") + 1);
      const first = draw(0);
      add({
        name, label: name.startsWith("badge_") ? plain(id) + " Badge" : OBJECTS[id] || plain(id), w: first.width, h: first.height, cols, frame: (col) => draw(col), moves: cols > 1,
        seen: peopleSeen.get(id), layout: cols > 1 ? cols + " pictures side by side, played one after the other." : ""
      });
    }
    for (const [id, item] of Object.entries(GameData.ITEMS)) {
      add({ name: "item_" + id, label: item.name || plain(id), w: 16, h: 16, frame: () => Art.original.item(id) });
    }
    for (const id of Battle.SCENES) {
      add({
        name: "scene_" + id, label: SCENES[id] || plain(id), w: 320, h: 174,
        frame: () => { const c = Pixel.makeCanvas(320, 174); Battle.drawBackground(c.getContext("2d"), id, 0); return c; },
        note: "Clouds, waves and light move in the original. A drawing of yours stays still. Keep the two pads where they are: the fighters stand on them."
      });
    }
  }

  // ---- Pictures ----
  function originalSheet(p) {
    const c = Pixel.makeCanvas(p.w * p.cols, p.h * p.rows);
    const ctx = c.getContext("2d");
    for (let row = 0; row < p.rows; row++) for (let col = 0; col < p.cols; col++) ctx.drawImage(p.frame(col, row), col * p.w, row * p.h);
    return c;
  }
  const fits = (p, image) => image.width === p.w * p.cols && image.height === p.h * p.rows;
  const mineSheet = (p) => copySheet(p, Art.sheet(p.name));
  const gameSheet = (p) => copySheet(p, Art.gameSheet(p.name)); // finished art that every player sees
  function copySheet(p, sheet) {
    if (!sheet || !fits(p, sheet.image)) return null;
    const c = Pixel.makeCanvas(sheet.image.width, sheet.image.height);
    c.getContext("2d").drawImage(sheet.image, 0, 0);
    return c;
  }
  function enlarge(canvas, picture, x, y, w, h, by) {
    canvas.width = w * by;
    canvas.height = h * by;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(picture, x, y, w, h, 0, 0, w * by, h * by);
    return ctx;
  }

  // ---- The page ----
  let kind = "all";
  const isMine = (p) => !!Art.sheet(p.name);
  const searchText = new Map();

  function makeSwitch() {
    byId("show").replaceChildren("Game shows ", ...Art.shows.map(([show, label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = plain(label.toLowerCase());
      b.setAttribute("aria-pressed", String(Art.show === show));
      b.addEventListener("click", () => Art.choose(show));
      return b;
    }));
  }

  function makeKinds() {
    byId("kinds").replaceChildren(...KINDS.map(([id, label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = id === "mine" ? label + " (" + pieces.filter(isMine).length + ")" : label;
      b.setAttribute("aria-pressed", String(kind === id));
      b.addEventListener("click", () => { kind = id; makeKinds(); makeList(); window.scrollTo(0, 0); });
      return b;
    }));
  }

  function thumb(box, p) {
    const sheet = mineSheet(p) || gameSheet(p) || originalSheet(p);
    const c = document.createElement("canvas");
    enlarge(c, sheet, 0, 0, p.w, p.h, Math.max(1, Math.floor(80 / Math.max(p.w, p.h))));
    box.replaceChildren(c);
  }
  // Drawing all of them at once is slow on a phone: draw each when it comes near the screen.
  const watcher = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      watcher.unobserve(e.target);
      thumb(e.target, e.target.piece);
    }
  }, { rootMargin: "300px" });

  function makeList() {
    const words = byId("find").value.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = pieces.filter((p) => (kind === "all" || (kind === "mine" ? isMine(p) : p.kind === kind)) &&
      words.every((w) => searchText.get(p).includes(w)));
    watcher.disconnect();
    byId("list").replaceChildren(...shown.map((p) => {
      const b = document.createElement("button");
      const box = document.createElement("span");
      const label = document.createElement("span");
      b.type = "button";
      b.classList.toggle("mine", isMine(p));
      box.className = "thumb";
      box.piece = p;
      label.textContent = p.label;
      b.append(box, label);
      if (isMine(p) || gameSheet(p)) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = !isMine(p) ? "In the game" : mineSheet(p) ? "Yours" : "Wrong size";
        b.append(tag);
      }
      b.addEventListener("click", () => openPiece(p));
      watcher.observe(box);
      return b;
    }));
    byId("count").textContent = shown.length ? shown.length + (shown.length === 1 ? " piece" : " pieces")
      : kind === "mine" && !words.length ? "Nothing here yet. Open a piece and choose Load my PNG." : "Nothing matches.";
  }

  // ---- One piece ----
  const dialog = byId("piece");
  let open = null, version = "original", grid = true, timer = 0;

  function say(text, good = false) {
    byId("said").textContent = text;
    byId("said").classList.toggle("good", good);
  }

  function openPiece(p) {
    open = p;
    version = mineSheet(p) ? "mine" : "game";
    say("");
    dialog.showModal();
    drawPiece();
    dialog.scrollTop = 0;
  }

  const pieceSheet = () => ({ original: originalSheet, game: gameSheet, mine: mineSheet })[version](open);

  function drawPiece() {
    const p = open;
    const own = Art.sheet(p.name);
    const mine = mineSheet(p), game = gameSheet(p);
    if (version === "mine" && !mine) version = "game";
    if (version === "game" && !game) version = "original";
    const sheet = pieceSheet();
    const W = sheet.width, H = sheet.height;

    byId("p-label").textContent = p.label;
    byId("p-which").hidden = !mine && !game;
    byId("p-game").hidden = !game;
    byId("p-mine").hidden = !mine;
    for (const v of ["original", "game", "mine"]) byId("p-" + v).setAttribute("aria-pressed", String(version === v));
    byId("p-grid").setAttribute("aria-pressed", String(grid));
    byId("p-save").textContent = version === "mine" ? "Save my PNG" : "Save PNG";
    byId("p-load").textContent = own ? "Load a new version" : "Load my PNG";
    byId("p-remove").hidden = !own || own.from !== "device";
    byId("p-layout").textContent = p.layout;
    byId("p-layout").hidden = !p.layout;
    byId("p-size").textContent = `${W} × ${H} pixels` + (p.cols * p.rows > 1 ? `, each picture ${p.w} × ${p.h}` : "");
    byId("p-name").textContent = p.name + ".png";
    byId("p-note").textContent = p.note;
    byId("p-note").hidden = !p.note;
    const seen = [...(p.seen || [])];
    byId("p-seen").textContent = seen.slice(0, 4).join(", ") + (seen.length > 4 ? ` and ${seen.length - 4} more` : "");
    byId("p-seen").hidden = byId("p-seen-label").hidden = !seen.length;
    if (own && !mine && !byId("said").textContent) say(wrongSize(p, own.image));

    // As large as fits, in whole steps, so every pixel is the same size.
    const room = Math.min(736, document.documentElement.clientWidth - 24);
    const by = Math.max(1, Math.min(16, Math.floor(room / W), Math.floor(620 / H)));
    const canvas = byId("sheet");
    const ctx = enlarge(canvas, sheet, 0, 0, W, H, by);
    canvas.setAttribute("aria-label", p.label + { original: ", original", game: ", in the game", mine: ", your version" }[version]);
    byId("p-grid").hidden = by < 4;
    if (grid && by >= 4) {
      const lines = (everyX, everyY, color, thick) => {
        ctx.fillStyle = color;
        for (let x = everyX; x < W; x += everyX) ctx.fillRect(x * by, 0, thick, H * by);
        for (let y = everyY; y < H; y += everyY) ctx.fillRect(0, y * by, W * by, thick);
      };
      lines(1, 1, "rgba(90,70,130,0.35)", 1);
      lines(p.w, p.h, "#7c4dff", 2);
    }
    play(p, sheet);
  }

  // Pieces that move are also played: people walk in all four directions.
  function play(p, sheet) {
    clearInterval(timer);
    const canvas = byId("moving");
    canvas.hidden = !p.moves;
    if (!p.moves) return;
    const by = Math.max(1, Math.floor(80 / Math.max(p.w, p.h)));
    const steps = p.rows > 1 ? [0, 1, 0, 2] : Array.from({ length: p.cols }, (_, i) => i);
    let turn = 0;
    const draw = () => {
      const col = steps[turn++ % steps.length];
      canvas.width = p.w * by * p.rows;
      canvas.height = p.h * by;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      for (let row = 0; row < p.rows; row++) ctx.drawImage(sheet, col * p.w, row * p.h, p.w, p.h, row * p.w * by, 0, p.w * by, p.h * by);
    };
    draw();
    timer = setInterval(draw, p.rows > 1 ? 160 : 450);
  }

  function wrongSize(p, image, result = "the game doesn't use it") {
    const W = p.w * p.cols, H = p.h * p.rows;
    const times = image.width / W;
    const hint = times > 1 && Number.isInteger(times) && image.height === H * times
      ? ` It is exactly ${times} times too big, so export it again at its real size (1x, or 100%).` : "";
    return `Your picture is ${image.width} × ${image.height} pixels and this one has to be ${W} × ${H}, so ${result}.${hint}`;
  }

  async function loadMine(file) {
    const p = open;
    let image, copy;
    try {
      const bytes = await file.arrayBuffer();
      if (String.fromCharCode(...new Uint8Array(bytes).slice(1, 4)) !== "PNG") throw new Error("not a PNG");
      copy = new Blob([bytes], { type: "image/png" });
      image = await Art.readBlob(copy);
    } catch (_) {
      return say("That file isn't a PNG picture that I can open. Export your drawing as a PNG and load that.");
    }
    if (!fits(p, image)) return say(wrongSize(p, image, "it wasn't loaded"));
    try {
      await Art.put(p.name, copy);
    } catch (_) {
      return say("This browser wouldn't keep the picture. A private window or full storage can cause that.");
    }
    await Art.choose(Art.pack.folder);
    if (open !== p || !mineSheet(p)) return; // closed or removed meanwhile
    version = "mine";
    drawPiece();
    const ctx = mineSheet(p).getContext("2d");
    const px = ctx.getImageData(0, 0, p.w * p.cols, p.h * p.rows).data;
    let clear = p.kind === "tile" || p.kind === "scene";
    for (let i = 3; i < px.length && !clear; i += 4) clear = px[i] < 255;
    if (clear) say("Loaded. The game on this device now shows your version.", true);
    else say("Loaded, but nothing in it is see-through, so it will show as a solid box. Erase the background and load it again.");
  }

  for (const v of ["original", "game", "mine"]) byId("p-" + v).addEventListener("click", () => { version = v; drawPiece(); });
  byId("p-grid").addEventListener("click", () => { grid = !grid; drawPiece(); });
  byId("p-save").addEventListener("click", () => {
    const name = open.name + ".png";
    pieceSheet().toBlob((blob) => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      say(`${name} is saved in your downloads. Keep its size when you export it from your pixel tool.`, true);
    }, "image/png");
  });
  byId("p-load").addEventListener("click", () => byId("p-file").click());
  byId("p-file").addEventListener("change", () => {
    const file = byId("p-file").files[0];
    if (file) loadMine(file);
    byId("p-file").value = ""; // so the same file can be picked again after another edit
  });
  byId("p-remove").addEventListener("click", async () => {
    await Art.remove(open.name);
    drawPiece();
    say("Removed from this device.", true);
  });
  dialog.addEventListener("close", () => { clearInterval(timer); open = null; });
  window.addEventListener("resize", () => { if (open) drawPiece(); });
  byId("find").addEventListener("input", makeList);

  const host = window.parent !== window && window.parent.document.getElementById("art-browser");
  byId("close").hidden = !host;
  byId("close").addEventListener("click", () => host.close());

  buildList();
  for (const p of pieces) searchText.set(p, [p.label, p.name, ...(p.seen || [])].join(" ").toLowerCase());
  Art.onChange(() => {
    makeSwitch(); makeKinds(); makeList();
    if (open) drawPiece();
  });
  makeSwitch(); makeKinds(); makeList();
  Art.keepSheets();
})();
