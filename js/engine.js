// Main Game Engine: Title Screen, Oak Intro, Overworld, Story Events, Menus, Save/Load & Input
(function () {
  const SAVE_KEY = 'pokemon_red_pixel_remake_v1';
  const canvas = document.getElementById('game');
  const secretMenu = document.getElementById('nontendo-menu');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // ---- OPTIONS (persisted in localStorage) ----
  const OPT_KEY = 'pokemon_red_options_v1';
  const options = {
    textSpeed: 'NORMAL', // SLOW | NORMAL | FAST
    battleAnim: true, // true = ON, false = OFF
    muted: false, // false = ON, true = MUTE
    frameMode: 'auto', // auto | on | off
    dayTint: 'subtle', // off | subtle | full
    showFastForward: false,
    showQuickSave: false,
    showTownMap: false,
    fastForwardSpeed: 2,
    autoSaveEnabled: true,
    autoSaveMinutes: 5,
    portraitTopOffset: null,
    portraitShift: 0,
    couchView: false,
  };
  try {
    const savedOpt = JSON.parse(localStorage.getItem(OPT_KEY) || 'null');
    if (savedOpt && typeof savedOpt === 'object') {
      if (['SLOW', 'NORMAL', 'FAST'].includes(savedOpt.textSpeed))
        options.textSpeed = savedOpt.textSpeed;
      if (typeof savedOpt.battleAnim === 'boolean')
        options.battleAnim = savedOpt.battleAnim;
      if (typeof savedOpt.muted === 'boolean') options.muted = savedOpt.muted;
      if (['auto', 'on', 'off'].includes(savedOpt.frameMode))
        options.frameMode = savedOpt.frameMode;
      if (['off', 'subtle', 'full'].includes(savedOpt.dayTint))
        options.dayTint = savedOpt.dayTint;
      for (const key of [
        'showFastForward',
        'showQuickSave',
        'showTownMap',
        'autoSaveEnabled',
        'couchView',
      ]) {
        if (typeof savedOpt[key] === 'boolean') options[key] = savedOpt[key];
      }
      if ([2, 3, 4, 6, 8].includes(savedOpt.fastForwardSpeed))
        options.fastForwardSpeed = savedOpt.fastForwardSpeed;
      if (
        Number.isFinite(savedOpt.autoSaveMinutes) &&
        savedOpt.autoSaveMinutes >= 0.1 &&
        savedOpt.autoSaveMinutes <= 1440
      ) {
        options.autoSaveMinutes = savedOpt.autoSaveMinutes;
      }
      if (
        Number.isInteger(savedOpt.portraitTopOffset) &&
        savedOpt.portraitTopOffset >= -120 &&
        savedOpt.portraitTopOffset <= 280
      ) {
        if (savedOpt.portraitTopOffset < 0)
          options.portraitShift = savedOpt.portraitTopOffset;
        else options.portraitTopOffset = savedOpt.portraitTopOffset;
      } else if ([600, 680, 760].includes(savedOpt.portraitHeightLimit)) {
        const portraitHeight = Math.min(
          880,
          Math.max(window.innerHeight, window.innerWidth),
        );
        options.portraitTopOffset = Math.max(
          0,
          portraitHeight - savedOpt.portraitHeightLimit,
        );
      }
      if (
        Number.isInteger(savedOpt.portraitShift) &&
        savedOpt.portraitShift >= -120 &&
        savedOpt.portraitShift <= 120
      ) {
        options.portraitShift = savedOpt.portraitShift;
      }
    }
  } catch (_) {}
  window.GameOptions = options;
  function saveOptions() {
    try {
      localStorage.setItem(OPT_KEY, JSON.stringify(options));
    } catch (_) {}
  }
  if (options.muted) GameAudio.setMuted(true);

  // ---- SCALING (integer on desktop, crisp bezel-fit inside Atomic Purple frame) ----
  let forcedScale = 0; // 0 = auto
  const MIN_SIDE = 134; // landscape: narrowest side that still holds full-size controls
  function cssPixels(el, ...props) {
    const css = getComputedStyle(el);
    return props.reduce((sum, prop) => sum + (parseFloat(css[prop]) || 0), 0);
  }

  function updateCanvasScale() {
    const inGb = document.documentElement.classList.contains('gb-active');
    const extras = document.getElementById('gb-extra-controls');
    const extraHeight = extras.hidden
      ? 0
      : extras.offsetHeight + cssPixels(extras, 'marginTop', 'marginBottom');
    if (inGb) {
      const land = document.documentElement.classList.contains('gb-landscape');
      const shell = document.getElementById('gb-shell');
      const stage = document.getElementById('stage');
      const logo = document.querySelector('.nontendo-logo');
      const roomW =
        shell.clientWidth - cssPixels(shell, 'paddingLeft', 'paddingRight');
      // Portrait height changes move the shell; keep the LCD sized from the full frame.
      const portraitDown =
        !land && document.documentElement.classList.contains('gb-portrait')
          ? Math.max(0, parseFloat(getComputedStyle(shell).marginTop) || 0)
          : 0;
      const shellH = shell.clientHeight + portraitDown;
      const roomH = shellH - cssPixels(shell, 'paddingTop', 'paddingBottom');
      const stageW = cssPixels(
        stage,
        'paddingLeft',
        'paddingRight',
        'borderLeftWidth',
        'borderRightWidth',
      );
      const stageH = cssPixels(
        stage,
        'paddingTop',
        'paddingBottom',
        'borderTopWidth',
        'borderBottomWidth',
      );
      const logoHeight =
        logo.offsetHeight + cssPixels(logo, 'marginTop', 'marginBottom');
      let availW, availH;
      if (land) {
        // Fill the height. Margins, notches and the badge strip all come from the CSS.
        availW = Math.max(200, roomW - stageW - 2 * MIN_SIDE);
        availH = Math.max(120, roomH - stageH - logoHeight);
        const screenW = Math.floor(320 * Math.min(availW / 320, availH / 240));
        document.documentElement.style.setProperty(
          '--gb-side',
          (roomW - stageW - screenW) / 2 + 'px',
        );
      } else {
        const bezel = [
          ...stage.querySelectorAll('.gb-bezel-top, .gb-bezel-brand'),
        ].reduce(
          (sum, el) =>
            sum + el.offsetHeight + cssPixels(el, 'marginTop', 'marginBottom'),
          0,
        );
        const deck = document.getElementById('gb-controls');
        const deckHeight =
          cssPixels(deck, 'paddingTop', 'paddingBottom', 'rowGap') +
          deck.querySelector('.gb-main-row').offsetHeight +
          deck.querySelector('.gb-bottom-row').offsetHeight;
        availW = roomW - stageW;
        availH = Math.max(
          1,
          Math.min(
            shellH * 0.4,
            roomH - stageH - bezel - logoHeight - deckHeight - extraHeight,
          ),
        );
      }
      const ratio = Math.min(availW / 320, availH / 240);
      canvas.style.width = Math.floor(320 * ratio) + 'px';
      canvas.style.height = Math.floor(240 * ratio) + 'px';
      return;
    }
    const maxW = window.innerWidth - 48;
    const maxH = window.innerHeight - 88 - extraHeight;
    const autoS = Math.max(
      1,
      Math.min(Math.floor(maxW / 320), Math.floor(maxH / 240)),
    );
    const s = forcedScale > 0 ? forcedScale : autoS;
    canvas.style.width = 320 * s + 'px';
    canvas.style.height = 240 * s + 'px';
    const btn = document.getElementById('btn-scale');
    if (btn)
      btn.textContent =
        forcedScale > 0 ? 'Scale: ' + s + 'x' : 'Scale: Auto (' + s + 'x)';
  }
  window.addEventListener('resize', updateCanvasScale);
  if (window.ResizeObserver)
    new ResizeObserver(updateCanvasScale).observe(
      document.getElementById('gb-shell'),
    );
  updateCanvasScale();

  const btnMute = document.getElementById('btn-mute');
  if (btnMute)
    btnMute.addEventListener('click', () => {
      options.muted = !GameAudio.isMuted();
      GameAudio.setMuted(options.muted);
      saveOptions();
    });
  const btnScale = document.getElementById('btn-scale');
  if (btnScale)
    btnScale.addEventListener('click', () => {
      forcedScale = (forcedScale + 1) % 5; // 0=auto,1,2,3,4
      updateCanvasScale();
    });

  // ---- GAME STATE ----
  const game = {
    mode: 'boot_intro', // boot_intro | title | main_menu | options | intro | overworld | battle | menu | shop | victory
    bootT: 0,
    bootStarSfx: false,
    bootClashSfx: false,
    mainMenuIdx: 0,
    townMapIdx: 0,
    optIdx: 0,
    optReturnMode: 'main_menu',
    jukeIdx: 0,
    jukePlaying: null,
    tmItem: null,
    tmPartyIdx: 0,
    tmMsg: '',
    saveMeta: null,
    time: 0,
    playTime: 0,
    badgePolish: 0,
    dexCheer: 0,
    playerName: 'RED',
    rivalName: 'BLUE',
    money: 3000,
    badges: [],
    party: [],
    pcBox: [],
    bag: {},
    dexSeen: {},
    dexCaught: {},
    flags: {},
    mapId: 'reds_house_2f',
    px: 3,
    py: 4,
    pDir: 'down',
    moving: false,
    moveFromX: 3,
    moveFromY: 4,
    moveToX: 3,
    moveToY: 4,
    moveT: 0,
    moveDur: 0.16,
    jumping: false,
    stepPhase: 0,
    stepCount: 0,

    // UI overlays
    dialogQueue: [],
    curDialog: '',
    dialogChars: 0,
    afterDialog: null,
    choice: null,
    fade: null,
    shutter: null,
    banner: null,
    alertBubble: null,
    cutTrees: new Set(),
    vermilionPuzzle: null,
    shopStock: null,
    spinning: null,
    towerPadHealed: false,

    // Title & Intro state
    titleIdx: 0,
    titleSeq: [],
    titleSparkle: false,
    glitchFx: 0,
    musicFx: 0,
    haunterFx: 0,
    mewFx: 0,
    towerInspects: 0,
    hasSave: false,
    introStep: 0,
    introChoiceIdx: 0,
    naming: null, // { title, buf, cursor, lower, onDone(name) }

    // Menus
    menuSub: 'main',
    menuIdx: 0,
    subIdx: 0,
    shopIdx: 0,

    markSeen(id) {
      this.dexSeen[id] = true;
    },
    markCaught(id) {
      this.dexSeen[id] = true;
      this.dexCaught[id] = true;
    },
    addItem(id, qty = 1) {
      this.bag[id] = (this.bag[id] || 0) + qty;
    },
    consumeItem(id, qty = 1) {
      if (!this.bag[id]) return false;
      this.bag[id] -= qty;
      if (this.bag[id] <= 0) delete this.bag[id];
      return true;
    },
    getBagList() {
      return Object.entries(this.bag)
        .filter(([, q]) => q > 0)
        .map(([id, qty]) => ({ id, qty }));
    },
    healParty() {
      for (const m of this.party) {
        m.hp = m.maxHp;
        m.status = null;
        for (const mv of m.moves) mv.pp = mv.maxPp;
      }
    },
  };

  function fmt(str) {
    return String(str)
      .replace(/\{PLAYER\}/g, game.playerName)
      .replace(/\{RIVAL\}/g, game.rivalName);
  }

  function refreshSaveMeta() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      game.hasSave = !!raw;
      if (raw) {
        const d = JSON.parse(raw);
        game.saveMeta = {
          name: d.playerName || 'RED',
          badges: (d.badges || []).length,
          dexCaught: Object.keys(d.dexCaught || {}).length,
          dexSeen: Object.keys(d.dexSeen || {}).length,
          party: (d.party || []).slice(0, 6).map((p) => p.id),
          mapId: d.mapId || 'pallet_town',
        };
      } else {
        game.saveMeta = null;
      }
    } catch (_) {
      game.hasSave = false;
      game.saveMeta = null;
    }
  }

  let autoSaveElapsed = 0;
  let nextAutoSaveAttempt = 0;
  function resetAutoSaveClock() {
    autoSaveElapsed = 0;
    nextAutoSaveAttempt = 0;
  }

  const saveModes = new Set(['overworld', 'menu', 'shop', 'pc', 'town_map']);
  function canSaveNow() {
    return (
      saveModes.has(game.mode) &&
      !game.moving &&
      !game.spinning &&
      !game.flyAnim &&
      !game.fade &&
      !game.shutter &&
      !game.curDialog &&
      !game.choice &&
      !game.anneDepartureDelay
    );
  }

  function openQuickMap() {
    if (game.mode !== 'overworld' || !canSaveNow()) return false;
    openTownMap();
    return true;
  }

  function saveGame() {
    try {
      const payload = {
        playerName: game.playerName,
        rivalName: game.rivalName,
        money: game.money,
        badges: game.badges,
        party: game.party,
        pcBox: game.pcBox,
        bag: game.bag,
        dexSeen: game.dexSeen,
        dexCaught: game.dexCaught,
        flags: game.flags,
        mapId: game.mapId,
        px: game.px,
        py: game.py,
        pDir: game.pDir,
        playTime: Math.floor(game.playTime || 0),
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      game.hasSave = true;
      resetAutoSaveClock();
      return true;
    } catch {
      return false;
    }
  }

  function saveCheckpoint() {
    if (options.autoSaveEnabled) saveGame();
  }

  function getSaveFile() {
    try {
      return localStorage.getItem(SAVE_KEY);
    } catch {
      return null;
    }
  }

  function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function validSavedPokemon(mon) {
    return (
      isRecord(mon) &&
      typeof mon.id === 'string' &&
      Object.hasOwn(GameData.SPECIES, mon.id) &&
      [
        mon.hp,
        mon.maxHp,
        mon.atk,
        mon.def,
        mon.spd,
        mon.spc,
        mon.level,
        mon.exp,
      ].every(Number.isFinite) &&
      isRecord(mon.ivs) &&
      [mon.ivs.hp, mon.ivs.atk, mon.ivs.def, mon.ivs.spd, mon.ivs.spc].every(
        Number.isFinite,
      ) &&
      Array.isArray(mon.moves) &&
      mon.moves.every(
        (mv) =>
          isRecord(mv) &&
          typeof mv.id === 'string' &&
          Object.hasOwn(GameData.MOVES, mv.id) &&
          Number.isFinite(mv.pp) &&
          Number.isFinite(mv.maxPp),
      )
    );
  }

  function parseSaveFile(raw) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return null;
    }
    if (
      !isRecord(data) ||
      typeof data.playerName !== 'string' ||
      typeof data.mapId !== 'string' ||
      !Number.isInteger(data.px) ||
      !Number.isInteger(data.py) ||
      !Array.isArray(data.party) ||
      data.party.length > 6 ||
      !data.party.every(validSavedPokemon) ||
      !isRecord(data.flags)
    )
      return null;
    if (
      !Object.hasOwn(GameMaps.MAPS, data.mapId) &&
      !['route_2_south', 'route_2_north'].includes(data.mapId)
    )
      return null;
    if (
      (data.rivalName != null && typeof data.rivalName !== 'string') ||
      (data.money != null && !Number.isFinite(data.money)) ||
      (data.playTime != null && !Number.isFinite(data.playTime)) ||
      (data.pDir != null &&
        !['up', 'down', 'left', 'right'].includes(data.pDir)) ||
      (data.badges != null &&
        (!Array.isArray(data.badges) ||
          !data.badges.every((badge) => typeof badge === 'string'))) ||
      (data.pcBox != null &&
        (!Array.isArray(data.pcBox) || !data.pcBox.every(validSavedPokemon)))
    )
      return null;
    if (
      ![
        data.bag,
        data.dexSeen,
        data.dexCaught,
        data.flags.trainersDefeated,
        data.flags.itemsTaken,
        data.flags.itemsPicked,
        data.flags.visitedMaps,
      ].every((value) => value == null || isRecord(value))
    )
      return null;
    if (
      data.bag &&
      !Object.values(data.bag).every((qty) => Number.isInteger(qty) && qty >= 0)
    )
      return null;
    return data;
  }

  function replaceSaveFile(raw) {
    if (!parseSaveFile(raw)) return false;
    try {
      localStorage.setItem(SAVE_KEY, raw);
    } catch {
      return false;
    }
    window.location.reload();
    return true;
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const d = JSON.parse(raw);
      Object.assign(game, {
        playerName: d.playerName || 'RED',
        rivalName: d.rivalName || 'BLUE',
        money: d.money ?? 3000,
        badges: d.badges || [],
        party: d.party || [],
        pcBox: d.pcBox || [],
        bag: d.bag || {},
        dexSeen: d.dexSeen || {},
        dexCaught: d.dexCaught || {},
        flags: {
          ...d.flags,
          trainersDefeated: d.flags?.trainersDefeated || {},
          itemsTaken: d.flags?.itemsTaken || d.flags?.itemsPicked || {},
        },
        mapId: d.mapId || 'pallet_town',
        px: d.px ?? 5,
        py: d.py ?? 6,
        pDir: d.pDir || 'down',
        playTime: d.playTime || 0,
      });
      if (game.mapId === 'route_2_south' || game.mapId === 'route_2_north') {
        game.mapId = 'route_2';
        game.px = 8;
        game.py = 50;
      }
      if (!GameMaps.MAPS[game.mapId]) {
        game.mapId = 'pallet_town';
        game.px = 5;
        game.py = 6;
      }
      const lm = GameMaps.MAPS[game.mapId];
      if (
        game.py < 0 ||
        game.py >= lm.grid.length ||
        game.px < 0 ||
        game.px >= lm.grid[0].length ||
        isBlocked(lm, game.px, game.py)
      ) {
        const safe =
          lm.warps && lm.warps[0]
            ? { x: lm.warps[0].x, y: Math.max(1, lm.warps[0].y - 1) }
            : { x: 5, y: 6 };
        game.px = safe.x;
        game.py = safe.y;
      }
      enterMap(game.mapId, game.px, game.py, game.pDir, false);
      game.mode = 'overworld';
      resetAutoSaveClock();
      return true;
    } catch {
      return false;
    }
  }

  function startNewGame() {
    game.playerName = 'RED';
    game.rivalName = 'BLUE';
    game.money = 3000;
    game.badges = [];
    game.party = [];
    game.pcBox = [];
    game.bag = { potion: 1 };
    game.dexSeen = {};
    game.dexCaught = {};
    game.flags = { trainersDefeated: {}, itemsTaken: {} };
    game.playTime = 0;
    resetAutoSaveClock();
    beginOakIntro();
  }

  function beginOakIntro() {
    game.mode = 'intro';
    game.introStep = 0;
    game.introChoiceIdx = 0;
    GameAudio.playMusic('professor_oak');
    runIntroStep();
  }

  // ---- AUTHENTIC PROF. OAK INTRO SEQUENCE ----
  const PLAYER_PRESETS = ['NEW NAME', 'RED', 'ASH', 'DANNY'];
  const RIVAL_PRESETS = ['NEW NAME', 'BLUE', 'GARY', 'GREEN'];
  const NAME_UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ -!?'.split('');
  const NAME_LOWER = 'abcdefghijklmnopqrstuvwxyz -!?'.split('');
  function openNamingScreen(title, fallback, onDone) {
    game.naming = { title, buf: '', cursor: 0, lower: false, fallback, onDone };
  }

  function runIntroStep() {
    if (game.introStep === 0) {
      openDialog(
        [
          'Hello there! Welcome to the world of POKéMON!',
          'My name is OAK! People call me the POKéMON PROF!',
        ],
        () => {
          game.introStep = 1;
          runIntroStep();
        },
      );
    } else if (game.introStep === 1) {
      openDialog(
        [
          'This world is inhabited by creatures called POKéMON!',
          'For some people, POKéMON are pets. Others use them for fights.',
          'Myself... I study POKéMON as a profession.',
        ],
        () => {
          game.introStep = 2;
          runIntroStep();
        },
      );
    } else if (game.introStep === 2) {
      openDialog(['First, what is your name?'], () => {
        game.choice = {
          options: PLAYER_PRESETS,
          idx: 0,
          onPick: (i) => {
            if (PLAYER_PRESETS[i] === 'NEW NAME') {
              openNamingScreen('YOUR NAME?', 'RED', (nm) => {
                game.playerName = nm;
                game.introStep = 3;
                openDialog(
                  ['Right! So your name is ' + game.playerName + '!'],
                  runIntroStep,
                );
              });
            } else {
              game.playerName = PLAYER_PRESETS[i];
              game.introStep = 3;
              openDialog(
                ['Right! So your name is ' + game.playerName + '!'],
                runIntroStep,
              );
            }
          },
        };
      });
    } else if (game.introStep === 3) {
      openDialog(
        [
          "This is my grandson. He's been your rival since you were a baby.",
          '...Erm, what is his name again?',
        ],
        () => {
          game.choice = {
            options: RIVAL_PRESETS,
            idx: 0,
            onPick: (i) => {
              const finishRival = (nm) => {
                game.rivalName = nm;
                game.introStep = 4;
                openDialog(
                  [
                    "That's right! I remember now! His name is " +
                      game.rivalName +
                      '!',
                    game.playerName +
                      '! Your very own POKéMON legend is about to unfold!',
                    "A world of dreams and adventures with POKéMON awaits! Let's go!",
                  ],
                  () => {
                    transitionToMap('reds_house_2f', 3, 4, 'down');
                    game.mode = 'overworld';
                  },
                );
              };
              if (RIVAL_PRESETS[i] === 'NEW NAME')
                openNamingScreen("RIVAL's NAME?", 'BLUE', finishRival);
              else finishRival(RIVAL_PRESETS[i]);
            },
          };
        },
      );
    }
  }

  // ---- DIALOGUE & TRANSITIONS ----
  function openDialog(lines, cb) {
    game.dialogQueue = lines.map(fmt);
    game.afterDialog = cb || null;
    advanceDialog();
  }

  function advanceDialog() {
    if (game.dialogQueue.length === 0) {
      game.curDialog = '';
      const cb = game.afterDialog;
      game.afterDialog = null;
      if (cb) cb();
      return;
    }
    game.curDialog = game.dialogQueue.shift();
    game.dialogChars = 0;
  }

  function resolveOverworldMusic(mapId, m) {
    if (game.flags.surfing) return 'surf';
    if (game.flags.ridingBike && (!m || !m.indoor)) return 'bike';
    if (/hall_of_fame/.test(mapId)) return 'hall_of_fame';
    if (/_pokecenter/.test(mapId)) return 'pokemon_center';
    if (/lavender_town/.test(mapId)) return 'lavender';
    if (/pokemon_tower/.test(mapId)) return 'pokemon_tower';
    if (/oaks_lab|cinnabar_lab/.test(mapId)) return 'lab';
    if (/ss_anne/.test(mapId)) return 'ss_anne';
    if (/game_corner/.test(mapId)) return 'game_corner';
    if (/rocket_hideout/.test(mapId)) return 'rocket_hideout';
    if (/silph_co/.test(mapId)) return 'silph_co';
    if (/pokemon_mansion/.test(mapId)) return 'pokemon_mansion';
    if (
      /victory_road|indigo_plateau|loreleis_room|brunos_room|agathas_room|lances_room|champions_room/.test(
        mapId,
      )
    )
      return 'victory_road';
    if (/mt_moon|rock_tunnel|cerulean_cave|seafoam|diglett/.test(mapId))
      return 'cave';
    if (/viridian_forest/.test(mapId)) return 'forest';
    if (/_gym/.test(mapId)) return 'gym';
    if (/cerulean_city/.test(mapId)) return 'cerulean_city';
    if (/vermilion_city/.test(mapId)) return 'vermilion_city';
    if (/celadon_city/.test(mapId)) return 'celadon_city';
    if (/cinnabar_island/.test(mapId)) return 'cinnabar_island';
    if (
      /viridian_city|pewter_city|saffron_city|fuchsia_city/.test(mapId)
    )
      return 'city';
    if (/^route_/.test(mapId)) {
      const n = parseInt((mapId.match(/^route_(\d+)/) || [])[1] || '0', 10);
      if (n === 1 || n === 2) return 'route';
      if (n === 23) return 'victory_road';
      if (n === 24 || n === 25) return 'route24';
      if (n >= 11 && n <= 15) return 'route11';
      return 'route3';
    }
    if (m && m.music) return m.music;
    return 'town';
  }

  function playMapJingle(name) {
    GameAudio.playMusic(name, {
      once: true,
      onEnd: () => {
        if (GameAudio.currentMusic() !== name) return;
        if (
          game.mode === 'battle' ||
          game.mode === 'intro' ||
          game.mode === 'title' ||
          game.mode === 'printer' ||
          game.mode === 'beach'
        )
          return;
        const m = GameMaps.MAPS[game.mapId];
        GameAudio.playMusic(resolveOverworldMusic(game.mapId, m));
      },
    });
  }

  const KANTO_MAP_NODES = [
    {
      id: 'pallet_town',
      name: 'PALLET TOWN',
      label: 'PALLET',
      sub: 'Shades of your journey await!',
      x: 64,
      y: 150,
      fx: 9,
      fy: 9,
      lx: 72,
      ly: 156,
    },
    {
      id: 'viridian_city',
      name: 'VIRIDIAN CITY',
      label: 'VIRIDIAN',
      sub: 'The Eternally Green Paradise',
      x: 64,
      y: 114,
      fx: 10,
      fy: 13,
      lx: 20,
      ly: 122,
    },
    {
      id: 'pewter_city',
      name: 'PEWTER CITY',
      label: 'PEWTER',
      sub: 'A Stone Gray City',
      x: 64,
      y: 62,
      fx: 10,
      fy: 13,
      lx: 72,
      ly: 66,
    },
    {
      id: 'cerulean_city',
      name: 'CERULEAN CITY',
      label: 'CERULEAN',
      sub: 'A Mysterious Blue Aura',
      x: 170,
      y: 56,
      fx: 10,
      fy: 13,
      lx: 146,
      ly: 62,
    },
    {
      id: 'vermilion_city',
      name: 'VERMILION CITY',
      label: 'VERMILION',
      sub: 'The Port of Exquisite Sunsets',
      x: 170,
      y: 128,
      fx: 10,
      fy: 12,
      lx: 116,
      ly: 125,
    },
    {
      id: 'lavender_town',
      name: 'LAVENDER TOWN',
      label: 'LAVENDER',
      sub: 'The Noble Purple Town',
      x: 236,
      y: 92,
      fx: 8,
      fy: 10,
      lx: 244,
      ly: 100,
    },
    {
      id: 'celadon_city',
      name: 'CELADON CITY',
      label: 'CELADON',
      sub: 'The City of Rainbow Dreams',
      x: 122,
      y: 92,
      fx: 12,
      fy: 11,
      lx: 104,
      ly: 80,
    },
    {
      id: 'saffron_city',
      name: 'SAFFRON CITY',
      label: 'SAFFRON',
      sub: 'Shining, Golden Land of Commerce',
      x: 170,
      y: 92,
      fx: 10,
      fy: 12,
      lx: 150,
      ly: 99,
    },
    {
      id: 'fuchsia_city',
      name: 'FUCHSIA CITY',
      label: 'FUCHSIA',
      sub: "Behold! It's Passion Pink!",
      x: 160,
      y: 164,
      fx: 10,
      fy: 12,
      lx: 128,
      ly: 170,
    },
    {
      id: 'cinnabar_island',
      name: 'CINNABAR ISLAND',
      label: 'CINNABAR',
      sub: 'The Fiery Town of Burning Desire',
      x: 64,
      y: 184,
      fx: 9,
      fy: 11,
      lx: 30,
      ly: 181,
    },
    {
      id: 'indigo_plateau_lobby',
      name: 'INDIGO PLATEAU',
      label: 'INDIGO',
      sub: 'The Ultimate Goal of Trainers!',
      x: 26,
      y: 50,
      fx: 8,
      fy: 11,
      lx: 14,
      ly: 38,
    },
  ];

  function canPlayerFly() {
    if (game.flags.gotFly) return true;
    return (game.party || []).some((p) =>
      (p.moves || []).some((mv) => mv.id === 'fly'),
    );
  }

  function openTownMap(flyMode) {
    game.mode = 'town_map';
    game.townMapFly = !!flyMode || canPlayerFly();
    game.townMapPing = 0;
    game.townMapMsg = '';
    const curIdx = KANTO_MAP_NODES.findIndex((n) => n.id === game.mapId);
    game.townMapIdx = curIdx >= 0 ? curIdx : 0;
  }

  function executeFlyTo(node) {
    const targetMap = GameMaps.MAPS[node.id];
    if (!targetMap) return;
    GameAudio.sfx('fly');
    game.flags.surfing = false;
    game.flags.ridingBike = false;
    game.mode = 'overworld';
    const safeX = Math.min(targetMap.grid[0].length - 2, Math.max(1, node.fx));
    const safeY = Math.min(targetMap.grid.length - 2, Math.max(1, node.fy));
    game.flyAnim = { t: 0, dur: 0.72, mapId: node.id, x: safeX, y: safeY };
  }

  function enterMap(mapId, x, y, dir, showBanner = true) {
    const prevMap = game.mapId;
    game.mapId = mapId;
    game.cutTrees.clear();
    game.spinning = null;
    game.towerPadHealed = false;
    if (!mapId.startsWith('rock_tunnel')) game.flags.rockTunnelLit = false;
    if (mapId === 'indigo_plateau_lobby') {
      game.flags.e4LoreleiDone = false;
      game.flags.e4BrunoDone = false;
      game.flags.e4AgathaDone = false;
      game.flags.e4LanceDone = false;
      game.flags.e4ChampionDone = false;
    }
    if (GameMaps.MAPS[mapId]?.indoor) game.flags.ridingBike = false;
    if (mapId === 'vermilion_gym' && !game.flags.vermilionLocksOpen)
      initVermilionPuzzle();
    if (
      prevMap === 'vermilion_dock' &&
      mapId === 'vermilion_city' &&
      game.flags.gotCut &&
      !game.flags.ssAnneDeparted
    ) {
      game.flags.ssAnneDeparted = true;
      game.anneDepartureDelay = 0.35;
    }
    game.px = x;
    game.py = y;
    game.moveFromX = x;
    game.moveFromY = y;
    game.moveToX = x;
    game.moveToY = y;
    game.moving = false;
    game.jumping = false;
    VFX.clear();
    if (dir) game.pDir = dir;
    if (!game.flags.visitedMaps) game.flags.visitedMaps = { pallet_town: true };
    game.flags.visitedMaps[mapId] = true;
    const m = GameMaps.MAPS[mapId];
    GameAudio.playMusic(resolveOverworldMusic(mapId, m));
    if (showBanner && m) game.banner = { text: m.name, t: 2.2 };
  }

  function transitionToMap(mapId, x, y, dir) {
    GameAudio.sfx('door');
    game.fade = {
      dir: 'out',
      t: 0,
      dur: 0.2,
      onMid: () => enterMap(mapId, x, y, dir, true),
    };
  }

  function encounterTrackFor(opts) {
    if (opts.kind === 'rival') return 'rival_appears';
    const tr = opts.trainer || {};
    const nm = [tr.name, tr.id, tr.class, tr.portrait]
      .filter(Boolean)
      .join(' ')
      .toUpperCase();
    if (tr.duo || /JESSIE|JAMES|ROCKET\s*DUO/.test(nm)) return 'trainer_rocket_duo';
    if (/ROCKET|GRUNT/.test(nm)) return 'trainer_badguy';
    if (
      /LASS|BEAUTY|GIRL|FEMALE|CHANNELER|MISTY|ERIKA|SABRINA|AGATHA|LORELEI|NURSE|TWIN|JR\./.test(
        nm,
      )
    )
      return 'trainer_girl';
    return 'trainer_boy';
  }

  function startBattleWithShutter(opts) {
    let musicDelay = 0;
    if (opts.kind === 'trainer' || opts.kind === 'rival') {
      const enc = encounterTrackFor(opts);
      GameAudio.playMusic(enc, { once: true });
      musicDelay = opts.kind === 'rival' ? 2600 : 2200;
    }
    GameAudio.sfx('alert');
    game.shutter = {
      t: 0,
      dur: 0.55,
      onDone: () => {
        game.mode = 'battle';
        Battle.start({
          ...opts,
          musicDelay,
          game,
          onEnd: (won) => {
            game.mode = 'overworld';
            const m = GameMaps.MAPS[game.mapId];
            GameAudio.playMusic(resolveOverworldMusic(game.mapId, m));
            if (!won) {
              game.healParty();
              const safeMap = game.flags.deliveredParcel
                ? 'viridian_pokecenter'
                : 'reds_house_1f';
              const sx = safeMap === 'viridian_pokecenter' ? 5 : 4;
              const sy = safeMap === 'viridian_pokecenter' ? 4 : 5;
              enterMap(safeMap, sx, sy, 'down', true);
              openDialog([
                '{PLAYER} scurried back to safety to heal the exhausted POKéMON!',
              ]);
            }
            if (opts.afterBattle) opts.afterBattle(won);
          },
        });
      },
    };
  }

  // ---- OVERWORLD HELPERS ----
  function currentMap() {
    return GameMaps.MAPS[game.mapId];
  }

  function getActiveNpcs(map) {
    return (map.npcs || [])
      .filter((n) => {
        if (
          n.id === 'rival_lab' &&
          game.flags.rivalLabDone &&
          !game.flags.gotParcel
        )
          return false;
        if (
          n.id === 'route22_rival' &&
          (game.flags.route22RivalDone ||
            !game.flags.deliveredParcel ||
            game.badges.includes('BOULDER'))
        )
          return false;
        if (n.id === 'cer_rival' && game.flags.ceruleanRivalDone) return false;
        if (n.hideFlag && game.flags[n.hideFlag]) return false;
        if (n.requireBadges && game.badges.length < n.requireBadges)
          return false;
        if (n.showFlag && !game.flags[n.showFlag]) return false;
        return true;
      })
      .map((n) => {
        if (n.id === 'viridian_oldman' && game.flags.deliveredParcel) {
          return { ...n, x: 17, y: 5, dir: 'right' };
        }
        if (n.id === 'bill_npc' && game.flags.billFixed) {
          return { ...n, style: 'youngster' };
        }
        return n;
      });
  }

  function getTileAt(map, x, y) {
    if (y < 0 || y >= map.grid.length || x < 0 || x >= map.grid[0].length)
      return 'T';
    let ch = map.grid[y][x];
    if (game.mapId === 'oaks_lab' && ch === 'o') {
      const sb = (map.starterBalls || []).find((s) => s.x === x && s.y === y);
      if (
        sb &&
        (game.flags.starter === sb.species ||
          game.flags.rivalStarter === sb.species)
      )
        return 't';
    }
    if (ch === 'q' && game.flags.fossilChosen) return 'x';
    if (ch === 'J' && game.cutTrees.has(game.mapId + ':' + x + ',' + y))
      return '.';
    if (ch === 'a' && game.flags.vermilionLocksOpen) return ':';
    if (
      game.mapId === 'game_corner' &&
      x === 10 &&
      y === 1 &&
      !game.flags.hideoutOpen
    )
      return ',';
    if (ch === 'i') {
      const it = (map.items || []).find((i) => i.x === x && i.y === y);
      if (it && game.flags.itemsTaken && game.flags.itemsTaken[it.id])
        return 'f';
    }
    if (ch === '}') {
      const opened = game.flags.cardDoorsOpen || {};
      if (opened[game.mapId + ':' + x + ',' + y]) return ',';
    }
    if (ch === 'i' && map.giftBalls) {
      const gb = map.giftBalls.find((g) => g.x === x && g.y === y);
      if (gb && game.flags.dojoGift) return 'f';
    }
    return ch;
  }

  function npcOccupies(n, x, y) {
    if (n.style === 'snorlax') {
      return (x === n.x || x === n.x + 1) && (y === n.y || y === n.y - 1);
    }
    return n.x === x && n.y === y;
  }

  function isBlocked(map, x, y) {
    const ch = getTileAt(map, x, y);
    if (ch === '~' && game.flags.surfing) {
      for (const n of getActiveNpcs(map)) {
        if (npcOccupies(n, x, y)) return true;
      }
      return false;
    }
    if (Tiles.isSolid(ch) || Tiles.isLedge(ch)) return true;
    for (const n of getActiveNpcs(map)) {
      if (npcOccupies(n, x, y)) return true;
    }
    return false;
  }

  // ---- STORY & NPC INTERACTION HANDLERS ----

  // Authentic Pokémon Red Vermilion Gym 15-can double-switch puzzle
  const VERMILION_CANS = [
    [2, 5],
    [4, 5],
    [6, 5],
    [8, 5],
    [2, 7],
    [4, 7],
    [6, 7],
    [8, 7],
    [2, 9],
    [4, 9],
    [6, 9],
    [8, 9],
    [2, 11],
    [5, 11],
    [8, 11],
  ];
  function initVermilionPuzzle() {
    const first = Math.floor(Math.random() * VERMILION_CANS.length);
    const [fx, fy] = VERMILION_CANS[first];
    const adj = VERMILION_CANS.map((c, idx) => ({
      idx,
      d: Math.abs(c[0] - fx) + Math.abs(c[1] - fy),
    }))
      .filter((o) => o.idx !== first && o.d <= 3)
      .map((o) => o.idx);
    const second = adj[Math.floor(Math.random() * adj.length)];
    game.vermilionPuzzle = { first, second, foundFirst: false };
  }

  function triggerSSAnneRival() {
    if (game.flags.ssAnneRivalDone) return;
    const evolved =
      { bulbasaur: 'ivysaur', charmander: 'charmeleon', squirtle: 'wartortle' }[
        game.flags.rivalStarter || 'squirtle'
      ] || 'wartortle';
    openDialog(
      [
        '{RIVAL}: Bonjour! {PLAYER}! Imagine seeing you here! {PLAYER}, were you really invited?',
        "So how's your POKéDEX coming? I already caught 40 kinds, pal! Different kinds are everywhere!",
      ],
      () => {
        startBattleWithShutter({
          kind: 'trainer',
          biome: 'gym',
          trainer: {
            id: 'ss_anne_rival',
            name: game.rivalName,
            portrait: 'blue',
            prize: 1300,
            loseText: "Humph! At least you're raising your POKéMON!",
          },
          enemyParty: [
            GameData.createPokemon('pidgeotto', 19),
            GameData.createPokemon('raticate', 16),
            GameData.createPokemon('kadabra', 18),
            GameData.createPokemon(evolved, 20),
          ],
          afterBattle: (won) => {
            if (won) {
              game.flags.ssAnneRivalDone = true;
              openDialog(
                [
                  '{RIVAL}: I heard there was a CUT master on board. But, he was just a seasick, old man!',
                  'But, CUT itself is really useful! You should go see him! Smell ya!',
                ],
                saveCheckpoint,
              );
            }
          },
        });
      },
    );
  }

  function triggerTowerRival() {
    if (game.flags.towerRivalDone) return;
    const st = game.flags.rivalStarter || 'squirtle';
    const evolved =
      { bulbasaur: 'ivysaur', charmander: 'charmeleon', squirtle: 'wartortle' }[
        st
      ] || 'wartortle';
    const extra =
      st === 'squirtle'
        ? [
            GameData.createPokemon('growlithe', 23),
            GameData.createPokemon('exeggcute', 22),
          ]
        : st === 'bulbasaur'
          ? [
              GameData.createPokemon('gyarados', 23),
              GameData.createPokemon('growlithe', 22),
            ]
          : [
              GameData.createPokemon('exeggcute', 22),
              GameData.createPokemon('gyarados', 23),
            ];
    openDialog(
      [
        "{RIVAL}: Hey, {PLAYER}! What brings you here? Your POKéMON don't look dead!",
        "I can at least make them faint! Let's go, pal!",
      ],
      () => {
        startBattleWithShutter({
          kind: 'trainer',
          biome: 'gym',
          trainer: {
            id: 'tower_rival',
            name: game.rivalName,
            portrait: 'blue',
            prize: 1625,
            loseText: 'What? You stinker! I took it easy on you too!',
          },
          enemyParty: [
            GameData.createPokemon('pidgeotto', 25),
            ...extra,
            GameData.createPokemon('kadabra', 20),
            GameData.createPokemon(evolved, 25),
          ],
          afterBattle: (won) => {
            if (won) {
              game.flags.towerRivalDone = true;
              openDialog(
                [
                  "{RIVAL}: How's your POKéDEX coming, pal? I just caught a CUBONE! Well, I better get rolling. Smell ya later!",
                ],
                saveCheckpoint,
              );
            }
          },
        });
      },
    );
  }

  function playSlotMachine() {
    if (!(game.bag.coincase > 0) && !game.flags.gotCoinCase) {
      openDialog([
        'A SLOT MACHINE! You need a COIN CASE to play! (Check the CELADON RESTAURANT!)',
      ]);
      return;
    }
    game.flags.coins = game.flags.coins ?? 50;
    if (game.flags.coins < 3) {
      openDialog([
        'You have ' +
          game.flags.coins +
          ' COINS. Buy more at the counter (50 COINS for ¥1000)!',
      ]);
      return;
    }
    openDialog(
      ['SLOT MACHINE! (COINS: ' + game.flags.coins + ') Bet 3 COINS to spin?'],
      () => {
        game.choice = {
          options: ['SPIN (3 COINS)', 'LEAVE'],
          idx: 0,
          onPick: (i) => {
            if (i !== 0) return;
            game.flags.coins -= 3;
            const syms = ['7', 'BAR', 'PIKA', 'CHERRY', 'BALL'];
            const r1 = syms[Math.floor(Math.random() * syms.length)];
            const r2 =
              Math.random() < 0.35
                ? r1
                : syms[Math.floor(Math.random() * syms.length)];
            const r3 =
              r1 === r2 && Math.random() < 0.35
                ? r1
                : syms[Math.floor(Math.random() * syms.length)];
            let win = 0;
            if (r1 === r2 && r2 === r3) win = r1 === '7' ? 300 : 50;
            else if (r1 === r2 || r2 === r3 || r1 === r3) win = 15;
            game.flags.coins += win;
            GameAudio.sfx(win >= 50 ? 'badge' : win > 0 ? 'confirm' : 'blip');
            openDialog([
              '[ ' + r1 + ' | ' + r2 + ' | ' + r3 + ' ]',
              win > 0
                ? 'JACKPOT! Won ' +
                  win +
                  ' COINS! (Total: ' +
                  game.flags.coins +
                  ' COINS)'
                : 'Darn! No match. (Total: ' + game.flags.coins + ' COINS)',
            ]);
          },
        };
      },
    );
  }

  function giveGuardDrink() {
    for (const dId of ['freshwater', 'sodapop', 'lemonade']) {
      if (game.bag[dId] > 0) {
        game.consumeItem(dId);
        game.flags.saffronGuardsUnlocked = true;
        GameAudio.sfx('badge');
        openDialog(
          [
            "GUARD: Oh, that's " +
              GameData.ITEMS[dId].name +
              '! Can I have it? ...Gulp, gulp!',
            "Ah! That hit the spot! You can go on through to SAFFRON CITY! I'll share this with the other guards!",
          ],
          saveCheckpoint,
        );
        return true;
      }
    }
    return false;
  }

  function openPrizeVendor(which) {
    if (!(game.bag.coincase > 0) && !game.flags.gotCoinCase) {
      openDialog(['You need a COIN CASE!']);
      return;
    }
    const menus = {
      prize_vendor_1: [
        ['ABRA', 180, 'mon', 'abra', 9],
        ['CLEFAIRY', 500, 'mon', 'clefairy', 8],
        ['NIDORINA', 1200, 'mon', 'nidorina', 17],
      ],
      prize_vendor_2: [
        ['DRATINI', 2800, 'mon', 'dratini', 18],
        ['SCYTHER', 5500, 'mon', 'scyther', 25],
        ['PORYGON', 9999, 'mon', 'porygon', 26],
      ],
      prize_vendor_3: [
        ['TM23', 3300, 'item', 'tm23'],
        ['TM15', 5500, 'item', 'tm15'],
        ['TM50', 7700, 'item', 'tm50'],
      ],
    };
    const list = menus[which];
    openDialog(
      [
        'We exchange your COINS for prizes!',
        'You have ' + (game.flags.coins || 0) + ' COINS.',
      ],
      () => {
        game.choice = {
          options: list.map((p) => p[0] + ' ' + p[1]).concat(['NO THANKS']),
          idx: 0,
          onPick: (i) => {
            if (i >= list.length) {
              openDialog(['Oh, fine then.']);
              return;
            }
            const p = list[i];
            if ((game.flags.coins || 0) < p[1]) {
              openDialog(['Sorry, you need more coins.']);
              return;
            }
            game.flags.coins -= p[1];
            if (p[2] === 'mon') {
              const mon = GameData.createPokemon(p[3], p[4]);
              if (game.party.length < 6) game.party.push(mon);
              else game.pcBox.push(mon);
              game.markCaught(p[3]);
              playMapJingle('jingle_obtained');
            } else {
              game.addItem(p[3], 1);
            }
            GameAudio.sfx('badge');
            openDialog(['Here you go!', '{PLAYER} got ' + p[0] + '!']);
          },
        };
      },
    );
  }

  function runNpcInteraction(npc) {
    if (npc.trainer) {
      if (game.flags.trainersDefeated[npc.trainer.id]) {
        openDialog(npc.trainer.postText);
      } else {
        triggerTrainerBattle(npc);
      }
      return;
    }
    if (!npc.onInteract) {
      if (npc.text) openDialog(npc.text);
      return;
    }
    switch (npc.onInteract) {
      case 'mom':
        if (!game.flags.starter) {
          openDialog([
            'MOM: Right. All boys leave home some day. It said so on TV.',
            'PROF.OAK, next door, is looking for you.',
          ]);
        } else {
          openDialog(['MOM: {PLAYER}! You should take a quick rest.'], () => {
            game.healParty();
            playMapJingle('jingle_healed');
            openDialog([
              'MOM: Oh good! You and your POKéMON are looking great! Take care now!',
            ]);
          });
        }
        break;

      case 'oak_lab':
        if (!game.flags.starter) {
          openDialog([
            'OAK: Here, {PLAYER}! There are 3 POKéMON here! Haha! They are inside the POKé BALLs.',
            'When I was young, I was a serious POKéMON trainer! In my old age, I have only 3 left, but you can have one! Choose!',
          ]);
        } else if (game.flags.gotParcel && !game.flags.deliveredParcel) {
          game.consumeItem('parcel');
          game.flags.deliveredParcel = true;
          game.addItem('pokeball', 5);
          GameAudio.sfx('badge');
          openDialog([
            'OAK: Oh, {PLAYER}! How is my old POKéMON? Well, it seems to like you a lot.',
            "What? You have something for me? {PLAYER} delivered OAK's PARCEL!",
            'Ah! This is the custom POKé BALL I ordered! Thank you!',
            'OAK: Oh right! I have a request of you two.',
            "On the desk there is my invention, POKéDEX! It automatically records data on POKéMON you've seen or caught!",
            '{PLAYER} got POKéDEX from OAK!',
            'OAK: Use these to capture wild POKéMON. {PLAYER} got 5 POKé BALLs!',
            'To make a complete guide on all the POKéMON in the world... That was my dream! Get moving, you two!',
            "{RIVAL}: Alright Gramps! Leave it all to me! {PLAYER}, I'll borrow a TOWN MAP from my sis! Smell you later!",
          ]);
        } else if (!game.flags.deliveredParcel) {
          openDialog([
            'OAK: {PLAYER}, raise your young POKéMON by making it fight!',
          ]);
        } else {
          const seen = Object.keys(game.dexSeen).length;
          const caught = Object.keys(game.dexCaught).length;
          playMapJingle('jingle_oak_eval');
          openDialog([
            'OAK: Good to see you! How is your POKéDEX coming? Here, let me take a look!',
            "You've seen " +
              seen +
              ' POKéMON and caught ' +
              caught +
              '! Keep going toward PEWTER CITY!',
          ]);
        }
        break;

      case 'rival_lab':
        if (!game.flags.starter) {
          openDialog([
            "{RIVAL}: Heh, I don't need to be greedy like you! Go ahead and choose, {PLAYER}!",
          ]);
        } else {
          openDialog(['{RIVAL}: My POKéMON looks a lot stronger.']);
        }
        break;

      case 'route1_sample':
        if (!game.flags.route1Potion) {
          game.flags.route1Potion = true;
          game.addItem('potion', 1);
          GameAudio.sfx('confirm');
          openDialog([
            "Hi! I work at a POKéMON MART. It's a convenient shop, so please visit us in VIRIDIAN CITY.",
            "I know, I'll give you a sample! Here you go!",
            '{PLAYER} got POTION!',
          ]);
        } else {
          openDialog(['We also carry POKé BALLs for catching POKéMON!']);
        }
        break;

      case 'viridian_oldman':
        if (!game.flags.deliveredParcel) {
          openDialog(["You can't go through here! This is private property!"]);
        } else {
          openDialog([
            "Ahh, I've had my coffee now and I feel great! Sure you can go through!",
            'Remember: weaken a wild POKéMON before throwing a POKé BALL at it!',
          ]);
        }
        break;

      case 'viridian_girl':
        if (!game.flags.deliveredParcel) {
          openDialog([
            "Oh Grandpa! Don't be so mean! He hasn't had his coffee yet.",
          ]);
        } else {
          openDialog([
            'When I go shop in PEWTER CITY, I have to take the winding trail in VIRIDIAN FOREST.',
          ]);
        }
        break;

      case 'nurse_heal':
        openDialog(
          [
            'Welcome to our POKéMON CENTER!',
            'We heal your tired POKéMON back to perfect health! Let me take your POKéMON for a few seconds.',
          ],
          () => {
            game.healParty();
            GameAudio.sfx('heal');
            openDialog([
              'Thank you! Your POKéMON are fighting fit! We hope to see you again!',
            ]);
          },
        );
        break;

      case 'viridian_mart_clerk':
        if (!game.flags.gotParcel && !game.flags.deliveredParcel) {
          giveOaksParcel();
        } else if (game.flags.gotParcel && !game.flags.deliveredParcel) {
          openDialog(['Okay! Say hi to PROF.OAK for me!']);
        } else {
          openMartShop();
        }
        break;

      case 'mart_shop':
        openMartShop();
        break;

      case 'museum_ticket':
        if (game.flags.museumPaid) {
          openDialog(['Take plenty of time to look!']);
        } else {
          openDialog(
            ["It's ¥50 for a child's ticket. Would you like to come in?"],
            () => {
              game.choice = {
                options: ['YES', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) {
                    openDialog(['Come again!']);
                    return;
                  }
                  if (game.money < 50) {
                    openDialog(["You don't have enough money."]);
                    return;
                  }
                  game.money -= 50;
                  game.flags.museumPaid = true;
                  GameAudio.sfx('confirm');
                  openDialog([
                    'Right, ¥50! Thank you!',
                    'Take plenty of time to look!',
                  ]);
                },
              };
            },
          );
        }
        break;

      case 'route22_rival':
        triggerRoute22Rival();
        break;

      case 'magikarp_salesman':
        if (game.flags.boughtMagikarp) {
          openDialog(["MAN: Well, I don't give refunds!"]);
        } else {
          openDialog(
            [
              "MAN: Hello, there! Have I got a deal just for you! I'll let you have a swell MAGIKARP for just ¥500! What do you say?",
            ],
            () => {
              game.choice = {
                options: ['YES', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) {
                    openDialog(["No? I'm only doing this as a favor to you!"]);
                    return;
                  }
                  if (game.money < 500) {
                    openDialog(["You'll need more money than that!"]);
                    return;
                  }
                  game.money -= 500;
                  game.flags.boughtMagikarp = true;
                  const karp = GameData.createPokemon('magikarp', 5);
                  game.markCaught('magikarp');
                  if (game.party.length < 6) game.party.push(karp);
                  else game.pcBox.push(karp);
                  playMapJingle('jingle_obtained');
                  openDialog(['{PLAYER} bought MAGIKARP!']);
                },
              };
            },
          );
        }
        break;

      case 'mt_moon_nerd':
        if (game.flags.fossilChosen) {
          openDialog([
            "Far away, on CINNABAR ISLAND, there's a POKéMON LAB. They do research on regenerating fossils.",
          ]);
        } else if (game.flags.mtMoonNerdDone) {
          openDialog([
            "We'll each take one! No being greedy! Go ahead and pick a fossil!",
          ]);
        } else {
          openDialog(
            ["Hey, stop! I found these fossils! They're both mine!"],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'mm_nerd',
                  name: 'SUPER NERD',
                  portrait: 'jrtrainer',
                  prize: 300,
                  loseText: "OK! I'll share!",
                },
                enemyParty: [
                  GameData.createPokemon('grimer', 12),
                  GameData.createPokemon('voltorb', 12),
                  GameData.createPokemon('koffing', 12),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.flags.mtMoonNerdDone = true;
                    openDialog(["We'll each take one! No being greedy!"]);
                  }
                },
              });
            },
          );
        }
        break;

      case 'cerulean_rival':
        triggerCeruleanRival();
        break;

      case 'cerulean_gym_guide':
        if (game.badges.includes('CASCADE')) {
          openDialog([
            "You beat MISTY! What'd I tell ya? You and me kid, we make a pretty darn good team!",
          ]);
        } else {
          openDialog([
            "Yo! Champ in making! Here's my advice!",
            'The LEADER, MISTY, is a pro who uses water POKéMON! You can drain all their water with plant POKéMON! Or, zap them with electricity!',
          ]);
        }
        break;

      case 'cerulean_officer':
        if (game.flags.gotSSTicket) {
          openDialog([
            'OFFICER: Please go inside and check the damage! The burglar escaped out the back!',
          ]);
        } else {
          openDialog([
            "OFFICER: The people here were robbed. It's obvious that TEAM ROCKET is behind this most heinous crime!",
            'Even our POLICE force has trouble with the ROCKETs! (Visit BILL at Route 25 first!)',
          ]);
        }
        break;

      case 'cerulean_trashed_dad':
        if (game.flags.ceruleanRocketDone) {
          openDialog([
            "I figure what's lost is lost! I decided to teach DIGLETT how to DIG without a TM! You keep TM28!",
          ]);
        } else {
          openDialog([
            'Those miserable ROCKETs! Look what they did here!',
            'They stole a TM for teaching POKéMON how to DIG holes! That cost me a bundle, it did!',
          ]);
        }
        break;

      case 'cerulean_rocket':
        openDialog(
          [
            "ROCKET: Hey! Stay out! It's not your yard!",
            "Huh? Me? I'm an innocent bystander! Don't you believe me?",
          ],
          () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'grass',
              trainer: {
                id: 'cerulean_burglar',
                name: 'ROCKET DUO',
                duo: true,
                portrait: 'rocket',
                prize: 510,
                loseText: "Stop! I give up! I'll leave quietly!",
              },
              enemyParty: [
                GameData.createPokemon('machop', 17),
                GameData.createPokemon('drowzee', 17),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.ceruleanRocketDone = true;
                  game.addItem('tm28', 1);
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      "ROCKET: OK! I'll return the TM I stole!",
                      '{PLAYER} recovered TM28 (DIG)!',
                      'ROCKET: I better get moving! Bye!',
                    ],
                    saveCheckpoint,
                  );
                }
              },
            });
          },
        );
        break;

      case 'bike_shop_clerk':
        if (game.flags.gotBike) {
          openDialog([
            'How do you like your new BICYCLE? Press B or Shift outdoors (or use it from ITEM) to ride fast!',
          ]);
        } else if (game.bag.bikevoucher > 0) {
          game.consumeItem('bikevoucher');
          game.addItem('bicycle', 1);
          game.flags.gotBike = true;
          GameAudio.sfx('badge');
          openDialog(
            [
              "Oh, that's... A BIKE VOUCHER! OK! Here you go!",
              '{PLAYER} exchanged the BIKE VOUCHER for a BICYCLE!',
              'Press B or Shift outdoors (or use BICYCLE in ITEM) to zoom around Kanto!',
            ],
            saveCheckpoint,
          );
        } else {
          openDialog([
            'Hi! Welcome to our BIKE SHOP. Have we got just the BIKE for you!',
            "It's a cool BIKE! Only ¥1,000,000! ...Sorry! You can't afford it!",
          ]);
        }
        break;

      case 'fan_club_chairman':
        if (game.flags.gotBikeVoucher) {
          openDialog([
            'Hello, {PLAYER}! Did you come see me about my POKéMON again? No? Too bad!',
          ]);
        } else {
          openDialog(
            [
              "I'm Chairman of the POKéMON Fan Club! I have collected over 100 POKéMON!",
              'So... Did you come visit to hear about my POKéMON?',
            ],
            () => {
              game.choice = {
                options: ['YES', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) {
                    openDialog([
                      'Oh. Come back when you want to hear my story!',
                    ]);
                    return;
                  }
                  game.flags.gotBikeVoucher = true;
                  game.addItem('bikevoucher', 1);
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      'Good then! Listen up! My favorite RAPIDASH... It... cute... lovely... smart... plus... amazing...',
                      '...Oops! Look at the time! I kept you too long! Thanks for hearing me out! I want you to have this!',
                      '{PLAYER} received a BIKE VOUCHER!',
                      "Exchange that for a BICYCLE at CERULEAN CITY's BIKE SHOP!",
                    ],
                    saveCheckpoint,
                  );
                },
              };
            },
          );
        }
        break;

      case 'vermilion_mart':
        game.shopStock = [
          'pokeball',
          'superpotion',
          'iceheal',
          'awakening',
          'parlyzheal',
          'repel',
        ];
        openMartShop();
        break;

      case 'vermilion_dock_sailor':
        if (game.flags.ssAnneDeparted) {
          openDialog([
            "SAILOR: The S.S. ANNE set sail! We'll be back next year!",
          ]);
        } else if (game.flags.gotSSTicket || game.bag.ssticket > 0) {
          openDialog([
            'SAILOR: Welcome to S.S. ANNE! {PLAYER} flashed the S.S. TICKET! Great! Welcome aboard!',
          ]);
        } else {
          openDialog([
            'SAILOR: Welcome to S.S. ANNE! Excuse me, do you have a ticket? Sorry! You need a ticket to get aboard.',
          ]);
        }
        break;

      case 'ss_anne_heal':
        game.healParty();
        GameAudio.sfx('heal');
        openDialog([
          'LADY: You look tired from battling! Let me heal your POKéMON! ...There! All refreshed!',
        ]);
        break;

      case 'ss_anne_rival':
        triggerSSAnneRival();
        break;

      case 'ss_anne_captain':
        if (game.flags.gotCut) {
          openDialog([
            "CAPTAIN: Whew! Now that I'm not sick anymore, I guess it's time. S.S. ANNE will set sail soon!",
          ]);
        } else {
          game.flags.gotCut = true;
          game.addItem('hm01', 1);
          GameAudio.sfx('badge');
          openDialog(
            [
              'CAPTAIN: Ooargh... I feel hideous... Urrp! Seasick...',
              "{PLAYER} rubbed the CAPTAIN's back! Rub-a-dub... Rub-a-dub...",
              'CAPTAIN: Whew! Thank you! I feel much better! You want to see my CUT technique?',
              'I know! You can have this! Teach it to your POKéMON and you can see it CUT anytime!',
              '{PLAYER} received HM01 (CUT)!',
            ],
            saveCheckpoint,
          );
        }
        break;

      case 'vermilion_gym_guide':
        if (game.badges.includes('THUNDER')) {
          openDialog([
            "Whew! That match was electric! You're well on your way to becoming POKéMON champ!",
          ]);
        } else {
          openDialog([
            'Yo! Champ in making! LT. SURGE has a nickname — the Lightning American!',
            "He's an expert on Electric POKéMON! Ground-type moves like DIG crush them! Check the trash cans to open his double electric locks!",
          ]);
        }
        break;

      case 'daycare_man':
        if (game.flags.daycareMon) {
          const dm = game.flags.daycareMon;
          openDialog(
            [
              'DAYCARE MAN: Your ' +
                dm.name +
                ' has grown nicely! Take it back for ¥300?',
            ],
            () => {
              game.choice = {
                options: ['YES', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) return;
                  if (game.party.length >= 6) {
                    openDialog(['Your party is full!']);
                    return;
                  }
                  if (game.money < 300) {
                    openDialog(["You don't have enough money!"]);
                    return;
                  }
                  game.money -= 300;
                  dm.level = Math.min(100, dm.level + 3);
                  GameData.recalcStats(dm, true);
                  game.party.push(dm);
                  game.flags.daycareMon = null;
                  playMapJingle('jingle_obtained');
                  openDialog([
                    'Got ' + dm.name + ' back! It grew to Lv' + dm.level + '!',
                  ]);
                },
              };
            },
          );
        } else {
          openDialog(
            [
              'I run a DAYCARE. Would you like me to raise one of your POKéMON?',
            ],
            () => {
              game.choice = {
                options: ['LEAVE LAST MON', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) return;
                  if (game.party.length <= 1) {
                    openDialog(['You only have one POKéMON with you!']);
                    return;
                  }
                  const left = game.party.pop();
                  game.flags.daycareMon = left;
                  GameAudio.sfx('confirm');
                  openDialog([
                    "Fine, I'll look after " + left.name + ' for a while!',
                  ]);
                },
              };
            },
          );
        }
        break;

      case 'old_rod_guru':
        if (game.flags.gotOldRod) {
          openDialog([
            'FISHING GURU: How are the fish biting? Use the OLD ROD from ITEM while facing any water!',
          ]);
        } else {
          openDialog(
            [
              "I'm the FISHING GURU! I simply looove fishing! Do you like to fish?",
            ],
            () => {
              game.choice = {
                options: ['YES', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) {
                    openDialog(["Oh... That's so disappointing..."]);
                    return;
                  }
                  game.flags.gotOldRod = true;
                  game.addItem('oldrod', 1);
                  GameAudio.sfx('badge');
                  openDialog([
                    'Grand! I like your style! Take this and fish, young one!',
                    '{PLAYER} received an OLD ROD!',
                  ]);
                },
              };
            },
          );
        }
        break;

      case 'dux_trader':
        if (game.flags.tradedDux) {
          openDialog(["How is my old FARFETCH'D doing?"]);
        } else {
          openDialog(
            ["I'm looking for a SPEAROW! Wanna trade one for my FARFETCH'D?"],
            () => {
              game.choice = {
                options: ['TRADE', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) return;
                  const idx = game.party.findIndex((m) => m.id === 'spearow');
                  if (idx === -1) {
                    openDialog(["You don't have a SPEAROW in your party!"]);
                    return;
                  }
                  const lv = game.party[idx].level;
                  const dux = GameData.createPokemon('farfetchd', lv);
                  dux.name = 'DUX';
                  game.party[idx] = dux;
                  game.markCaught('farfetchd');
                  game.flags.tradedDux = true;
                  playMapJingle('jingle_traded');
                  openDialog([
                    "Traded SPEAROW for FARFETCH'D (DUX)! Take good care of it!",
                  ]);
                },
              };
            },
          );
        }
        break;

      case 'cer_trader':
        if (game.flags.tradedCer) {
          openDialog(['Thanks for the trade!']);
        } else {
          openDialog(
            ["I'll trade my rare LICKITUNG for a POLIWAG or POLIWHIRL! Deal?"],
            () => {
              game.choice = {
                options: ['TRADE', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) return;
                  const idx = game.party.findIndex(
                    (m) => m.id === 'poliwag' || m.id === 'poliwhirl',
                  );
                  if (idx === -1) {
                    openDialog([
                      "You don't have a POLIWAG or POLIWHIRL in your party!",
                    ]);
                    return;
                  }
                  const lv = game.party[idx].level;
                  game.party[idx] = GameData.createPokemon('lickitung', lv);
                  game.markCaught('lickitung');
                  game.flags.tradedCer = true;
                  playMapJingle('jingle_traded');
                  openDialog(['Traded for LICKITUNG!']);
                },
              };
            },
          );
        }
        break;

      case 'flash_aide': {
        const caughtCount = Object.keys(game.dexCaught || {}).length;
        if (game.flags.gotFlash) {
          openDialog([
            'AIDE: Use HM05 FLASH from ITEM inside ROCK TUNNEL to light up the dark cave!',
          ]);
        } else if (caughtCount >= 10) {
          game.flags.gotFlash = true;
          game.addItem('hm05', 1);
          GameAudio.sfx('badge');
          openDialog(
            [
              "Hi! Remember me? I'm PROF. OAK's AIDE!",
              'Great! You have caught ' +
                caughtCount +
                ' kinds of POKéMON! Here is your reward!',
              '{PLAYER} received HM05 (FLASH)!',
            ],
            saveCheckpoint,
          );
        } else {
          openDialog([
            "I'm PROF. OAK's AIDE! If you catch 10 kinds of POKéMON (you have " +
              caughtCount +
              "), I'll give you HM05 FLASH!",
          ]);
        }
        break;
      }

      case 'saffron_mart':
        game.shopStock = [
          'greatball',
          'hyperpotion',
          'maxrevive',
          'escaperope',
          'fullheal',
          'superpotion',
        ];
        openMartShop();
        break;

      case 'dept3_tm18':
        if (!game.flags.gotTM18) {
          game.flags.gotTM18 = true;
          game.addItem('tm18', 1);
          GameAudio.sfx('badge');
          openDialog([
            'Hiya! What can I do for you?',
            'Oh, a customer! I have a gift for you!',
            '{PLAYER} received TM18!',
            'TM18 is COUNTER!',
          ]);
        } else {
          openDialog(['TM18 is COUNTER! A fighting-type move!']);
        }
        break;

      case 'dept4_mart':
        game.shopStock = [
          'pokeball',
          'greatball',
          'ultraball',
          'escaperope',
          'fullheal',
          'potion',
        ];
        openMartShop();
        break;

      case 'dept5_mart_a':
        game.shopStock = ['protein', 'calcium', 'carbos', 'hpup'];
        openMartShop();
        break;

      case 'dept5_mart_b':
        game.shopStock = [
          'xaccuracy',
          'hyperpotion',
          'superpotion',
          'fullheal',
        ];
        openMartShop();
        break;

      case 'dept_elevator':
        openDialog(['Which floor?'], () => {
          game.choice = {
            options: ['1F', '2F', '3F', '4F', '5F', 'ROOF'],
            idx: 0,
            onPick: (i) => {
              const dest = [
                ['celadon_dept_1f', 5, 2],
                ['celadon_dept_2f', 5, 2],
                ['celadon_dept_3f', 1, 2],
                ['celadon_dept_4f', 1, 2],
                ['celadon_dept_5f', 1, 2],
                ['celadon_dept_roof', 3, 2],
              ][i];
              transitionToMap(dest[0], dest[1], dest[2], 'down');
            },
          };
        });
        break;

      case 'silph_elevator':
        if (!(game.bag.liftkey > 0)) {
          openDialog(['It needs a LIFT KEY!']);
          break;
        }
        openDialog(['Which floor?'], () => {
          game.choice = {
            options: [
              '1F',
              '2F',
              '3F',
              '4F',
              '5F',
              '6F',
              '7F',
              '8F',
              '9F',
              '10F',
              '11F',
            ],
            idx: 0,
            onPick: (i) => {
              const id = 'silph_co_' + (i + 1) + 'f';
              const m = GameMaps.MAPS[id];
              let ex = 20,
                ey = 1;
              if (m) {
                for (let y = 0; y < m.grid.length; y++) {
                  const x = m.grid[y].indexOf(';');
                  if (x >= 0) {
                    ex = x;
                    ey = Math.min(y + 1, m.grid.length - 2);
                    break;
                  }
                }
              }
              transitionToMap(id, ex, ey, 'down');
            },
          };
        });
        break;

      case 'prize_vendor_1':
      case 'prize_vendor_2':
      case 'prize_vendor_3':
        openPrizeVendor(npc.onInteract);
        break;

      case 'silph2_tm36':
        if (!game.flags.gotTM36) {
          game.flags.gotTM36 = true;
          game.addItem('tm36', 1);
          GameAudio.sfx('badge');
          openDialog([
            'Please take this!',
            '{PLAYER} received TM36!',
            'TM36 is SELFDESTRUCT!',
          ]);
        } else {
          openDialog(['TM36 is SELFDESTRUCT!']);
        }
        break;

      case 'silph7_lapras':
        if (!game.flags.gotLapras) {
          openDialog(
            [
              "Oh! Hi! You're not a ROCKET! You came to save us? Why, thank you!",
              'I want you to have this POKéMON for saving us.',
              '{PLAYER} received LAPRAS!',
            ],
            () => {
              game.flags.gotLapras = true;
              const mon = GameData.createPokemon('lapras', 15);
              if (game.party.length < 6) game.party.push(mon);
              else game.pcBox.push(mon);
              game.markCaught('lapras');
              playMapJingle('jingle_obtained');
            },
          );
        } else {
          openDialog(['Is our PRESIDENT OK?']);
        }
        break;

      case 'silph7_rival':
        openDialog(
          [
            '{RIVAL}: What kept you, {PLAYER}?',
            "{RIVAL}: I thought you'd get lost! I was waiting here, so you should thank me!",
            "{RIVAL}: Well, let's see if you got any better!",
          ],
          () => {
            const starter = game.flags.starter;
            let party;
            if (starter === 'charmander')
              party = [
                [37, 'pidgeot'],
                [38, 'growlithe'],
                [35, 'exeggcute'],
                [35, 'alakazam'],
                [40, 'blastoise'],
              ];
            else if (starter === 'squirtle')
              party = [
                [37, 'pidgeot'],
                [38, 'gyarados'],
                [35, 'growlithe'],
                [35, 'alakazam'],
                [40, 'venusaur'],
              ];
            else
              party = [
                [37, 'pidgeot'],
                [38, 'exeggcute'],
                [35, 'gyarados'],
                [35, 'alakazam'],
                [40, 'charizard'],
              ];
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'indoor',
              trainer: {
                id: 'silph7_rival',
                name: game.rivalName,
                portrait: 'blue',
                prize: 2000,
                loseText: '{RIVAL}: Oh ho! So, you are ready for BOSS ROCKET!',
              },
              enemyParty: party.map(([lv, sp]) =>
                GameData.createPokemon(sp, lv),
              ),
              afterBattle: (won) => {
                if (won) {
                  game.flags.silphRivalDone = true;
                  openDialog(["{RIVAL}: Well, I'll be going! Smell ya later!"]);
                }
              },
            });
          },
        );
        break;

      case 'silph_giovanni':
        if (game.flags.silphSaved) {
          openDialog(['...']);
          break;
        }
        openDialog(
          [
            'GIOVANNI: Ah, {PLAYER}! So, we meet again!',
            'The PRESIDENT and I are discussing a vital business proposition.',
            'Keep your nose out of grown-up matters...',
            'Or, experience a world of pain!',
          ],
          () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'indoor',
              trainer: {
                id: 'silph_giovanni',
                name: 'GIOVANNI',
                portrait: 'giovanni',
                prize: 4059,
                loseText: 'GIOVANNI: Arrgh!! I lost again!?',
              },
              enemyParty: [
                GameData.createPokemon('nidorino', 37),
                GameData.createPokemon('kangaskhan', 35),
                GameData.createPokemon('rhyhorn', 37),
                GameData.createPokemon('nidoqueen', 41),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.silphSaved = true;
                  openDialog(
                    [
                      'GIOVANNI: Blast it all!',
                      'You ruined our plans for SILPH!',
                      'But, TEAM ROCKET will never fall!',
                      '{PLAYER}! Never forget that all POKéMON exist for TEAM ROCKET!',
                      'I must go, but I shall return!',
                    ],
                    saveCheckpoint,
                  );
                }
              },
            });
          },
        );
        break;

      case 'silph_president':
        if (!game.flags.silphSaved) {
          openDialog(['PRESIDENT: ...TEAM ROCKET is holding me hostage...']);
        } else if (!game.flags.gotMasterBall) {
          game.flags.gotMasterBall = true;
          game.addItem('masterball', 1);
          GameAudio.sfx('badge');
          openDialog(
            [
              'PRESIDENT: Thank you for saving SILPH!',
              'I will never forget you saved us in our moment of peril!',
              'I have to thank you in some way!',
              'Because I am rich, I can give you anything!',
              'Here, maybe this will do!',
              '{PLAYER} got a MASTER BALL!',
              "PRESIDENT: You can't buy that anywhere!",
              "It's our secret prototype MASTER BALL!",
              'It will catch any POKéMON without fail!',
            ],
            saveCheckpoint,
          );
        } else {
          openDialog([
            "PRESIDENT: You can't buy that anywhere! It's our secret prototype MASTER BALL!",
          ]);
        }
        break;

      case 'dojo_master':
        if (game.flags.dojoMasterBeaten) {
          openDialog(['Stay and train at Karate with us!']);
          break;
        }
        openDialog(
          [
            'Grunt!',
            'I am the KARATE MASTER! I am the LEADER here!',
            'You wish to challenge us? Expect no mercy!',
            'Fwaaa!',
          ],
          () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'gym',
              trainer: {
                id: 'dojo_master',
                name: 'KARATE MASTER',
                portrait: 'hiker',
                prize: 925,
                loseText: 'Hwa! Arrgh! Beaten!',
              },
              enemyParty: [
                GameData.createPokemon('hitmonlee', 37),
                GameData.createPokemon('hitmonchan', 37),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.dojoMasterBeaten = true;
                  game.flags.trainersDefeated.dojo_master = true;
                  openDialog([
                    'Indeed, I have lost!',
                    'But, I beseech you, do not take our emblem as your trophy!',
                    'In return, I will give you a prized fighting POKéMON!',
                    'Choose whichever one you like!',
                  ]);
                }
              },
            });
          },
        );
        break;

      case 'sabrina':
        if (game.badges.includes('MARSH')) {
          openDialog([
            'SABRINA: Your psychic power might not be as strong as mine, but you have a lot to offer!',
            'TM46 is PSYWAVE! It uses powerful psychic waves to inflict damage!',
          ]);
          break;
        }
        openDialog(
          [
            'SABRINA: I had a vision of your arrival!',
            'I have had psychic powers since I was a child.',
            'I first learned to bend spoons with my mind.',
            'I dislike fighting, but if you wish, I will show you my powers!',
          ],
          () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'gym',
              trainer: {
                id: 'sabrina',
                name: 'SABRINA',
                portrait: 'girl',
                prize: 4257,
                loseText: "SABRINA: I'm shocked! But, a loss is a loss.",
              },
              enemyParty: [
                GameData.createPokemon('kadabra', 38),
                GameData.createPokemon('mrmime', 37),
                GameData.createPokemon('venomoth', 38),
                GameData.createPokemon('alakazam', 43),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.badges.push('MARSH');
                  game.addItem('tm46', 1);
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      "SABRINA: I'm shocked! But, a loss is a loss.",
                      "I admit I didn't work hard enough to win!",
                      'You earned the MARSHBADGE!',
                      '{PLAYER} received the MARSHBADGE!',
                      '{PLAYER} received TM46!',
                    ],
                    () => {
                      saveCheckpoint();
                      game.mode = 'victory';
                    },
                  );
                }
              },
            });
          },
        );
        break;

      case 'legendary_moltres':
        openDialog(['Gyaoo!'], () => {
          startBattleWithShutter({
            kind: 'wild',
            biome: 'cave',
            enemyParty: [GameData.createPokemon('moltres', 50)],
            afterBattle: () => {
              game.flags.moltresGone = true;
              saveCheckpoint();
            },
          });
        });
        break;

      case 'legendary_zapdos':
        openDialog(['Gyaoo!'], () => {
          startBattleWithShutter({
            kind: 'wild',
            biome: 'cave',
            enemyParty: [GameData.createPokemon('zapdos', 50)],
            afterBattle: () => {
              game.flags.zapdosGone = true;
              saveCheckpoint();
            },
          });
        });
        break;

      case 'legendary_mewtwo':
        openDialog(['Mew!'], () => {
          startBattleWithShutter({
            kind: 'wild',
            biome: 'cave',
            enemyParty: [GameData.createPokemon('mewtwo', 70)],
            afterBattle: () => {
              game.flags.mewtwoGone = true;
              saveCheckpoint();
            },
          });
        });
        break;

      case 'route22_final_rival': {
        const st = game.flags.starter || 'charmander';
        const counter =
          st === 'bulbasaur'
            ? 'charizard'
            : st === 'charmander'
              ? 'blastoise'
              : 'venusaur';
        const sub1 =
          st === 'bulbasaur'
            ? 'exeggcute'
            : st === 'charmander'
              ? 'growlithe'
              : 'gyarados';
        const sub2 =
          st === 'bulbasaur'
            ? 'gyarados'
            : st === 'charmander'
              ? 'exeggcute'
              : 'growlithe';
        openDialog(
          [
            '{RIVAL}: What? {PLAYER}! What a surprise to see you here!',
            "So you're going to POKéMON LEAGUE?",
            "You collected all the BADGEs too? That's cool!",
            "Then I'll whip you {PLAYER} as a warm up for POKéMON LEAGUE!",
            'Come on!',
          ],
          () => {
            startBattleWithShutter({
              kind: 'rival',
              biome: 'grass',
              trainer: {
                id: 'r22_final_rival',
                name: game.rivalName,
                portrait: 'blue',
                prize: 3445,
                loseText: 'What?! I was just careless!',
              },
              enemyParty: [
                GameData.createPokemon('pidgeot', 47),
                GameData.createPokemon('rhyhorn', 45),
                GameData.createPokemon(sub1, 45),
                GameData.createPokemon(sub2, 45),
                GameData.createPokemon('alakazam', 50),
                GameData.createPokemon(counter, 53),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.route22FinalRivalDone = true;
                  openDialog([
                    "That loosened me up! I'm ready for POKéMON LEAGUE!",
                    '{PLAYER}, you need more practice!',
                    "But hey, you know that! I'm out of here. Smell ya!",
                  ]);
                }
              },
            });
          },
        );
        break;
      }

      case 'e4_lorelei':
        if (game.flags.e4LoreleiDone) {
          openDialog([
            "You're better than I thought! Go on ahead!",
            'You only got a taste of POKéMON LEAGUE power!',
          ]);
        } else {
          openDialog(
            [
              'Welcome to POKéMON LEAGUE!',
              'I am LORELEI of the ELITE FOUR!',
              'No one can best me when it comes to icy POKéMON!',
              'Freezing moves are powerful!',
              'Your POKéMON will be at my mercy when they are frozen solid!',
              'Hahaha! Are you ready?',
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'e4_lorelei_b',
                  name: 'LORELEI',
                  portrait: 'misty',
                  prize: 5544,
                  loseText: 'How dare you!',
                },
                enemyParty: [
                  GameData.createPokemon('dewgong', 54),
                  GameData.createPokemon('cloyster', 53),
                  GameData.createPokemon('slowbro', 54),
                  GameData.createPokemon('jynx', 56),
                  GameData.createPokemon('lapras', 56),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.flags.e4LoreleiDone = true;
                    GameAudio.sfx('badge');
                    openDialog([
                      "You're better than I thought! Go on ahead!",
                      'You only got a taste of POKéMON LEAGUE power!',
                    ]);
                  }
                },
              });
            },
          );
        }
        break;

      case 'e4_bruno':
        if (game.flags.e4BrunoDone) {
          openDialog(['My job is done! Go face your next challenge!']);
        } else {
          openDialog(
            [
              'I am BRUNO of the ELITE FOUR! Through rigorous training, people and POKéMON can become stronger!',
              '{PLAYER}! We will grind you down with our superior power! Hoo hah!',
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'e4_bruno_b',
                  name: 'BRUNO',
                  portrait: 'brock',
                  prize: 5742,
                  loseText: 'Why? How could I lose?',
                },
                enemyParty: [
                  GameData.createPokemon('onix', 53),
                  GameData.createPokemon('hitmonchan', 55),
                  GameData.createPokemon('hitmonlee', 55),
                  GameData.createPokemon('onix', 56),
                  GameData.createPokemon('machamp', 58),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.flags.e4BrunoDone = true;
                    GameAudio.sfx('badge');
                    openDialog([
                      'My job is done! Go face your next challenge!',
                    ]);
                  }
                },
              });
            },
          );
        }
        break;

      case 'e4_agatha':
        if (game.flags.e4AgathaDone) {
          openDialog([
            'You win! I see what the old duff sees in you now! I have nothing else to say! Run along now, child!',
          ]);
        } else {
          openDialog(
            [
              "I am AGATHA of the ELITE FOUR! OAK's taken a lot of interest in you, child!",
              "I'll show you how a real trainer fights!",
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'e4_agatha_b',
                  name: 'AGATHA',
                  portrait: 'erika',
                  prize: 5940,
                  loseText: "Oh ho! You're something special, child!",
                },
                enemyParty: [
                  GameData.createPokemon('gengar', 56),
                  GameData.createPokemon('golbat', 56),
                  GameData.createPokemon('haunter', 55),
                  GameData.createPokemon('arbok', 58),
                  GameData.createPokemon('gengar', 60),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.flags.e4AgathaDone = true;
                    GameAudio.sfx('badge');
                    openDialog(['You win! Run along now, child!']);
                  }
                },
              });
            },
          );
        }
        break;

      case 'e4_lance':
        if (game.flags.e4LanceDone) {
          openDialog([
            "I still can't believe my dragons lost to you, {PLAYER}!",
            'You are now the POKéMON LEAGUE champion!',
            '...Or, you would have been, but you have one more challenge ahead.',
            'You have to face another trainer! His name is...',
            '{RIVAL}! He beat the ELITE FOUR before you!',
            'He is the real POKéMON LEAGUE champion!',
          ]);
        } else {
          openDialog(
            [
              'Ah! I heard about you {PLAYER}!',
              'I lead the ELITE FOUR! You can call me LANCE the dragon trainer!',
              'You know that dragons are mythical POKéMON!',
              "They're hard to catch and raise, but their powers are superior!",
              "They're virtually indestructible!",
              'Well, are you ready to lose?',
              'Your LEAGUE challenge ends with me, {PLAYER}!',
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'e4_lance_b',
                  name: 'LANCE',
                  portrait: 'surge',
                  prize: 6138,
                  loseText:
                    "That's it! I hate to admit it, but you are a POKéMON master!",
                },
                enemyParty: [
                  GameData.createPokemon('gyarados', 58),
                  GameData.createPokemon('dragonair', 56),
                  GameData.createPokemon('dragonair', 56),
                  GameData.createPokemon('aerodactyl', 60),
                  GameData.createPokemon('dragonite', 62),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.flags.e4LanceDone = true;
                    GameAudio.sfx('badge');
                    openDialog([
                      "I still can't believe my dragons lost to you, {PLAYER}!",
                      'You are now the POKéMON LEAGUE champion!',
                      '...Or, you would have been, but you have one more challenge ahead.',
                      'You have to face another trainer! His name is...',
                      '{RIVAL}! He beat the ELITE FOUR before you!',
                      'He is the real POKéMON LEAGUE champion!',
                    ]);
                  }
                },
              });
            },
          );
        }
        break;

      case 'e4_champion': {
        const st = game.flags.starter || 'charmander';
        const counter =
          st === 'bulbasaur'
            ? 'charizard'
            : st === 'charmander'
              ? 'blastoise'
              : 'venusaur';
        const sub1 =
          st === 'bulbasaur'
            ? 'exeggutor'
            : st === 'charmander'
              ? 'arcanine'
              : 'gyarados';
        const sub2 =
          st === 'bulbasaur'
            ? 'gyarados'
            : st === 'charmander'
              ? 'exeggutor'
              : 'arcanine';
        openDialog(
          [
            '{RIVAL}: Hey!',
            'I was looking forward to seeing you, {PLAYER}!',
            'My rival should be strong to keep me sharp!',
            'While working on POKéDEX, I looked all over for powerful POKéMON!',
            'Not only that, I assembled teams that would beat any POKéMON type!',
            'And now!',
            "I'm the POKéMON LEAGUE champion!",
            '{PLAYER}! Do you know what that means?',
            "I'll tell you!",
            'I am the most powerful trainer in the world!',
          ],
          () => {
            startBattleWithShutter({
              kind: 'rival',
              biome: 'gym',
              trainer: {
                id: 'e4_champ_b',
                name: 'CHAMPION ' + game.rivalName,
                portrait: 'blue',
                prize: 6435,
                loseText: "NO! That can't be! You beat my best!",
              },
              enemyParty: [
                GameData.createPokemon('pidgeot', 61),
                GameData.createPokemon('alakazam', 59),
                GameData.createPokemon('rhydon', 61),
                GameData.createPokemon(sub1, 61),
                GameData.createPokemon(sub2, 63),
                GameData.createPokemon(counter, 65),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.e4ChampionDone = true;
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      ...[
                        'Why? Why did I lose?',
                        'I never made any mistakes raising my POKéMON...',
                        "Darn it! You're the new POKéMON LEAGUE champion!",
                        "Although I don't like to admit it.",
                      ],
                      'OAK: {PLAYER}! So, you won! Sincerely, congratulations!',
                      'Come with me to the HALL OF FAME!',
                    ],
                    () => {
                      transitionToMap('hall_of_fame', 5, 6, 'up');
                    },
                  );
                }
              },
            });
          },
        );
        break;
      }

      case 'hof_ceremony':
        openDialog(
          [
            'OAK: Er-hem! Congratulations {PLAYER}!',
            'This floor is the POKéMON HALL OF FAME!',
            'POKéMON LEAGUE champions are honored for their exploits here!',
            'Their POKéMON are also recorded in the HALL OF FAME!',
            '{PLAYER}! You have endeavored hard to become the new LEAGUE champion!',
            'Congratulations, {PLAYER}, you and your POKéMON are HALL OF FAMERs!',
          ],
          () => {
            game.flags.champion = true;
            game.flags.hallOfFame = game.party.map((m) => ({
              id: m.id,
              name: m.name,
              level: m.level,
            }));
            saveCheckpoint();
            GameAudio.sfx('badge');
            game.creditsScroll = 0;
            game.flags.hofClears = (game.flags.hofClears || 0) + 1;
            saveCheckpoint();
            game.mode = 'hall_of_fame';
          },
        );
        break;

      case 'legendary_articuno':
        openDialog(['Gyaoo!'], () => {
          startBattleWithShutter({
            kind: 'wild',
            biome: 'cave',
            enemyParty: [GameData.createPokemon('articuno', 50)],
            afterBattle: () => {
              game.flags.articunoGone = true;
              saveCheckpoint();
            },
          });
        });
        break;

      case 'mansion_switch':
        openDialog(['A secret switch!', 'Press it?'], () => {
          game.choice = {
            options: ['YES', 'NO'],
            idx: 0,
            onPick: (i) => {
              if (i === 0) {
                game.flags.mansionSwitch = !game.flags.mansionSwitch;
                GameAudio.sfx('confirm');
                openDialog([
                  "Who wouldn't? Click! Security doors shifted in the mansion!",
                ]);
              }
            },
          };
        });
        break;

      case 'mansion_secret_key':
        game.flags.gotSecretKey = true;
        game.addItem('secretkey', 1);
        GameAudio.sfx('badge');
        openDialog([
          '{PLAYER} found the SECRET KEY!',
          'It opens the locked door to CINNABAR GYM!',
        ]);
        break;

      case 'old_amber_gift':
        if (game.flags.gotOldAmber) {
          openDialog([
            'Take that OLD AMBER to the Fossil Scientist right over there!',
          ]);
        } else {
          game.flags.gotOldAmber = true;
          game.addItem('oldamber', 1);
          GameAudio.sfx('badge');
          openDialog([
            'AIDE: We recovered this rare OLD AMBER from PEWTER MUSEUM!',
            '{PLAYER} received OLD AMBER!',
          ]);
        }
        break;

      case 'fossil_scientist': {
        const fossils = [];
        if (game.bag.helixfossil > 0)
          fossils.push(['HELIX FOSSIL (OMANYTE)', 'helixfossil', 'omanyte']);
        if (game.bag.domefossil > 0)
          fossils.push(['DOME FOSSIL (KABUTO)', 'domefossil', 'kabuto']);
        if (game.bag.oldamber > 0)
          fossils.push(['OLD AMBER (AERODACTYL)', 'oldamber', 'aerodactyl']);
        if (fossils.length === 0) {
          openDialog([
            'Hiya!',
            'I am important doctor!',
            'I study here rare POKéMON fossils!',
            'You! Have you a fossil for me?',
          ]);
        } else {
          openDialog(
            [
              'Hiya! I can revive your prehistoric fossil right now! Which one?',
            ],
            () => {
              game.choice = {
                options: [...fossils.map((f) => f[0]), 'CANCEL'],
                idx: 0,
                onPick: (i) => {
                  if (i >= fossils.length) return;
                  const [, itemKey, spKey] = fossils[i];
                  game.bag[itemKey]--;
                  const revived = GameData.createPokemon(spKey, 30);
                  if (game.party.length < 6) game.party.push(revived);
                  else game.pcBox.push(revived);
                  game.markCaught(spKey);
                  GameAudio.sfx('badge');
                  openDialog([
                    'Your fossil was back to life!',
                    'It was ' + revived.name + ' like I think!',
                    '{PLAYER} received ' + revived.name + '!',
                  ]);
                },
              };
            },
          );
        }
        break;
      }

      case 'blaine_quiz_1':
      case 'blaine_quiz_2':
      case 'blaine_quiz_3': {
        const qNum = Number(npc.onInteract.slice(-1));
        const QUIZZES = {
          1: {
            q: 'POKéMON QUIZ! Does CATERPIE evolve into BUTTERFREE?',
            ans: 0,
            flag: 'cinnabarQuiz1Done',
            party: [
              ['growlithe', 36],
              ['vulpix', 36],
            ],
          },
          2: {
            q: 'POKéMON QUIZ! Are there 9 certified POKéMON LEAGUE BADGEs?',
            ans: 1,
            flag: 'cinnabarQuiz2Done',
            party: [
              ['ponyta', 38],
              ['charmander', 38],
            ],
          },
          3: {
            q: 'POKéMON QUIZ! Does POLIWAG evolve 3 times?',
            ans: 1,
            flag: 'cinnabarQuiz3Done',
            party: [
              ['vulpix', 38],
              ['ninetales', 38],
            ],
          },
        };
        const qz = QUIZZES[qNum];
        openDialog([qz.q], () => {
          game.choice = {
            options: ['YES', 'NO'],
            idx: 0,
            onPick: (i) => {
              if (i === qz.ans) {
                game.flags[qz.flag] = true;
                GameAudio.sfx('confirm');
                openDialog(['Ding-dong! Correct! The door is unlocked!']);
              } else {
                openDialog(['Bzzzt! Wrong answer! Prepare to battle!'], () => {
                  startBattleWithShutter({
                    kind: 'trainer',
                    biome: 'gym',
                    trainer: {
                      id: 'cg_q' + qNum,
                      name: 'SUPER NERD',
                      portrait: 'scientist',
                      prize: 950,
                      loseText: 'Whoa! Too hot!',
                    },
                    enemyParty: qz.party.map(([s, l]) =>
                      GameData.createPokemon(s, l),
                    ),
                    afterBattle: (won) => {
                      if (won) game.flags[qz.flag] = true;
                    },
                  });
                });
              }
            },
          };
        });
        break;
      }

      case 'blaine':
        if (game.badges.includes('VOLCANO')) {
          openDialog([
            'FIRE BLAST is the ultimate fire technique!',
            "Don't waste it on water POKéMON!",
          ]);
        } else {
          openDialog(
            [
              'Hah!',
              'I am BLAINE! I am the LEADER of CINNABAR GYM!',
              'My fiery POKéMON will incinerate all challengers!',
              'Hah! You better have BURN HEAL!',
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'blaine',
                  name: 'BLAINE',
                  portrait: 'blaine',
                  prize: 4653,
                  loseText:
                    'I have burnt out! You have earned the VOLCANOBADGE!',
                },
                enemyParty: [
                  GameData.createPokemon('growlithe', 42),
                  GameData.createPokemon('ponyta', 40),
                  GameData.createPokemon('rapidash', 42),
                  GameData.createPokemon('arcanine', 47),
                ],
                afterBattle: (won) => {
                  if (!won) return;
                  game.badges.push('VOLCANO');
                  game.addItem('tm38', 1);
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      ...[
                        'I have burnt out! You have earned the VOLCANOBADGE!',
                      ],
                      '{PLAYER} received the VOLCANOBADGE!',
                      '{PLAYER} received TM38 FIRE BLAST!',
                    ],
                    () => {
                      saveCheckpoint();
                      game.mode = 'victory';
                    },
                  );
                },
              });
            },
          );
        }
        break;

      case 'viridian_giovanni':
        if (game.badges.includes('EARTH')) {
          openDialog([
            'Having lost, I cannot face my underlings! TEAM ROCKET is finished forever!',
            'I will dedicate my life to the study of POKéMON!',
            'Let us meet again some day! Farewell!',
          ]);
        } else {
          openDialog(
            [
              'Fwahahaha! This is my hideout!',
              'I planned to resurrect TEAM ROCKET here!',
              "But, you have caught me again! So be it! This time, I'm not holding back!",
              'Once more, you shall face GIOVANNI, the greatest trainer!',
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'viridian_giovanni',
                  name: 'GIOVANNI',
                  portrait: 'giovanni',
                  prize: 4950,
                  loseText:
                    'Ha! That was a truly intense fight! You have won! As proof, here is the EARTHBADGE!',
                },
                enemyParty: [
                  GameData.createPokemon('rhyhorn', 45),
                  GameData.createPokemon('dugtrio', 42),
                  GameData.createPokemon('nidoqueen', 44),
                  GameData.createPokemon('nidoking', 45),
                  GameData.createPokemon('rhydon', 50),
                ],
                afterBattle: (won) => {
                  if (!won) return;
                  game.badges.push('EARTH');
                  game.addItem('tm27', 1);
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      ...[
                        'Ha! That was a truly intense fight! You have won! As proof, here is the EARTHBADGE!',
                      ],
                      '{PLAYER} received the EARTHBADGE!',
                      '{PLAYER} received TM27 FISSURE!',
                      'You now have all 8 KANTO BADGEs! Head west from VIRIDIAN CITY to ROUTE 22 and the POKéMON LEAGUE!',
                    ],
                    () => {
                      saveCheckpoint();
                      game.mode = 'victory';
                    },
                  );
                },
              });
            },
          );
        }
        break;

      case 'snorlax':
        if (!(game.bag.pokeflute > 0)) {
          openDialog(['A sleeping POKéMON blocks the way!']);
          break;
        }
        openDialog(
          [
            '{PLAYER} played the POKé FLUTE!',
            'The SNORLAX woke up and attacked!',
          ],
          () => {
            const id = npc.id;
            startBattleWithShutter({
              kind: 'wild',
              biome: 'grass',
              enemyParty: [GameData.createPokemon('snorlax', 30)],
              afterBattle: () => {
                game.flags[
                  id === 'snorlax_r12' ? 'snorlaxR12Gone' : 'snorlaxR16Gone'
                ] = true;
              },
            });
          },
        );
        break;

      case 'safari_entry':
        if (game.flags.safariActive) {
          openDialog(["You're in the middle of a SAFARI GAME!"], () => {
            game.choice = {
              options: ['KEEP GOING', 'LEAVE'],
              idx: 0,
              onPick: (i) => {
                if (i === 1) {
                  game.flags.safariActive = false;
                  transitionToMap('fuchsia_city', 18, 4, 'down');
                }
              },
            };
          });
          break;
        }
        openDialog(
          [
            'Welcome to the SAFARI ZONE!',
            'For just ¥500, you can catch all the POKéMON you want in the park!',
            'Would you like to join the hunt?',
          ],
          () => {
            game.choice = {
              options: ['YES', 'NO'],
              idx: 0,
              onPick: (i) => {
                if (i !== 0) {
                  openDialog(['OK! Please come again!']);
                  return;
                }
                if ((game.money || 0) < 500) {
                  openDialog(["You don't have enough money!"]);
                  return;
                }
                game.money -= 500;
                game.flags.safariActive = true;
                game.flags.safariSteps = 500;
                game.flags.safariBalls = 30;
                openDialog(
                  [
                    "That'll be ¥500 please!",
                    'We only use a special POKé BALL here, the SAFARI BALL.',
                    'You have 30 SAFARI BALLs and 500 steps.',
                    'PA: Ding-dong! Your SAFARI GAME is starting!',
                  ],
                  () => {
                    transitionToMap('safari_zone_center', 14, 24, 'up');
                  },
                );
              },
            };
          },
        );
        break;

      case 'safari_surf':
        if (!game.flags.gotHM03) {
          game.flags.gotHM03 = true;
          game.addItem('hm03', 1);
          GameAudio.sfx('badge');
          openDialog([
            'Ah! Finally!',
            "You're the first person to reach the SECRET HOUSE!",
            'I was getting worried that no one would win our campaign prize.',
            'Congratulations! You have won!',
            '{PLAYER} received HM03!',
            'HM03 is SURF!',
            'POKéMON will be able to ferry you across water!',
            "And, this HM isn't disposable! You can use it over and over!",
            "You're super lucky for winning this fabulous prize!",
          ]);
        } else {
          openDialog(['HM03 is SURF! It lets POKéMON ferry you across water!']);
        }
        break;

      case 'warden':
        if (game.flags.gotHM04) {
          openDialog(['HM04 teaches STRENGTH! It lets POKéMON move boulders.']);
        } else if (game.bag.goldteeth > 0) {
          game.bag.goldteeth -= 1;
          game.flags.gotHM04 = true;
          game.addItem('hm04', 1);
          GameAudio.sfx('badge');
          openDialog([
            "WARDEN: Thanks, lad! You're a real help!",
            "I couldn't find my GOLD TEETH anywhere!",
            'Here, take this!',
            '{PLAYER} received HM04!',
            'HM04 is STRENGTH!',
          ]);
        } else {
          openDialog([
            'WARDEN: Hif fuff hefifoo! Ha lof ha feef ee hafahi ho. Heff hee fwee!',
            'WARDEN: Ah howhee ho hoo! Eef ee hafahi ho!',
            "(The WARDEN can't speak clearly without his GOLD TEETH!)",
          ]);
        }
        break;

      case 'koga':
        if (game.badges.includes('SOUL')) {
          openDialog([
            'KOGA: If a POKéMON gets poisoned, it will suffer as the battle continues!',
            'TM06 contains TOXIC!',
          ]);
          break;
        }
        openDialog(
          [
            'KOGA: Fwahahaha!',
            'A mere child like you dares to challenge me?',
            'Very well, I shall show you true terror as a ninja master!',
            'Poison brings steady doom! Sleep! Despair!',
          ],
          () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'gym',
              trainer: {
                id: 'koga',
                name: 'KOGA',
                portrait: 'rocket',
                prize: 4257,
                loseText: 'KOGA: Humph! You have proven your worth!',
              },
              enemyParty: [
                GameData.createPokemon('koffing', 37),
                GameData.createPokemon('muk', 39),
                GameData.createPokemon('koffing', 37),
                GameData.createPokemon('weezing', 43),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.badges.push('SOUL');
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      'Humph! You have proven your worth!',
                      'Here! Take the SOULBADGE!',
                      '{PLAYER} received the SOULBADGE!',
                      'Now that you have the SOULBADGE, the DEFENSE of your POKéMON increases!',
                      'It also lets you SURF outside of battle!',
                      'Ah! Take this too!',
                    ],
                    () => {
                      saveCheckpoint();
                      game.mode = 'victory';
                    },
                  );
                }
              },
            });
          },
        );
        break;

      case 'lavender_mart':
        game.shopStock = [
          'greatball',
          'superpotion',
          'antidote',
          'parlyzheal',
          'awakening',
          'repel',
        ];
        openMartShop();
        break;

      case 'celadon_dept_mart':
        game.shopStock = [
          'greatball',
          'ultraball',
          'superpotion',
          'hyperpotion',
          'repel',
          'antidote',
          'parlyzheal',
          'awakening',
        ];
        openMartShop();
        break;

      case 'name_rater':
        if (game.party.length === 0) {
          openDialog(['You have no POKéMON to rate!']);
          break;
        }
        openDialog(
          [
            'Hello, hello! I am the official NAME RATER! Want me to nickname your lead ' +
              game.party[0].name +
              '?',
          ],
          () => {
            game.choice = {
              options: ['RENAME', 'NO'],
              idx: 0,
              onPick: (i) => {
                if (i !== 0) return;
                openNamingScreen(
                  'NICKNAME FOR ' + game.party[0].name,
                  game.party[0].name,
                  (nm) => {
                    game.party[0].name = nm.toUpperCase();
                    openDialog([
                      'Done! From now on, this POKéMON shall be known as ' +
                        game.party[0].name +
                        '!',
                    ]);
                  },
                );
              },
            };
          },
        );
        break;

      case 'tower_rival':
        triggerTowerRival();
        break;

      case 'tower_ghost':
        if (game.flags.gotSilphScope || game.bag.silphscope > 0) {
          openDialog(
            [
              "The SILPH SCOPE identified the GHOST! It's the restless spirit of CUBONE's mother — MAROWAK!",
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'tower_marowak',
                  name: 'GHOST MAROWAK',
                  portrait: 'channeler',
                  prize: 0,
                  loseText: "The mother's spirit was calmed...",
                },
                enemyParty: [GameData.createPokemon('marowak', 30)],
                afterBattle: (won) => {
                  if (won) {
                    game.flags.towerGhostCleared = true;
                    openDialog(
                      [
                        'The spirit departed to the afterlife... The stairs to 7F are clear!',
                      ],
                      saveCheckpoint,
                    );
                  }
                },
              });
            },
          );
        } else {
          openDialog([
            'Be gone... Intruders... (You need the SILPH SCOPE from ROCKET HIDEOUT in CELADON CITY!)',
          ]);
        }
        break;

      case 'mr_fuji_tower':
        game.flags.rescuedFuji = true;
        openDialog(
          [
            'MR. FUJI: Heh? You came to save me? Thank you! Come with me to my house at the foot of POKéMON TOWER.',
          ],
          () => transitionToMap('mr_fujis_house', 3, 4, 'up'),
        );
        break;

      case 'mr_fuji_home':
        if (game.flags.gotPokeFlute) {
          openDialog(['MR. FUJI: Has my POKé FLUTE helped you?']);
        } else {
          game.flags.gotPokeFlute = true;
          game.addItem('pokeflute', 1);
          GameAudio.sfx('badge');
          openDialog(
            [
              'MR. FUJI: {PLAYER}, your POKéDEX quest may fail without love for your POKéMON. I think this may help your quest.',
              '{PLAYER} received a POKé FLUTE!',
            ],
            saveCheckpoint,
          );
        }
        break;

      case 'saffron_guard_npc':
        if (game.flags.saffronGuardsUnlocked) {
          openDialog([
            'GUARD: Thanks for the drink! You can pass through anytime!',
          ]);
        } else if (!giveGuardDrink()) {
          openDialog([
            "GUARD: I'm on guard duty. Gee, I'm thirsty, though! (Buy a drink at CELADON DEPT. STORE rooftop!)",
          ]);
        }
        break;

      case 'coin_case_man':
        if (game.flags.gotCoinCase) {
          openDialog([
            'I thought I was going to win it back... Good luck at the GAME CORNER!',
          ]);
        } else {
          game.flags.gotCoinCase = true;
          game.flags.coins = (game.flags.coins || 0) + 50;
          game.addItem('coincase', 1);
          GameAudio.sfx('badge');
          openDialog(
            [
              "Go ahead! Laugh! I'm flat out busted! No more slots for me! Here! I won't be needing this anymore!",
              '{PLAYER} received a COIN CASE (with 50 starter COINS)!',
            ],
            saveCheckpoint,
          );
        }
        break;

      case 'coin_clerk':
        if (!(game.bag.coincase > 0) && !game.flags.gotCoinCase) {
          openDialog([
            "Welcome to ROCKET GAME CORNER! You'll need a COIN CASE first (check the CELADON RESTAURANT)!",
          ]);
        } else {
          game.flags.coins = game.flags.coins ?? 50;
          openDialog(
            [
              'Welcome! You have ' +
                game.flags.coins +
                ' COINS. Buy 50 COINS for ¥1000?',
            ],
            () => {
              game.choice = {
                options: ['BUY 50 (¥1000)', 'NO'],
                idx: 0,
                onPick: (i) => {
                  if (i !== 0) return;
                  if (game.money < 1000) {
                    openDialog(["You can't afford the COINS!"]);
                    return;
                  }
                  game.money -= 1000;
                  game.flags.coins += 50;
                  GameAudio.sfx('confirm');
                  openDialog([
                    'Thank you! Here are your 50 COINS! (Total: ' +
                      game.flags.coins +
                      ')',
                  ]);
                },
              };
            },
          );
        }
        break;

      case 'gc_poster_rocket':
        openDialog(
          ["ROCKET: Hey! I'm guarding this poster! Go away, or else!"],
          () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'gym',
              trainer: {
                id: 'gc_poster_r',
                name: 'ROCKET',
                portrait: 'rocket',
                prize: 600,
                loseText: "Dang! My cover's blown!",
              },
              enemyParty: [
                GameData.createPokemon('raticate', 20),
                GameData.createPokemon('zubat', 20),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.gcRocketDone = true;
                  openDialog([
                    "ROCKET: Oh no! I'd better report this to the BOSS! (Check the poster on the wall!)",
                  ]);
                }
              },
            });
          },
        );
        break;

      case 'rh_lift_grunt':
        if (game.flags.gotLiftKey) {
          openDialog(['ROCKET: Oh no! I dropped the LIFT KEY!']);
        } else {
          openDialog(["ROCKET: Wait! You're not getting the LIFT KEY!"], () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'gym',
              trainer: {
                id: 'rh4_lift',
                name: 'ROCKET',
                portrait: 'rocket',
                prize: 630,
                loseText: 'Oh no! I dropped the LIFT KEY!',
              },
              enemyParty: [
                GameData.createPokemon('koffing', 21),
                GameData.createPokemon('zubat', 21),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.gotLiftKey = true;
                  game.addItem('liftkey', 1);
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      '{PLAYER} picked up the LIFT KEY! Now you can use the ELEVATOR!',
                    ],
                    saveCheckpoint,
                  );
                }
              },
            });
          });
        }
        break;

      case 'giovanni_hideout':
        openDialog(
          [
            'GIOVANNI: So! I must say, I am impressed you got here! TEAM ROCKET captures POKéMON from around the world.',
            'I am the leader, GIOVANNI! For your insolence, you will feel a world of pain!',
          ],
          () => {
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'gym',
              trainer: {
                id: 'giovanni_1',
                name: 'GIOVANNI',
                portrait: 'giovanni',
                prize: 2871,
                loseText: 'WHAT! This cannot be!',
              },
              enemyParty: [
                GameData.createPokemon('onix', 25),
                GameData.createPokemon('rhyhorn', 24),
                GameData.createPokemon('kangaskhan', 29),
              ],
              afterBattle: (won) => {
                if (won) {
                  game.flags.giovanniHideoutDone = true;
                  game.flags.gotSilphScope = true;
                  game.addItem('silphscope', 1);
                  GameAudio.sfx('badge');
                  openDialog(
                    [
                      'GIOVANNI: I see that you raise POKéMON with utmost care. A child like you would never understand what I hope to achieve.',
                      'I shall step aside this time! I hope we meet again...',
                      'GIOVANNI vanished — and dropped the SILPH SCOPE!',
                      '{PLAYER} obtained the SILPH SCOPE!',
                    ],
                    saveCheckpoint,
                  );
                }
              },
            });
          },
        );
        break;

      case 'erika':
        if (game.badges.includes('RAINBOW')) {
          openDialog([
            "ERIKA: You are cataloging POKéMON? I must say I'm impressed. TM21 contains MEGA DRAIN!",
          ]);
        } else {
          openDialog(
            [
              "ERIKA: Hello. Lovely weather isn't it? It's so pleasant. ...Oh dear... I must have dozed off. Welcome.",
              'My name is ERIKA. I am the LEADER of CELADON GYM. My POKéMON are solely of the grass type. Very well, but I shall not lose.',
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'erika',
                  name: 'ERIKA',
                  portrait: 'erika',
                  prize: 2871,
                  loseText: 'Oh! I concede defeat. You are remarkably strong.',
                },
                enemyParty: [
                  GameData.createPokemon('victreebel', 29),
                  GameData.createPokemon('tangela', 24),
                  GameData.createPokemon('vileplume', 29),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.badges.push('RAINBOW');
                    game.addItem('tm21', 1);
                    GameAudio.sfx('badge');
                    openDialog(
                      [
                        'ERIKA: I must confer you the RAINBOWBADGE!',
                        '{PLAYER} received the RAINBOWBADGE!',
                        'The RAINBOWBADGE will make POKéMON up to L50 obey. Please also take this with you!',
                        '{PLAYER} received TM21 (MEGA DRAIN)!',
                      ],
                      () => {
                        saveCheckpoint();
                        game.mode = 'victory';
                      },
                    );
                  }
                },
              });
            },
          );
        }
        break;

      case 'lt_surge':
        if (game.badges.includes('THUNDER')) {
          openDialog([
            "LT. SURGE: A little word of advice, kid! Electricity is sure powerful! But, it's useless against ground-type POKéMON!",
          ]);
        } else {
          openDialog(
            [
              "LT. SURGE: Hey, kid! What do you think you're doing here? You won't live long in combat! That's for sure!",
              "I tell you kid, electric POKéMON saved me during the war! They zapped my enemies into paralysis! The same as I'll do to you!",
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'lt_surge',
                  name: 'LT. SURGE',
                  portrait: 'surge',
                  prize: 2376,
                  loseText:
                    "Whoa! You're the real deal, kid! Fine then, take the THUNDERBADGE!",
                },
                enemyParty: [
                  GameData.createPokemon('voltorb', 21),
                  GameData.createPokemon('pikachu', 18),
                  GameData.createPokemon('raichu', 24),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.badges.push('THUNDER');
                    game.addItem('tm24', 1);
                    GameAudio.sfx('badge');
                    openDialog(
                      [
                        "LT. SURGE: Whoa! You're the real deal, kid! Fine then, take the THUNDERBADGE!",
                        '{PLAYER} received the THUNDERBADGE!',
                        "The THUNDERBADGE cranks up your POKéMON's SPEED! And take this TM24 — it contains THUNDERBOLT!",
                        '{PLAYER} received TM24 (THUNDERBOLT)!',
                      ],
                      () => {
                        saveCheckpoint();
                        game.mode = 'victory';
                      },
                    );
                  }
                },
              });
            },
          );
        }
        break;

      case 'misty':
        if (game.badges.includes('CASCADE')) {
          openDialog([
            'TM11 teaches BUBBLEBEAM! Use it on an aquatic POKéMON!',
          ]);
        } else {
          openDialog(
            [
              "MISTY: Hi, you're a new face! Trainers who want to turn pro have to have a policy about POKéMON!",
              'My policy is an all-out offensive with water-type POKéMON!',
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'misty',
                  name: 'MISTY',
                  portrait: 'girl',
                  prize: 2079,
                  loseText: "Wow! You're too much!",
                },
                enemyParty: [
                  GameData.createPokemon('staryu', 18),
                  GameData.createPokemon('starmie', 21),
                ],
                afterBattle: (won) => {
                  if (won) {
                    game.badges.push('CASCADE');
                    game.addItem('tm11', 1);
                    GameAudio.sfx('badge');
                    openDialog(
                      [
                        "MISTY: Wow! You're too much! All right! You can have the CASCADEBADGE to show you beat me!",
                        '{PLAYER} received the CASCADEBADGE!',
                        'The CASCADEBADGE makes all POKéMON up to L30 obey! You can also have my favorite TM!',
                        '{PLAYER} received TM11 (BUBBLEBEAM)!',
                      ],
                      () => {
                        saveCheckpoint();
                        game.mode = 'victory';
                      },
                    );
                  }
                },
              });
            },
          );
        }
        break;

      case 'nugget_rocket':
        if (game.flags.nuggetRocketDone) {
          openDialog([
            'With your ability, you could become a top leader in TEAM ROCKET!',
          ]);
        } else {
          if (!game.flags.gotNugget) {
            game.flags.gotNugget = true;
            game.addItem('nugget', 1);
            GameAudio.sfx('confirm');
          }
          openDialog(
            [
              'Congratulations! You beat our 5 contest trainers! You just earned a fabulous prize!',
              '{PLAYER} received a NUGGET!',
              "By the way, would you like to join TEAM ROCKET? We're a group dedicated to evil using POKéMON!",
              "Want to join? Are you sure? Come on, join us! ...I'll have to convince you!",
            ],
            () => {
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'grass',
                trainer: {
                  id: 'nb_rocket',
                  name: 'ROCKET',
                  portrait: 'blue',
                  prize: 450,
                  loseText: 'Arrgh! You are good!',
                },
                enemyParty: [
                  GameData.createPokemon('ekans', 15),
                  GameData.createPokemon('zubat', 15),
                ],
                afterBattle: (won) => {
                  if (won) game.flags.nuggetRocketDone = true;
                },
              });
            },
          );
        }
        break;

      case 'bill':
        if (game.flags.gotSSTicket) {
          openDialog([
            "BILL: That cruise ship, S.S.ANNE, is in VERMILION CITY. Why don't you go instead of me?",
          ]);
        } else if (game.flags.billFixed) {
          game.flags.gotSSTicket = true;
          game.addItem('ssticket', 1);
          GameAudio.sfx('badge');
          openDialog(
            [
              'BILL: Yeehah! Thanks, bud! I owe you one!',
              "I've got to thank you... Oh here, maybe this'll do.",
              '{PLAYER} received an S.S. TICKET!',
              "That cruise ship, S.S.ANNE, is in VERMILION CITY. Why don't you go instead of me?",
            ],
            saveCheckpoint,
          );
        } else {
          game.flags.billAsked = true;
          openDialog([
            "Hiya! I'm a POKéMON... ...No I'm not! Call me BILL! I'm a true blue POKéMANIAC!",
            'I screwed up an experiment and got combined with a POKéMON! Help me out here!',
            'Go to my PC in the corner and run the Cell Separation System!',
          ]);
        }
        break;

      case 'gym_guide':
        if (game.badges.includes('BOULDER')) {
          openDialog(["Just as I thought! You're POKéMON champ material!"]);
        } else {
          openDialog([
            'Hiya! I can tell you have what it takes to become a POKéMON champ!',
            'BROCK uses Rock-type POKéMON! Water and Grass moves crush them. Changing your lead POKéMON in the START MENU can make matches easier!',
          ]);
        }
        break;

      case 'brock':
        if (game.badges.includes('BOULDER')) {
          openDialog([
            'BROCK: There are all kinds of trainers in the world! You appear to be very gifted as a POKéMON trainer!',
            'Go to the GYM in CERULEAN and test your abilities!',
          ]);
        } else {
          openDialog(
            [
              "I'm BROCK! I'm PEWTER's GYM LEADER!",
              "I believe in rock hard defense and determination! That's why my POKéMON are all the rock-type!",
              'Do you still want to challenge me? Fine then! Show me your best!',
            ],
            () => {
              const brockParty = [
                GameData.createPokemon('geodude', 12),
                GameData.createPokemon('onix', 14),
              ];
              startBattleWithShutter({
                kind: 'trainer',
                biome: 'gym',
                trainer: {
                  id: 'brock',
                  name: 'BROCK',
                  portrait: 'brock',
                  prize: 1386,
                  loseText: 'I took you for granted.',
                },
                enemyParty: brockParty,
                afterBattle: (won) => {
                  if (won) {
                    game.badges.push('BOULDER');
                    game.addItem('tm34', 1);
                    GameAudio.sfx('badge');
                    openDialog(
                      [
                        "BROCK: I took you for granted. As proof of your victory, here's the BOULDERBADGE!",
                        '{PLAYER} received the BOULDERBADGE!',
                        "That's an official POKéMON LEAGUE BADGE! Its bearer's POKéMON become more powerful!",
                        'Wait! Take this with you! {PLAYER} received TM34 (BIDE)!',
                      ],
                      () => {
                        saveCheckpoint();
                        game.mode = 'victory';
                      },
                    );
                  }
                },
              });
            },
          );
        }
        break;
    }
  }

  function triggerCeruleanRival() {
    game.flags.ceruleanRivalDone = true;
    game.alertBubble = { x: game.px, y: game.py, t: 0.7 };
    GameAudio.sfx('alert');
    openDialog(
      [
        "{RIVAL}: Yo! {PLAYER}! You're still struggling along back here?",
        "I'm doing great! I caught a bunch of strong and smart POKéMON! Here, let me see what you caught, {PLAYER}!",
      ],
      () => {
        game.alertBubble = null;
        const counter = game.flags.rivalStarter || 'squirtle';
        startBattleWithShutter({
          kind: 'trainer',
          biome: 'grass',
          trainer: {
            id: 'rival_cerulean',
            name: game.rivalName,
            portrait: 'blue',
            prize: 595,
            loseText: 'Hey! Take it easy! You won already!',
          },
          enemyParty: [
            GameData.createPokemon('pidgeotto', 18),
            GameData.createPokemon('abra', 15),
            GameData.createPokemon('rattata', 15),
            GameData.createPokemon(counter, 17),
          ],
          afterBattle: (won) => {
            if (won)
              openDialog([
                "{RIVAL}: Hey, guess what? I went to BILL's and got him to show me his rare POKéMON! Well, I better get rolling! Smell ya later!",
              ]);
          },
        });
      },
    );
  }

  function triggerRoute22Rival() {
    game.flags.route22RivalDone = true;
    game.alertBubble = { x: game.px, y: game.py, t: 0.7 };
    GameAudio.sfx('alert');
    openDialog(
      [
        "{RIVAL}: Hey! {PLAYER}! You're going to POKéMON LEAGUE?",
        "Forget it! You probably don't have any BADGEs! The guard won't let you through!",
        'By the way, did your POKéMON get any stronger?',
      ],
      () => {
        game.alertBubble = null;
        const counter = game.flags.rivalStarter || 'squirtle';
        startBattleWithShutter({
          kind: 'trainer',
          biome: 'grass',
          trainer: {
            id: 'rival_route22',
            name: game.rivalName,
            portrait: 'blue',
            prize: 280,
            loseText: 'Awww! You just lucked out!',
          },
          enemyParty: [
            GameData.createPokemon('pidgey', 9),
            GameData.createPokemon(counter, 8),
          ],
          afterBattle: (won) => {
            if (won) {
              openDialog([
                '{RIVAL}: I heard POKéMON LEAGUE has many tough trainers! I have to figure out how to get past them!',
                'You should quit dawdling and get a move on!',
              ]);
            }
          },
        });
      },
    );
  }

  function giveOaksParcel() {
    game.flags.gotParcel = true;
    game.addItem('parcel', 1);
    GameAudio.sfx('confirm');
    openDialog([
      'Hey! You came from PALLET TOWN?',
      'You know PROF. OAK, right? His order came in. Will you take it to him?',
      "{PLAYER} got OAK's PARCEL!",
    ]);
  }

  const DEFAULT_SHOP_STOCK = [
    'pokeball',
    'potion',
    'antidote',
    'parlyzheal',
    'burnheal',
  ];
  function openMartShop(stock) {
    if (stock) game.shopStock = stock;
    game.mode = 'shop';
    game.shopIdx = 0;
  }

  function triggerTrainerBattle(npc) {
    game.alertBubble = { x: npc.x, y: npc.y, t: 0.7 };
    GameAudio.sfx('alert');
    openDialog(npc.trainer.preText, () => {
      game.alertBubble = null;
      const party = npc.trainer.party.map(([lv, sp]) =>
        GameData.createPokemon(sp, lv),
      );
      const map = currentMap();
      startBattleWithShutter({
        kind: 'trainer',
        biome: map.gym ? 'gym' : map.forest ? 'forest' : 'grass',
        trainer: npc.trainer,
        enemyParty: party,
        afterBattle: (won) => {
          if (won) game.flags.trainersDefeated[npc.trainer.id] = true;
        },
      });
    });
  }

  function checkTileEvents() {
    const map = currentMap();
    if (
      game.mapId === 'pallet_town' &&
      game.flags.champion &&
      !game.flags.palletEchoShown &&
      game.py <= 2 &&
      game.px >= 9 &&
      game.px <= 12
    ) {
      game.flags.palletEchoShown = true;
      openDialog([
        "You almost expect PROF. OAK to shout 'HEY! WAIT!' — instead, a warm breeze blows from ROUTE 1. You've come a long way, Champion.",
      ]);
    }
    const warp = (map.warps || []).find(
      (w) => w.x === game.px && w.y === game.py,
    );
    if (warp) {
      if (warp.requireBadges && game.badges.length < warp.requireBadges) {
        openDialog([
          "The GYM's doors are locked...",
          '(You need ' + warp.requireBadges + ' BADGEs to challenge this GYM!)',
        ]);
        return true;
      }
      if (warp.requireItem && !(game.bag[warp.requireItem] > 0)) {
        openDialog([
          'The door is locked! You need the SECRET KEY from POKéMON MANSION!',
        ]);
        return true;
      }
      if (warp.requireFlag && !game.flags[warp.requireFlag]) {
        if (warp.requireFlag === 'champion') {
          openDialog([
            'GUARD: Only the POKéMON LEAGUE CHAMPION may enter CERULEAN CAVE!',
          ]);
        } else {
          openDialog([
            'The door is sealed! Defeat the trainer in this chamber first!',
          ]);
        }
        return true;
      }
      if (
        game.mapId === 'safari_zone_gate' &&
        String(warp.to).startsWith('safari_zone_') &&
        warp.to !== 'safari_zone_gate' &&
        !game.flags.safariActive
      ) {
        openDialog(
          ['SAFARI ZONE WORKER: Please pay the ¥500 fee at the counter first!'],
          () => {
            game.py = 2;
            game.moveFromY = 2;
            game.moveToY = 2;
            game.pDir = 'down';
          },
        );
        return;
      }
      transitionToMap(warp.to, warp.toX, warp.toY, warp.dir);
      return;
    }

    const trig = (map.triggers || []).find(
      (t) => t.x === game.px && t.y === game.py,
    );
    if (trig) {
      if (trig.event === 'oak_grass_stop' && !game.flags.starter) {
        game.alertBubble = { x: game.px, y: game.py, t: 0.8 };
        GameAudio.sfx('alert');
        openDialog(
          [
            "OAK: Hey! Wait! Don't go out!",
            "OAK: It's unsafe! Wild POKéMON live in tall grass! You need your own POKéMON for your protection.",
            'I know! Here, come with me!',
          ],
          () => {
            game.alertBubble = null;
            transitionToMap('oaks_lab', 5, 5, 'up');
            openDialog([
              "{RIVAL}: Gramps! I'm fed up with waiting!",
              "OAK: {RIVAL}? Oh, that's right, I told you to come! Just wait!",
              'Here, {PLAYER}! There are 3 POKéMON here inside the POKé BALLs on the table. Choose one!',
            ]);
          },
        );
        return;
      }
      if (
        trig.event === 'rival_lab_battle' &&
        game.flags.starter &&
        !game.flags.rivalLabDone
      ) {
        game.flags.rivalLabDone = true;
        openDialog(
          [
            "{RIVAL}: Wait {PLAYER}! Let's check out our POKéMON! Come on, I'll take you on!",
          ],
          () => {
            const rMon = GameData.createPokemon(game.flags.rivalStarter, 5);
            startBattleWithShutter({
              kind: 'trainer',
              biome: 'lab',
              trainer: {
                id: 'rival_lab',
                name: game.rivalName,
                portrait: 'blue',
                prize: 175,
                loseText: 'WHAT? Unbelievable! I picked the wrong POKéMON!',
              },
              enemyParty: [rMon],
              afterBattle: (won) => {
                if (!won) {
                  game.healParty();
                  enterMap('oaks_lab', 5, 6, 'down', false);
                }
                openDialog([
                  "{RIVAL}: Okay! I'll make my POKéMON fight to toughen it up! {PLAYER}! Gramps! Smell you later!",
                ]);
              },
            });
          },
        );
        return;
      }
      if (
        trig.event === 'viridian_oldman_block' &&
        !game.flags.deliveredParcel
      ) {
        openDialog(
          [
            "OLD MAN: You can't go through here! This is private property!",
            "GIRL: Oh Grandpa! Don't be so mean! He hasn't had his coffee yet.",
          ],
          () => {
            game.py = 10;
            game.moveFromY = 10;
            game.moveToY = 10;
            game.pDir = 'down';
          },
        );
        return;
      }
      if (
        trig.event === 'viridian_parcel_trigger' &&
        !game.flags.gotParcel &&
        !game.flags.deliveredParcel
      ) {
        giveOaksParcel();
        return;
      }
      if (trig.event === 'museum_gate' && !game.flags.museumPaid) {
        runNpcInteraction({ onInteract: 'museum_ticket' });
        game.py = 5;
        game.moveFromY = 5;
        game.moveToY = 5;
        return;
      }
      if (
        trig.event === 'route22_rival_trigger' &&
        game.flags.deliveredParcel &&
        !game.flags.route22RivalDone &&
        !game.badges.includes('BOULDER')
      ) {
        triggerRoute22Rival();
        return;
      }

      if (
        trig.event === 'saffron_guard_thirsty' &&
        !game.flags.saffronGuardsUnlocked &&
        !giveGuardDrink()
      ) {
        openDialog(
          [
            "GUARD: I'm on guard duty. Gee, I'm thirsty, though! Oh wait there, the road's closed.",
          ],
          () => {
            game.py = 2;
            game.moveFromY = 2;
            game.moveToY = 2;
            game.pDir = 'up';
          },
        );
        return;
      }
      if (
        trig.event === 'saffron_guard_thirsty_south' &&
        !game.flags.saffronGuardsUnlocked &&
        !giveGuardDrink()
      ) {
        openDialog(
          [
            "GUARD: I'm on guard duty. Gee, I'm thirsty, though! Oh wait there, the road's closed.",
          ],
          () => {
            game.py = 3;
            game.moveFromY = 3;
            game.moveToY = 3;
            game.pDir = 'down';
          },
        );
        return;
      }
      if (trig.event === 'ss_anne_ticket_check') {
        if (game.flags.ssAnneDeparted) {
          openDialog(['SAILOR: The S.S. ANNE already set sail!'], () => {
            game.py = 28;
            game.moveFromY = 28;
            game.moveToY = 28;
            game.pDir = 'up';
          });
          return;
        }
        if (!game.flags.gotSSTicket && !(game.bag.ssticket > 0)) {
          openDialog(
            [
              'SAILOR: Welcome to S.S. ANNE! Excuse me, do you have a ticket? Sorry! You need a ticket to get aboard.',
            ],
            () => {
              game.py = 28;
              game.moveFromY = 28;
              game.moveToY = 28;
              game.pDir = 'up';
            },
          );
          return;
        }
      }

      if (trig.event === 'tower_rival_trigger' && !game.flags.towerRivalDone) {
        triggerTowerRival();
        return;
      }
      if (trig.event === 'tower_heal_pad' && !game.towerPadHealed) {
        game.towerPadHealed = true;
        game.healParty();
        GameAudio.sfx('heal');
        openDialog([
          "Entered purified, protected zone! {PLAYER}'s POKéMON are fully healed!",
        ]);
        return;
      }
      if (trig.event === 'tower_ghost_block' && !game.flags.towerGhostCleared) {
        if (game.flags.gotSilphScope || game.bag.silphscope > 0) {
          runNpcInteraction({ onInteract: 'tower_ghost' });
        } else {
          openDialog(
            [
              "Be gone... Intruders... (You need the SILPH SCOPE from CELADON's ROCKET HIDEOUT!)",
            ],
            () => {
              game.py = 14;
              game.moveFromY = 14;
              game.moveToY = 14;
              game.pDir = 'up';
            },
          );
        }
        return;
      }
      if (
        trig.event === 'saffron_guard_east' &&
        !game.flags.saffronGuardsUnlocked
      ) {
        if (!giveGuardDrink()) {
          openDialog(
            [
              "GUARD: I'm on guard duty. Gee, I'm thirsty, though! Oh wait there, the road's closed.",
            ],
            () => {
              game.px = 4;
              game.moveFromX = 4;
              game.moveToX = 4;
              game.pDir = 'right';
            },
          );
        }
        return;
      }
      if (
        trig.event === 'saffron_guard_west' &&
        !game.flags.saffronGuardsUnlocked
      ) {
        if (!giveGuardDrink()) {
          openDialog(
            [
              "GUARD: I'm on guard duty. Gee, I'm thirsty, though! Oh wait there, the road's closed.",
            ],
            () => {
              game.px = 3;
              game.moveFromX = 3;
              game.moveToX = 3;
              game.pDir = 'left';
            },
          );
        }
        return;
      }

      if (
        trig.event === 'ss_anne_rival_trigger' &&
        !game.flags.ssAnneRivalDone
      ) {
        triggerSSAnneRival();
        return;
      }

      if (
        trig.event === 'cerulean_rival_trigger' &&
        !game.flags.ceruleanRivalDone
      ) {
        triggerCeruleanRival();
        return;
      }
    }

    // Trainer Line-of-Sight check
    for (const npc of getActiveNpcs(map)) {
      if (!npc.trainer || game.flags.trainersDefeated[npc.trainer.id]) continue;
      const sight = npc.sight || 4;
      let spotted = false;
      if (
        npc.dir === 'left' &&
        game.py === npc.y &&
        game.px < npc.x &&
        npc.x - game.px <= sight
      )
        spotted = true;
      if (
        npc.dir === 'right' &&
        game.py === npc.y &&
        game.px > npc.x &&
        game.px - npc.x <= sight
      )
        spotted = true;
      if (
        npc.dir === 'up' &&
        game.px === npc.x &&
        game.py < npc.y &&
        npc.y - game.py <= sight
      )
        spotted = true;
      if (
        npc.dir === 'down' &&
        game.px === npc.x &&
        game.py > npc.y &&
        game.py - npc.y <= sight
      )
        spotted = true;
      if (spotted) {
        triggerTrainerBattle(npc);
        return;
      }
    }

    // Rocket Hideout Spinner Tiles ('1' up, '2' down, '3' left, '4' right, '5' stop)
    const spinTile = getTileAt(map, game.px, game.py);
    if (spinTile === '1') {
      game.spinning = 'up';
      GameAudio.sfx('blip');
      return;
    }
    if (spinTile === '2') {
      game.spinning = 'down';
      GameAudio.sfx('blip');
      return;
    }
    if (spinTile === '3') {
      game.spinning = 'left';
      GameAudio.sfx('blip');
      return;
    }
    if (spinTile === '4') {
      game.spinning = 'right';
      GameAudio.sfx('blip');
      return;
    }
    if (spinTile === '5') {
      game.spinning = null;
    }

    // Tall grass wild encounter
    const ch = getTileAt(map, game.px, game.py);
    if (game.flags.repelSteps > 0) {
      game.flags.repelSteps--;
      if (game.flags.repelSteps === 0) openDialog(["REPEL's effect wore off!"]);
    }
    if (ch !== '~' && game.flags.surfing) {
      game.flags.surfing = false;
    }
    if (
      (Tiles.isGrass(ch) || (ch === '~' && game.flags.surfing)) &&
      game.party.length > 0 &&
      !(game.flags.repelSteps > 0)
    ) {
      VFX.spawnGrassRustle(game.px * 16, game.py * 16);
      const table = GameData.ENCOUNTERS[game.mapId];
      if (table && Math.random() < (map.cave ? 0.06 : 0.14)) {
        const [lv, sp] = table[Math.floor(Math.random() * table.length)];
        const wild = GameData.createPokemon(sp, lv);
        if (
          game.flags.safariActive &&
          String(game.mapId).startsWith('safari_zone_')
        ) {
          // Authentic Gen 1 Safari Zone Catch/Flee + Bait/Rock mechanics
          const spInfo = GameData.SPECIES[sp] || {};
          const name = wild.name;
          const baseCatch = spInfo.catchRate || 45;
          const baseEscape = Math.max(
            10,
            Math.min(240, Math.floor((spInfo.spe || 50) * 2)),
          );
          let catchRate = baseCatch;
          let escapeFactor = baseEscape;
          let baitTurns = 0;
          let angryTurns = 0;

          const safariTurnEnd = (msgPrefix) => {
            if (baitTurns > 0) {
              baitTurns--;
              if (baitTurns === 0) {
                catchRate = baseCatch;
                escapeFactor = baseEscape;
              }
            }
            if (angryTurns > 0) {
              angryTurns--;
              if (angryTurns === 0) {
                catchRate = baseCatch;
                escapeFactor = baseEscape;
              }
            }
            const statusMsg =
              baitTurns > 0
                ? 'Wild ' + name + ' is eating!'
                : angryTurns > 0
                  ? 'Wild ' + name + ' is angry!'
                  : 'Wild ' + name + ' is watching carefully!';
            const fled = Math.floor(Math.random() * 256) < escapeFactor;
            if (fled) {
              openDialog([...msgPrefix, statusMsg, 'Wild ' + name + ' fled!']);
            } else {
              openDialog(
                [
                  ...msgPrefix,
                  statusMsg,
                  'SAFARI BALLs left: ' + (game.flags.safariBalls || 0),
                ],
                promptSafariMenu,
              );
            }
          };

          const promptSafariMenu = () => {
            game.choice = {
              options: ['BALL', 'BAIT', 'ROCK', 'RUN'],
              idx: 0,
              onPick: (i) => {
                if (i === 3) {
                  openDialog(['Got away safely!']);
                  return;
                }
                if (i === 1) {
                  // Gen 1 BAIT: halves catch rate & halves escape factor for 1-5 turns
                  baitTurns = 1 + Math.floor(Math.random() * 5);
                  angryTurns = 0;
                  catchRate = Math.max(3, Math.floor(catchRate / 2));
                  escapeFactor = Math.max(3, Math.floor(escapeFactor / 2));
                  safariTurnEnd(['{PLAYER} threw some BAIT!']);
                  return;
                }
                if (i === 2) {
                  // Gen 1 ROCK: doubles catch rate & doubles escape factor for 1-5 turns
                  angryTurns = 1 + Math.floor(Math.random() * 5);
                  baitTurns = 0;
                  catchRate = Math.min(255, catchRate * 2);
                  escapeFactor = Math.min(255, escapeFactor * 2);
                  safariTurnEnd(['{PLAYER} threw a ROCK!']);
                  return;
                }
                if ((game.flags.safariBalls || 0) <= 0) {
                  game.flags.safariActive = false;
                  openDialog(
                    [
                      'PA: Ding-dong! You have no SAFARI BALLs left!',
                      'Your SAFARI GAME is over!',
                    ],
                    () => transitionToMap('safari_zone_gate', 3, 4, 'down'),
                  );
                  return;
                }
                game.flags.safariBalls -= 1;
                // Gen 1 Safari Ball (1.5x effective catch rate on 0..200 scale)
                const roll = Math.floor(Math.random() * 201);
                if (roll < Math.min(200, Math.floor(catchRate * 1.5))) {
                  if (game.party.length < 6) game.party.push(wild);
                  else game.pcBox.push(wild);
                  game.markCaught(sp);
                  playMapJingle('jingle_caught');
                  openDialog(
                    [
                      'All right! ' + name + ' was caught!',
                      'SAFARI BALLs left: ' + game.flags.safariBalls,
                    ],
                    () => {
                      if (game.flags.safariBalls <= 0) {
                        game.flags.safariActive = false;
                        openDialog(
                          [
                            'PA: Ding-dong! You are out of SAFARI BALLs!',
                            'Your SAFARI GAME is over!',
                          ],
                          () =>
                            transitionToMap('safari_zone_gate', 3, 4, 'down'),
                        );
                      }
                    },
                  );
                } else {
                  if (game.flags.safariBalls <= 0) {
                    game.flags.safariActive = false;
                    openDialog(
                      [
                        'Darn! The POKéMON broke free!',
                        'PA: Ding-dong! You are out of SAFARI BALLs!',
                        'Your SAFARI GAME is over!',
                      ],
                      () => transitionToMap('safari_zone_gate', 3, 4, 'down'),
                    );
                  } else {
                    safariTurnEnd(['Darn! The POKéMON broke free!']);
                  }
                }
              },
            };
          };

          openDialog(
            [
              'Wild ' + name + ' (Lv' + lv + ') appeared!',
              'SAFARI BALLs left: ' + (game.flags.safariBalls || 0),
            ],
            promptSafariMenu,
          );
        } else {
          startBattleWithShutter({
            kind: 'wild',
            biome: map.forest ? 'forest' : 'grass',
            enemyParty: [wild],
          });
        }
      }
    }
  }

  function checkEasterEggInteract(map, tx, ty) {
    const mid = game.mapId || '';
    const ch = getTileAt(map, tx, ty);

    // 1. Red's Room Texas Rangers Pennant / DANNY nod
    if (mid === 'reds_house_2f' && ty <= 1 && tx >= 3 && tx <= 5) {
      GameAudio.sfx('confirm');
      openDialog([
        'A blue-and-red Texas Rangers pennant hangs proudly on the wall!',
        "A tiny gold tag stitched on the corner reads: '2023 — Built for DANNY.'",
      ]);
      return true;
    }

    // 2. Vermilion Dock: The S.S. Anne Mew Truck!
    if (
      mid === 'vermilion_dock' &&
      tx >= 15 &&
      tx <= 18 &&
      ty >= 1 &&
      ty <= 3
    ) {
      GameAudio.sfx('confirm');
      if (game.bag.hm04 > 0) {
        if (!game.flags.mewTruckReward) {
          game.flags.mewTruckReward = true;
          game.addItem('rarecandy', 1);
          openDialog([
            "There's a mysterious white truck parked by the dock...",
            "{PLAYER}'s POKéMON pushed with STRENGTH! Beneath the bumper, a faint pink pawprint shimmers and vanishes on the sea breeze!",
            'You found a hidden RARE CANDY! (The legend lives on!)',
          ]);
        } else {
          playMapJingle('unused_song');
          openDialog([
            'The mysterious white truck sits quietly by the S.S. Anne dock. A faint pink sparkle lingers in the air.',
          ]);
        }
      } else {
        openDialog([
          "There's a mysterious white truck parked near the S.S. Anne! Maybe with HM04 STRENGTH you could push it...",
        ]);
      }
      return true;
    }

    // 3. Cinnabar Island East Coast: Harmless MissingNo. Glitch Nod!
    if (
      mid === 'cinnabar_island' &&
      ch === '~' &&
      tx >= map.grid[0].length - 3
    ) {
      game.glitchFx = 1.4;
      GameAudio.sfx('alert');
      openDialog([
        "Whoa! A strange flickering silhouette ('M... MISSINGNO.?) briefly appeared in the surf, then dissolved peacefully!",
        'Your 6th bag item feels oddly heavier... (Just kidding — your save is 100% safe!)',
      ]);
      return true;
    }

    // 3b. Cinnabar shore: Pikachu's Beach minigame!
    if (
      mid === 'cinnabar_island' &&
      ch === '~' &&
      tx < map.grid[0].length - 3
    ) {
      GameAudio.sfx('confirm');
      openDialog(
        ["The waves wash up on CINNABAR ISLAND's shore... A SURFING PIKACHU is playing in the surf!"],
        () => {
          game.choice = {
            options: ["PLAY PIKACHU'S BEACH", 'NOT NOW'],
            idx: 0,
            onPick: (i) => {
              if (i === 0) startPikachuBeach();
            },
          };
        },
      );
      return true;
    }

    // 4. Mt. Moon B2F: Clefairy Dance at Night!
    if (mid === 'mt_moon_b2f' && tx >= 8 && tx <= 12 && ty >= 6 && ty <= 10) {
      const hr = new Date().getHours();
      if (hr >= 19 || hr < 6) {
        game.musicFx = 2.6;
        GameAudio.sfx('levelup');
        openDialog([
          'Under the silver glow of the cavern, wild CLEFAIRY are dancing in a circle around a Moon Stone!',
          'They pause, wave happily, and leave a soft lunar shimmer on the rock.',
        ]);
        return true;
      }
    }

    // 5. Pewter PokéCenter: Jigglypuff's Song!
    if (
      mid === 'pewter_pokecenter' &&
      tx >= 1 &&
      tx <= 3 &&
      ty >= 4 &&
      ty <= 6
    ) {
      game.musicFx = 3.0;
      game.healParty();
      playMapJingle('jigglypuff_song');
      openDialog([
        'JIGGLYPUFF: Pu-pu-puu... ♪',
        'Your eyelids feel heavy... You wake up with a tiny marker doodle on your cheek, and your party feels completely refreshed!',
      ]);
      return true;
    }

    // 6. Oak's Lab: Hidden Field Notes from Prof. Oak
    if (
      mid === 'oaks_lab' &&
      (ch === 'b' || ch === 'B' || (ty <= 2 && tx >= 0 && tx <= 2))
    ) {
      const notes = [
        "PROF. OAK'S NOTE #1: 'Remember — there's a time and place for everything, especially riding a BICYCLE indoors!'",
        "PROF. OAK'S NOTE #2: 'They say a mysterious truck is parked by the Vermilion dock. Nonsense... probably.'",
        "PROF. OAK'S NOTE #3: 'My grandson's name? Ah yes, {RIVAL}! I definitely didn't forget it again.'",
      ];
      const idx = (game.flags.oakNoteIdx || 0) % notes.length;
      game.flags.oakNoteIdx = idx + 1;
      openDialog([notes[idx]]);
      return true;
    }

    // 7. Celadon Mansion: Secret Developer Room!
    if (
      mid.includes('celadon_mansion') &&
      (ch === 'p' || ch === 'P' || ch === 'b' || ch === 'B')
    ) {
      const caught = Object.keys(game.dexCaught).length;
      GameAudio.sfx('levelup');
      const msg =
        caught >= 150
          ? "SECRET DEV ROOM: INCREDIBLE!! You caught all 150 Kanto POKéMON! You've earned the PIXEL MASTER DIPLOMA!"
          : 'SECRET DEV ROOM: Welcome to the Pixel Art Studio! Every single sprite, tile, and VFX here is raw pixels in code. Pokédex: ' +
            caught +
            '/150 caught!';
      openDialog([msg]);
      return true;
    }

    // Extra world details across Kanto
    if (
      (mid.includes('pokecenter') ||
        mid.includes('center') ||
        mid === 'indigo_plateau_lobby') &&
      ch === 'P'
    ) {
      game.mode = 'pc';
      game.pcCol = 0; // 0 = Party, 1 = PC Box
      game.pcPartyIdx = 0;
      game.pcBoxIdx = 0;
      game.pcMsg = "BILL's PC: Z Transfer, L/R Column, X Exit";
      GameAudio.sfx('confirm');
      return true;
    }
    if (mid === 'reds_house_2f' && ch === 'P') {
      game.flags._pcTap = (game.flags._pcTap || 0) + 1;
      if (game.flags._pcTap >= 3) {
        game.flags._pcTap = 0;
        GameAudio.sfx('heal');
        openDialog([
          'BOOT LOG: KANTO PIXEL ENGINE v2.0',
          '150/150 POKéMON rendered from raw pixels — zero image files detected!',
        ]);
        return;
      }
    }
    if (
      mid === 'route_4' &&
      ch === 'S' &&
      game.party.some((m) => m.id === 'gyarados')
    ) {
      GameAudio.sfx('confirm');
      openDialog([
        "A familiar salesman stares at your GYARADOS in shock: 'Wait—THAT'S the ¥500 MAGIKARP I sold you?! I'm in the wrong line of work!'",
      ]);
      return true;
    }
    if (
      mid.includes('pokemon_tower') &&
      (ch === 'T' || ch === 'g' || ch === 's' || ch === 'S')
    ) {
      game.towerInspects = (game.towerInspects || 0) + 1;
      if (game.towerInspects >= 3) {
        game.towerInspects = 0;
        game.haunterFx = 1.8;
        GameAudio.sfx('alert');
        openDialog([
          'A mischievous HAUNTER peeks out from behind the memorial stone!',
          "HAUNTER: 'Hehe... just checking if you're brave! Boo!' It vanishes in purple sparkles.",
        ]);
        return true;
      }
    }
    if (
      mid === 'silph_co_11f' &&
      (ch === 'p' || ch === 'P' || ch === 'b' || ch === 'B')
    ) {
      GameAudio.sfx('heal');
      openDialog([
        "SILPH CO. ESPRESSO-MATIC 3000: 'Out of order since Team Rocket arrived. Still warm somehow.' You sip a tiny cup — your step feels brisker!",
      ]);
      return true;
    }
    if (
      mid === 'ss_anne_captain' &&
      game.flags.gotCut &&
      tx >= 3 &&
      tx <= 6 &&
      ty <= 2
    ) {
      game.musicFx = 2.0;
      GameAudio.sfx('confirm');
      openDialog([
        "CAPTAIN: 'Ahoy! Here's an old sailor's riddle: One sleeps in Seafoam's frost, one crackles in the Power Plant, and one blazes on Victory Road!'",
      ]);
      return true;
    }
    if (mid === 'cerulean_cave_b1f' && game.flags.mewtwoDone && ty <= 3) {
      game.mewFx = 2.8;
      GameAudio.sfx('levelup');
      openDialog([
        'A playful pink silhouette darts behind the glowing crystal and giggles softly...',
        'Somewhere out there, #151 is watching.',
      ]);
      return true;
    }
    return false;
  }

  function interactFacing() {
    const map = currentMap();
    const dx = game.pDir === 'left' ? -1 : game.pDir === 'right' ? 1 : 0;
    const dy = game.pDir === 'up' ? -1 : game.pDir === 'down' ? 1 : 0;
    const tx = game.px + dx;
    const ty = game.py + dy;

    const npcs = getActiveNpcs(map);
    let npc = npcs.find((n) => n.x === tx && n.y === ty);
    if (!npc) {
      const ch = getTileAt(map, tx, ty);
      if (ch === 'u' || ch === 'v') {
        npc = npcs.find((n) => n.x === tx + dx && n.y === ty + dy);
      }
    }
    if (npc && npc.pushable) {
      if (!(game.bag.hm04 > 0)) {
        openDialog(["It's a huge boulder! You need HM04 STRENGTH to move it."]);
        return;
      }
      const bx =
        npc.x + (game.pDir === 'right' ? 1 : game.pDir === 'left' ? -1 : 0);
      const by =
        npc.y + (game.pDir === 'down' ? 1 : game.pDir === 'up' ? -1 : 0);
      const targetCh = getTileAt(map, bx, by);
      if (targetCh === '~' && game.mapId === 'seafoam_islands_b4f') {
        npc.x = bx;
        npc.y = by;
        game.flags.seafoamCurrentCalmed = true;
        GameAudio.sfx('confirm');
        openDialog([
          "{PLAYER}'s POKéMON pushed the boulder into the rushing current!",
          'The raging water current calmed down! You can now SURF to ARTICUNO!',
        ]);
        return;
      }
      if (!isBlocked(map, bx, by)) {
        npc.x = bx;
        npc.y = by;
        GameAudio.sfx('confirm');
        return;
      }
      openDialog(["The boulder can't be pushed any further that way."]);
      return;
    }
    if (npc) {
      const opp = { up: 'down', down: 'up', left: 'right', right: 'left' }[
        game.pDir
      ];
      npc.dir = opp;
      runNpcInteraction(npc);
      return;
    }

    if (checkEasterEggInteract(map, tx, ty)) return;
    if (game.mapId === 'oaks_lab' && map.starterBalls) {
      const sb = map.starterBalls.find((s) => s.x === tx && s.y === ty);
      if (sb) {
        if (game.flags.starter) {
          openDialog(['Those are POKé BALLs. They contain POKéMON!']);
          return;
        }
        openDialog([sb.prompt], () => {
          game.choice = {
            options: ['YES', 'NO'],
            idx: 0,
            onPick: (i) => {
              if (i !== 0) return;
              const counter = {
                charmander: 'squirtle',
                squirtle: 'bulbasaur',
                bulbasaur: 'charmander',
              }[sb.species];
              game.flags.starter = sb.species;
              game.flags.rivalStarter = counter;
              const starterMon = GameData.createPokemon(sb.species, 5);
              game.party.push(starterMon);
              game.markCaught(sb.species);
              playMapJingle('jingle_obtained');
              openDialog([
                'This POKéMON is really energetic!',
                '{PLAYER} received a ' + starterMon.name + '!',
                "{RIVAL}: I'll take this one, then!",
                '{RIVAL} received a ' + GameData.SPECIES[counter].name + '!',
              ]);
            },
          };
        });
        return;
      }
    }

    if (map.items) {
      const it = map.items.find(
        (i) => i.x === tx && i.y === ty && !game.flags.itemsTaken[i.id],
      );
      if (it) {
        game.flags.itemsTaken[it.id] = true;
        game.addItem(it.item, it.qty);
        GameAudio.sfx('confirm');
        playMapJingle('jingle_item');
        const itemDef = GameData.ITEMS[it.item];
        openDialog([
          '{PLAYER} found ' +
            itemDef.name +
            (it.qty > 1 ? ' x' + it.qty : '') +
            '!',
        ]);
        return;
      }
    }

    if (map.fossils && !game.flags.fossilChosen) {
      const fos = map.fossils.find((f) => f.x === tx && f.y === ty);
      if (fos) {
        if (!game.flags.mtMoonNerdDone) {
          runNpcInteraction({ onInteract: 'mt_moon_nerd' });
          return;
        }
        openDialog(['You want the ' + fos.name + '?'], () => {
          game.choice = {
            options: ['YES', 'NO'],
            idx: 0,
            onPick: (i) => {
              if (i !== 0) return;
              game.flags.fossilChosen = fos.id;
              game.addItem(fos.id, 1);
              GameAudio.sfx('badge');
              openDialog([
                '{PLAYER} got the ' + fos.name + '!',
                'SUPER NERD: All right. Then the other one is mine!',
              ]);
            },
          };
        });
        return;
      }
    }

    // Cuttable thin tree ('J')
    const faceTile = getTileAt(map, tx, ty);
    if (faceTile === 'J') {
      const cutter = game.party.find((m) =>
        m.moves.some((mv) => mv.id === 'cut'),
      );
      if (cutter && game.badges.includes('CASCADE')) {
        openDialog(['This tree can be CUT! Would you like to use CUT?'], () => {
          game.choice = {
            options: ['YES', 'NO'],
            idx: 0,
            onPick: (i) => {
              if (i !== 0) return;
              game.cutTrees.add(game.mapId + ':' + tx + ',' + ty);
              GameAudio.sfx('hit');
              VFX.spawnJumpDust(tx * 16, ty * 16);
              openDialog([cutter.name + ' hacked away with CUT!']);
            },
          };
        });
      } else {
        openDialog(['This tree looks like it can be CUT!']);
      }
      return;
    }

    // Game Corner Slot Machine ('8')
    if (faceTile === '8') {
      playSlotMachine();
      return;
    }
    // Game Corner Rocket Poster ('9') -> Secret Switch!
    if (faceTile === '9') {
      if (game.flags.hideoutOpen) {
        openDialog([
          'A secret switch behind the poster! The stairs to ROCKET HIDEOUT are open.',
        ]);
      } else {
        game.flags.hideoutOpen = true;
        GameAudio.sfx('badge');
        openDialog([
          "Hey! A switch behind the poster?! Let's push it! ...CLICK! A secret staircase opened!",
        ]);
      }
      return;
    }
    // Celadon Dept. Store Rooftop Vending Machine ('0')
    if (faceTile === '0') {
      openDialog(
        ["A VENDING MACHINE! Here's the menu (Money: ¥" + game.money + '):'],
        () => {
          game.choice = {
            options: [
              'FRESH WATER ¥200',
              'SODA POP ¥300',
              'LEMONADE ¥350',
              'CANCEL',
            ],
            idx: 0,
            onPick: (i) => {
              if (i === 3) return;
              const list = [
                ['freshwater', 200],
                ['sodapop', 300],
                ['lemonade', 350],
              ];
              const [id, price] = list[i];
              if (game.money < price) {
                openDialog(['Not enough money!']);
                return;
              }
              game.money -= price;
              game.addItem(id, 1);
              GameAudio.sfx('confirm');
              openDialog([
                'Clang! ' + GameData.ITEMS[id].name + ' popped out!',
              ]);
            },
          };
        },
      );
      return;
    }

    // Vermilion Gym trash-can double-switch puzzle ('e')
    if (game.mapId === 'vermilion_gym' && faceTile === 'e') {
      if (game.flags.vermilionLocksOpen) {
        openDialog(["Nope! There's only trash here."]);
        return;
      }
      if (!game.vermilionPuzzle) initVermilionPuzzle();
      const canIdx = VERMILION_CANS.findIndex(
        ([cx, cy]) => cx === tx && cy === ty,
      );
      const pz = game.vermilionPuzzle;
      if (!pz.foundFirst) {
        if (canIdx === pz.first) {
          pz.foundFirst = true;
          GameAudio.sfx('confirm');
          openDialog([
            "Hey! There's a switch under the trash! Turn it on!",
            'The 1st electric lock opened!',
          ]);
        } else {
          openDialog(["Nope! There's only trash here."]);
        }
      } else {
        if (canIdx === pz.second) {
          game.flags.vermilionLocksOpen = true;
          GameAudio.sfx('levelup');
          openDialog([
            "Hey! There's another switch under the trash! Turn it on!",
            'The 2nd electric lock opened! The motorized door opened!',
          ]);
        } else {
          initVermilionPuzzle();
          GameAudio.sfx('bump');
          openDialog([
            "Nope! There's only trash here.",
            'Hey! The electric locks were reset!',
          ]);
        }
      }
      return;
    }

    if (
      map.grid[ty] &&
      map.grid[ty][tx] === ';' &&
      String(game.mapId).startsWith('silph_co_')
    ) {
      transitionToMap('silph_elevator', 3, 4, 'up');
      return;
    }
    if (
      map.grid[ty] &&
      map.grid[ty][tx] === ';' &&
      String(game.mapId).startsWith('celadon_dept_')
    ) {
      transitionToMap('celadon_dept_elevator', 2, 4, 'up');
      return;
    }
    if (
      getTileAt(map, tx, ty) === '}' ||
      (map.grid[ty] && map.grid[ty][tx] === '}')
    ) {
      if (!(game.bag.cardkey > 0)) {
        openDialog(['Darn! It needs a CARD KEY!']);
        return;
      }
      game.flags.cardDoorsOpen = game.flags.cardDoorsOpen || {};
      const stack = [[tx, ty]];
      const seen = new Set();
      while (stack.length) {
        const [cx, cy] = stack.pop();
        const key = cx + ',' + cy;
        if (seen.has(key)) continue;
        seen.add(key);
        if (!map.grid[cy] || map.grid[cy][cx] !== '}') continue;
        game.flags.cardDoorsOpen[game.mapId + ':' + cx + ',' + cy] = true;
        stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
      }
      GameAudio.sfx('confirm');
      openDialog(['{PLAYER} used the CARD KEY!', 'The door opened!']);
      return;
    }

    if (map.giftBalls) {
      const gb = map.giftBalls.find((g) => g.x === tx && g.y === ty);
      if (gb) {
        if (!game.flags.dojoMasterBeaten) {
          openDialog([
            'FIGHTING DOJO',
            'The POKé BALL is sealed until you defeat the KARATE MASTER!',
          ]);
          return;
        }
        if (game.flags.dojoGift) {
          openDialog(['Better not get greedy!']);
          return;
        }
        const mon = GameData.createPokemon(gb.species, 30);
        openDialog(['You want the ' + mon.name + '?'], () => {
          game.choice = {
            options: ['YES', 'NO'],
            idx: 0,
            onPick: (i) => {
              if (i !== 0) return;
              game.flags.dojoGift = gb.species;
              if (game.party.length < 6) game.party.push(mon);
              else game.pcBox.push(mon);
              game.markCaught(gb.species);
              playMapJingle('jingle_obtained');
              openDialog(['{PLAYER} got ' + mon.name + '!']);
            },
          };
        });
        return;
      }
    }

    const sign = (map.signs || []).find((s) => s.x === tx && s.y === ty);
    if (sign) {
      if (sign.onInteract === 'eevee_ball') {
        if (game.flags.gotEevee) {
          openDialog(["The table where EEVEE's POKé BALL was."]);
        } else {
          game.flags.gotEevee = true;
          const ev = GameData.createPokemon('eevee', 25);
          if (game.party.length < 6) game.party.push(ev);
          else game.pcBox.push(ev);
          game.markCaught('eevee');
          playMapJingle('jingle_obtained');
          openDialog(['{PLAYER} obtained EEVEE (Lv25)!']);
        }
        return;
      }
      if (sign.onInteract === 'bills_pc') {
        if (game.flags.billAsked && !game.flags.billFixed) {
          game.flags.billFixed = true;
          GameAudio.sfx('heal');
          openDialog([
            "{PLAYER} initiated TELEPORTER's Cell Separation System!",
            '...BEEP! ...WHIRR! ...PING!',
            'BILL emerged from the TELEPORTER back in human form!',
          ]);
        } else {
          openDialog([
            "BILL's PC: Rare POKéMON files — EEVEE, FLAREON, JOLTEON, VAPOREON!",
          ]);
        }
        return;
      }
      openDialog(sign.text);
      return;
    }
  }

  // ---- INPUT HANDLING (Keyboard + Gamepad) ----
  const fightEnd = 14.42; // 3.4s logo + 11.02s battle theme

  function startCharizardIntro(skip) {
    game.bootT = fightEnd;
    if (skip) game.bootSkipped = true;
    // The Gengar vs Nidorino theme ends with the battle scene; Charizard has
    // its own sound effects and no battle music.
    GameAudio.stopMusic();
  }

  function startIntroMusic() {
    if (game.bootMusicStarted) return;
    game.bootMusicStarted = true;
    // Battle scene music: plays once, timed to end right as Charizard arrives.
    GameAudio.playMusic('intro', { once: true });
  }

  function finishBootIntro() {
    CharizardIntro.hide();
    game.mode = 'title';
    GameAudio.playMusic('red_title');
  }

  canvas.addEventListener('click', () => {
    if (game.mode === 'boot_intro') GameAudio.unlock();
  });

  const held = {};
  window.addEventListener('keydown', (e) => {
    if (secretMenu.open || Art.browserOpen) return;
    if (
      (e.code === 'Enter' || e.code === 'Space') &&
      e.target instanceof Element &&
      e.target.closest(
        '.nontendo-logo, #gb-extra-controls, #extra-ff, #extra-ff-desktop',
      )
    )
      return;
    GameAudio.unlock();
    if (
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(
        e.code,
      )
    )
      e.preventDefault();
    held[e.code] = true;
    onKeyPress(e.code, e.key);
  });
  window.addEventListener('keyup', (e) => {
    held[e.code] = false;
  });

  function onKeyPress(code, rawKey) {
    // Handle on-screen Alphabet Naming Screen first!
    if (game.naming) {
      const nm = game.naming;
      const cols = 10; // 3 rows of 10 chars (30) + 3 action buttons: CASE (30), DEL (31), END (32)
      const total = 33;
      if (code === 'ArrowRight') {
        nm.cursor = (nm.cursor + 1) % total;
        GameAudio.sfx('blip');
        return;
      }
      if (code === 'ArrowLeft') {
        nm.cursor = (nm.cursor + total - 1) % total;
        GameAudio.sfx('blip');
        return;
      }
      if (code === 'ArrowDown') {
        nm.cursor =
          nm.cursor >= 20
            ? nm.cursor < 30
              ? 30 + Math.min(2, Math.floor((nm.cursor - 20) / 3))
              : (nm.cursor - 30) * 3
            : nm.cursor + cols;
        GameAudio.sfx('blip');
        return;
      }
      if (code === 'ArrowUp') {
        nm.cursor =
          nm.cursor < 10
            ? 30 + Math.min(2, Math.floor(nm.cursor / 3))
            : nm.cursor >= 30
              ? 20 + (nm.cursor - 30) * 3
              : nm.cursor - cols;
        GameAudio.sfx('blip');
        return;
      }
      if (code === 'Backspace') {
        nm.buf = nm.buf.slice(0, -1);
        GameAudio.sfx('cancel');
        return;
      }
      if (code === 'Enter') {
        GameAudio.sfx('confirm');
        const finalName = nm.buf.trim() || nm.fallback;
        const cb = nm.onDone;
        game.naming = null;
        cb(finalName);
        return;
      }
      if (code === 'Space' || (code === 'KeyZ' && !rawKey)) {
        // Select current grid cell
        if (nm.cursor < 30) {
          const ch = (nm.lower ? NAME_LOWER : NAME_UPPER)[nm.cursor];
          if (nm.buf.length < 7) {
            nm.buf += ch;
            GameAudio.sfx('blip');
          }
        } else if (nm.cursor === 30) {
          nm.lower = !nm.lower;
          GameAudio.sfx('blip');
        } else if (nm.cursor === 31) {
          nm.buf = nm.buf.slice(0, -1);
          GameAudio.sfx('cancel');
        } else if (nm.cursor === 32) {
          GameAudio.sfx('confirm');
          const finalName = nm.buf.trim() || nm.fallback;
          const cb = nm.onDone;
          game.naming = null;
          cb(finalName);
        }
        return;
      }
      // Direct physical keyboard letter typing!
      if (rawKey && rawKey.length === 1 && /[A-Za-z0-9\-!? ]/.test(rawKey)) {
        if (nm.buf.length < 7) {
          nm.buf += rawKey;
          GameAudio.sfx('blip');
        }
        return;
      }
      return;
    }
    if (code === 'KeyM') {
      GameAudio.setMuted(!GameAudio.isMuted());
      return;
    }
    if (game.fade || game.shutter) return;

    const isA = code === 'KeyZ' || code === 'Space' || code === 'Enter';
    const isB = code === 'KeyX' || code === 'Escape' || code === 'Backspace';

    if (game.mode === 'boot_intro') {
      if (isA || isB) {
        if (game.bootT < fightEnd) startCharizardIntro(true);
        else {
          game.bootSkipped = true;
          GameAudio.stopMusic();
          finishBootIntro();
        }
      }
      return;
    }

    if (game.mode === 'title') {
      if (code === 'KeyP') {
        game.titleShowcaseOffset = (game.titleShowcaseOffset || 0) + 1;
        game.titlePressCount = (game.titlePressCount || 0) + 1;
        GameAudio.sfx(game.titlePressCount >= 12 ? 'levelup' : 'blip');
        if (game.titlePressCount >= 12) {
          game.titleLegendBurst = 2.0;
          game.titlePressCount = 0;
        }
        return;
      }
      const seq = game.titleSeq || (game.titleSeq = []);
      seq.push(code);
      if (seq.length > 10) seq.shift();
      const targetSeq = [
        'ArrowUp',
        'ArrowUp',
        'ArrowDown',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'ArrowLeft',
        'ArrowRight',
        'KeyX',
        'KeyZ',
      ];
      if (seq.length === 10 && targetSeq.every((k, i) => seq[i] === k)) {
        game.titleSparkle = true;
        game.titleSeq = [];
        GameAudio.sfx('levelup');
        return;
      }
      if (isA) {
        GameAudio.sfx('confirm');
        if (typeof refreshSaveMeta === 'function') refreshSaveMeta();
        game.mainMenuIdx = 0;
        game.mode = 'main_menu';
      }
      return;
    }

    if (game.mode === 'main_menu') {
      const items = game.hasSave
        ? ['CONTINUE', 'NEW GAME', 'OPTION']
        : ['NEW GAME', 'OPTION'];
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.mainMenuIdx = (game.mainMenuIdx + items.length - 1) % items.length;
        GameAudio.sfx('blip');
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        game.mainMenuIdx = (game.mainMenuIdx + 1) % items.length;
        GameAudio.sfx('blip');
      } else if (isB) {
        GameAudio.sfx('cancel');
        game.mode = 'title';
      } else if (isA) {
        const pick = items[game.mainMenuIdx];
        GameAudio.sfx('confirm');
        if (pick === 'CONTINUE') loadGame();
        else if (pick === 'NEW GAME') startNewGame();
        else if (pick === 'OPTION') {
          game.optIdx = 0;
          game.optReturnMode = 'main_menu';
          game.mode = 'options';
        }
      }
      return;
    }

    if (game.mode === 'options') {
      // 0:TEXT SPEED, 1:BATTLE SCENE, 2:SOUND, 3:GB FRAME, 4:DAY TINT, 5:ART, 6:SPRITES, 7:JUKEBOX, 8:BACK
      const rows = Art.dev ? 9 : 7; // ART and SPRITES are only there in dev mode
      const row = Art.dev || game.optIdx < 5 ? game.optIdx : game.optIdx + 2;
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.optIdx = (game.optIdx + rows - 1) % rows;
        GameAudio.sfx('blip');
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        game.optIdx = (game.optIdx + 1) % rows;
        GameAudio.sfx('blip');
      } else if (isB) {
        GameAudio.sfx('cancel');
        game.mode = game.optReturnMode || 'main_menu';
      } else if (
        code === 'ArrowLeft' ||
        code === 'KeyA' ||
        code === 'ArrowRight' ||
        code === 'KeyD' ||
        isA
      ) {
        const dir = code === 'ArrowLeft' || code === 'KeyA' ? -1 : 1;
        if (row === 0) {
          const sp = ['SLOW', 'NORMAL', 'FAST'];
          options.textSpeed =
            sp[(sp.indexOf(options.textSpeed) + dir + sp.length) % sp.length];
          GameAudio.sfx('blip');
          saveOptions();
        } else if (row === 1) {
          options.battleAnim = !options.battleAnim;
          GameAudio.sfx('blip');
          saveOptions();
        } else if (row === 2) {
          options.muted = !options.muted;
          GameAudio.setMuted(options.muted);
          if (!options.muted) GameAudio.sfx('blip');
          saveOptions();
        } else if (row === 3) {
          const fm = ['auto', 'on', 'off'];
          options.frameMode =
            fm[(fm.indexOf(options.frameMode) + dir + fm.length) % fm.length];
          if (window.MobileFrame) window.MobileFrame.setMode(options.frameMode);
          GameAudio.sfx('blip');
          saveOptions();
        } else if (row === 4) {
          const dt = ['off', 'subtle', 'full'];
          options.dayTint =
            dt[
              (dt.indexOf(options.dayTint || 'subtle') + dir + dt.length) %
                dt.length
            ];
          GameAudio.sfx('blip');
          saveOptions();
        } else if (row === 5) {
          const shows = Art.shows.map(([id]) => id);
          Art.choose(
            shows[
              (shows.indexOf(Art.show) + dir + shows.length) % shows.length
            ],
          );
          GameAudio.sfx('blip');
        } else if (row === 6 && isA) {
          GameAudio.sfx('confirm');
          window.GameInput.clear();
          Art.openBrowser();
        } else if (row === 7 && isA) {
          GameAudio.sfx('confirm');
          game.jukeIdx = 0;
          game.mode = 'jukebox';
        } else if (row === 8 && isA) {
          GameAudio.sfx('confirm');
          game.mode = game.optReturnMode || 'main_menu';
        }
      }
      return;
    }

    if (game.mode === 'jukebox') {
      const n = JUKEBOX_TRACKS.length;
      if (
        code === 'KeyU' &&
        JUKEBOX_TRACKS[game.jukeIdx] &&
        JUKEBOX_TRACKS[game.jukeIdx][0] === 'surf'
      ) {
        game.jukePlaying = 'surf';
        GameAudio.playMusic('surf');
        game.jukeSurfEgg = true;
        return;
      }
      if (
        code === 'KeyN' &&
        JUKEBOX_TRACKS[game.jukeIdx] &&
        JUKEBOX_TRACKS[game.jukeIdx][1] === 'LAVENDER TOWN'
      ) {
        game.jukePlaying = 'mew_lullaby';
        GameAudio.playMusic('mew_lullaby');
        return;
      }
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.jukeIdx = (game.jukeIdx + n - 1) % n;
        GameAudio.sfx('blip');
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        game.jukeIdx = (game.jukeIdx + 1) % n;
        GameAudio.sfx('blip');
      } else if (isA) {
        const tr = JUKEBOX_TRACKS[game.jukeIdx];
        game.jukePlaying = tr[0];
        GameAudio.playMusic(tr[0]);
      } else if (code === 'KeyS') {
        GameAudio.stopMusic();
        game.jukePlaying = null;
      } else if (isB) {
        GameAudio.sfx('cancel');
        game.jukePlaying = null;
        GameAudio.stopMusic();
        GameAudio.playMusic('red_title');
        game.mode = 'options';
      }
      return;
    }

    if (game.mode === 'victory') {
      if (isA || isB) {
        GameAudio.sfx('confirm');
        game.mode = 'overworld';
      }
      return;
    }

    if (game.mode === 'hall_of_fame') {
      if (isA || isB) {
        GameAudio.sfx('confirm');
        game.creditsScroll = 0;
        game.mode = 'credits';
        GameAudio.playMusic('ending');
      }
      return;
    }

    if (game.mode === 'credits') {
      if (isA || isB) {
        GameAudio.sfx('confirm');
        enterMap('pallet_town', 5, 6, 'down', false);
        game.mode = 'overworld';
        saveCheckpoint();
        openDialog([
          'Welcome home, CHAMPION {PLAYER}!',
          'POST-GAME UNLOCKED: CERULEAN CAVE (MEWTWO) and POWER PLANT (ZAPDOS) await!',
        ]);
      }
      return;
    }

    if (game.mode === 'printer') {
      const opts = ['POKéDEX DATA', 'PARTY DATA', 'BOX DATA', 'EXIT'];
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.printerIdx = (game.printerIdx + opts.length - 1) % opts.length;
        GameAudio.sfx('blip');
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        game.printerIdx = (game.printerIdx + 1) % opts.length;
        GameAudio.sfx('blip');
      } else if (isB || (isA && game.printerIdx === opts.length - 1)) {
        GameAudio.sfx('cancel');
        game.mode = 'overworld';
        const pm = GameMaps.MAPS[game.mapId];
        GameAudio.playMusic(resolveOverworldMusic(game.mapId, pm));
      } else if (isA) {
        GameAudio.sfx('confirm');
        game.printerMsg =
          ['PRINTING POKéDEX DATA...', 'PRINTING PARTY DATA...', 'PRINTING BOX DATA...'][
            game.printerIdx
          ] + ' DONE!';
        game.printerFlash = 1.5;
      }
      return;
    }

    if (game.mode === 'beach') {
      if (isB || code === 'Escape') {
        GameAudio.sfx('cancel');
        game.mode = 'overworld';
        const pm = GameMaps.MAPS[game.mapId];
        GameAudio.playMusic(resolveOverworldMusic(game.mapId, pm));
        return;
      }
      if (isA && game.beach) {
        if (!game.beach.alive) {
          if (game.beach.overT > 0.6) startPikachuBeach();
        } else if (game.beach.h <= 0.01 && game.beach.vy === 0) {
          game.beach.vy = 320;
          GameAudio.sfx('jump');
        }
      }
      return;
    }

    if (game.mode === 'battle') {
      Battle.handleKey(code);
      return;
    }

    if (game.choice) {
      const opts = game.choice.options;
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.choice.idx = (game.choice.idx + opts.length - 1) % opts.length;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.choice.idx = (game.choice.idx + 1) % opts.length;
        GameAudio.sfx('blip');
      }
      if (isA) {
        GameAudio.sfx('confirm');
        const c = game.choice;
        game.choice = null;
        c.onPick(c.idx);
      } else if (isB && opts.includes('NO')) {
        GameAudio.sfx('cancel');
        const c = game.choice;
        game.choice = null;
        c.onPick(opts.indexOf('NO'));
      }
      return;
    }

    if (game.curDialog) {
      if (isA || isB) {
        if (game.dialogChars < game.curDialog.length) {
          game.dialogChars = game.curDialog.length;
        } else {
          GameAudio.sfx('blip');
          advanceDialog();
        }
      }
      return;
    }

    if (game.mode === 'pc') {
      if (isB) {
        GameAudio.sfx('cancel');
        game.mode = 'overworld';
        return;
      }
      if (code === 'ArrowLeft' || code === 'KeyA') {
        game.pcCol = 0;
        GameAudio.sfx('blip');
        return;
      }
      if (code === 'ArrowRight' || code === 'KeyD') {
        game.pcCol = 1;
        GameAudio.sfx('blip');
        return;
      }
      if (code === 'KeyB') {
        GameAudio.sfx('heal');
        game.pcMsg = "BILL: Don't fuse yourself with a Clefairy again!";
        return;
      }
      if (game.pcCol === 0) {
        const len = Math.max(1, game.party.length);
        if (code === 'ArrowUp' || code === 'KeyW') {
          game.pcPartyIdx = (game.pcPartyIdx + len - 1) % len;
          GameAudio.sfx('blip');
        }
        if (code === 'ArrowDown' || code === 'KeyS') {
          game.pcPartyIdx = (game.pcPartyIdx + 1) % len;
          GameAudio.sfx('blip');
        }
        if (isA) {
          if (game.party.length <= 1) {
            GameAudio.sfx('bump');
            game.pcMsg = 'You need at least 1 POKéMON in your party!';
          } else {
            const mon = game.party.splice(game.pcPartyIdx, 1)[0];
            game.pcBox.push(mon);
            game.pcPartyIdx = Math.min(game.pcPartyIdx, game.party.length - 1);
            game.pcBoxIdx = game.pcBox.length - 1;
            GameAudio.sfx('confirm');
            game.pcMsg = 'Deposited ' + mon.name + " into BILL's PC!";
          }
        }
      } else {
        const len = Math.max(1, game.pcBox.length);
        if (code === 'ArrowUp' || code === 'KeyW') {
          game.pcBoxIdx = (game.pcBoxIdx + len - 1) % len;
          GameAudio.sfx('blip');
        }
        if (code === 'ArrowDown' || code === 'KeyS') {
          game.pcBoxIdx = (game.pcBoxIdx + 1) % len;
          GameAudio.sfx('blip');
        }
        if (isA) {
          if (game.pcBox.length === 0) {
            GameAudio.sfx('bump');
            game.pcMsg = "BILL's PC BOX is empty!";
          } else if (game.party.length >= 6) {
            GameAudio.sfx('bump');
            game.pcMsg = 'Your party is full (6/6)! Deposit one first.';
          } else {
            const mon = game.pcBox.splice(game.pcBoxIdx, 1)[0];
            game.party.push(mon);
            game.pcBoxIdx = Math.max(
              0,
              Math.min(game.pcBoxIdx, game.pcBox.length - 1),
            );
            GameAudio.sfx('confirm');
            game.pcMsg = 'Withdrew ' + mon.name + ' into your party!';
          }
        }
      }
      return;
    }

    if (game.mode === 'shop') {
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.shopIdx =
          (game.shopIdx + (game.shopStock || DEFAULT_SHOP_STOCK).length - 1) %
          (game.shopStock || DEFAULT_SHOP_STOCK).length;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.shopIdx =
          (game.shopIdx + 1) % (game.shopStock || DEFAULT_SHOP_STOCK).length;
        GameAudio.sfx('blip');
      }
      if (isB) {
        GameAudio.sfx('cancel');
        game.mode = 'overworld';
        return;
      }
      if (isA) {
        const id = (game.shopStock || DEFAULT_SHOP_STOCK)[game.shopIdx];
        const it = GameData.ITEMS[id];
        if (game.money >= it.price) {
          game.money -= it.price;
          game.addItem(id, 1);
          GameAudio.sfx('confirm');
          openDialog(['Bought ' + it.name + '! Thank you!']);
        } else {
          GameAudio.sfx('bump');
          openDialog(["You don't have enough money!"]);
        }
      }
      return;
    }

    if (game.mode === 'forget_move' && game.forget) {
      const f = game.forget;
      const n = f.mon.moves.length;
      if (code === 'ArrowUp' || code === 'KeyW') {
        f.idx = (f.idx + n - 1) % n;
        f.msg = '';
        GameAudio.sfx('blip');
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        f.idx = (f.idx + 1) % n;
        f.msg = '';
        GameAudio.sfx('blip');
      } else if (isA) finishForget(f.idx);
      else if (isB) {
        GameAudio.sfx('cancel');
        finishForget(-1);
      }
      return;
    }

    if (game.mode === 'town_map') {
      const len = KANTO_MAP_NODES.length;
      if (
        code === 'ArrowRight' ||
        code === 'ArrowDown' ||
        code === 'KeyD' ||
        code === 'KeyS'
      ) {
        game.townMapIdx = (game.townMapIdx + 1) % len;
        game.townMapMsg = '';
        GameAudio.sfx('blip');
      } else if (
        code === 'ArrowLeft' ||
        code === 'ArrowUp' ||
        code === 'KeyA' ||
        code === 'KeyW'
      ) {
        game.townMapIdx = (game.townMapIdx + len - 1) % len;
        game.townMapMsg = '';
        GameAudio.sfx('blip');
      } else if (
        code === 'KeyP' &&
        KANTO_MAP_NODES[game.townMapIdx].id === 'pallet_town'
      ) {
        game.townMapMsg = 'OAK: The journey begins in PALLET!';
        GameAudio.sfx('star');
      } else if (
        code === 'KeyK' &&
        KANTO_MAP_NODES[game.townMapIdx].id === 'cinnabar_island'
      ) {
        game.townMapMsg = "A warm breeze drifts up from CINNABAR's volcano...";
        GameAudio.sfx('star');
      } else if (
        code === 'KeyT' &&
        KANTO_MAP_NODES[game.townMapIdx].id === 'vermilion_city'
      ) {
        // Secret #14: Mew's Truck harbor sonar ping! (T, since M is the global mute key)
        game.townMapPing = 3.5;
        game.townMapMsg = 'SIGNAL DETECTED NEAR S.S. ANNE...';
        GameAudio.sfx('star');
      } else if (isB) {
        GameAudio.sfx('cancel');
        game.mode = 'overworld';
      } else if (isA) {
        const node = KANTO_MAP_NODES[game.townMapIdx];
        const visited =
          !!(game.flags.visitedMaps && game.flags.visitedMaps[node.id]) ||
          node.id === 'pallet_town' ||
          node.id === game.mapId;
        if (game.townMapFly) {
          if (visited) {
            executeFlyTo(node);
          } else {
            GameAudio.sfx('bump');
            game.townMapMsg = 'Visit ' + node.name + ' first to FLY!';
          }
        } else {
          GameAudio.sfx('blip');
          game.townMapMsg = 'Find HM02 FLY to soar across Kanto!';
        }
      }
      return;
    }

    if (game.mode === 'menu') {
      handleMenuKey(code, isA, isB);
      return;
    }

    if (game.mode === 'overworld') {
      if (code === 'Enter' || code === 'KeyP') {
        GameAudio.sfx('confirm');
        game.mode = 'menu';
        game.menuSub = 'main';
        game.menuIdx = 0;
        return;
      }
      if (
        (code === 'KeyB' || code === 'ShiftLeft' || code === 'ShiftRight') &&
        game.flags.gotBike &&
        !game.moving
      ) {
        const m = currentMap();
        if (!m.indoor) {
          game.flags.ridingBike = !game.flags.ridingBike;
          GameAudio.sfx('blip');
          GameAudio.playMusic(resolveOverworldMusic(game.mapId, m));
        }
        return;
      }
      if (
        code === 'KeyG' &&
        game.mapId === 'lavender_town' &&
        !game.lavenderGhost
      ) {
        game.lavenderGhost = { t: 0, dur: 2.8 };
        GameAudio.sfx('ghost');
        game.banner = {
          text: 'A faint chill passes through the air...',
          t: 2.6,
        };
        return;
      }
      if (code === 'KeyZ' || code === 'Space') {
        if (!game.moving) interactFacing();
      }
    }
  }

  const MAIN_MENU = [
    'POKéDEX',
    'POKéMON',
    'ITEM',
    'TOWN MAP',
    'CARD',
    'SAVE',
    'AUDIO',
    'PRINTER',
    'CLOSE',
  ];
  function handleMenuKey(code, isA, isB) {
    if (game.menuSub === 'main') {
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.menuIdx = (game.menuIdx + MAIN_MENU.length - 1) % MAIN_MENU.length;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.menuIdx = (game.menuIdx + 1) % MAIN_MENU.length;
        GameAudio.sfx('blip');
      }
      if (isB) {
        GameAudio.sfx('cancel');
        game.mode = 'overworld';
        return;
      }
      if (isA) {
        const sel = MAIN_MENU[game.menuIdx];
        GameAudio.sfx('confirm');
        if (sel === 'CLOSE') game.mode = 'overworld';
        else if (sel === 'AUDIO') GameAudio.setMuted(!GameAudio.isMuted());
        else if (sel === 'SAVE') {
          const ok = saveGame();
          game.mode = 'overworld';
          openDialog([
            ok ? game.playerName + ' saved the game!' : 'Could not save game.',
          ]);
        } else if (sel === 'POKéDEX') {
          game.menuSub = 'dex';
          game.subIdx = 0;
        } else if (sel === 'POKéMON') {
          game.menuSub = 'party';
          game.subIdx = 0;
        } else if (sel === 'ITEM') {
          game.menuSub = 'bag';
          game.subIdx = 0;
        } else if (sel === 'TOWN MAP') {
          openTownMap(canPlayerFly());
        } else if (sel === 'CARD') {
          game.menuSub = 'trainer_card';
        } else if (sel === 'PRINTER') {
          game.mode = 'printer';
          game.printerIdx = 0;
          game.printerMsg = '';
          game.printerFlash = 0;
          GameAudio.playMusic('printer_menu');
        }
      }
      return;
    }

    if (isB) {
      GameAudio.sfx('cancel');
      game.menuSub =
        game.menuSub === 'summary'
          ? 'party'
          : game.menuSub === 'dex_detail'
            ? 'dex'
            : game.menuSub === 'tm_party'
              ? 'bag'
              : 'main';
      return;
    }

    if (game.menuSub === 'dex') {
      const list = Object.keys(GameData.SPECIES);
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.subIdx = (game.subIdx + list.length - 1) % list.length;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.subIdx = (game.subIdx + 1) % list.length;
        GameAudio.sfx('blip');
      }
      if (isA && game.dexSeen[list[game.subIdx]]) {
        game.menuSub = 'dex_detail';
        game.dexCheer = 0;
        GameAudio.sfx('confirm');
      }
    } else if (game.menuSub === 'dex_detail') {
      const list = Object.keys(GameData.SPECIES);
      if (code === 'ArrowRight' || code === 'ArrowDown') {
        game.subIdx = (game.subIdx + 1) % list.length;
        GameAudio.sfx('blip');
      } else if (code === 'ArrowLeft' || code === 'ArrowUp') {
        game.subIdx = (game.subIdx + list.length - 1) % list.length;
        GameAudio.sfx('blip');
      } else if (code === 'KeyC') {
        // Secret #17: Pokédex Cry & Cheer Hop!
        game.dexCheer = 0.65;
        GameAudio.sfx('star');
      }
    } else if (game.menuSub === 'trainer_card') {
      if (code === 'KeyP') {
        // Secret #16: Polish all earned badges with sparkling rainbow glint!
        game.badgePolish = 2.0;
        GameAudio.sfx('levelup');
      }
    } else if (game.menuSub === 'party') {
      if (game.party.length === 0) return;
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.subIdx = (game.subIdx + game.party.length - 1) % game.party.length;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.subIdx = (game.subIdx + 1) % game.party.length;
        GameAudio.sfx('blip');
      }
      if (isA) {
        game.menuSub = 'summary';
        game.summaryMoveIdx = 0;
        game.summaryCheer = 0;
        GameAudio.sfx('confirm');
      }
      if (
        (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'KeyL') &&
        game.subIdx > 0
      ) {
        const tmp = game.party[0];
        game.party[0] = game.party[game.subIdx];
        game.party[game.subIdx] = tmp;
        game.subIdx = 0;
        GameAudio.sfx('confirm');
      }
    } else if (game.menuSub === 'summary') {
      if (game.party.length === 0) {
        game.menuSub = 'party';
        return;
      }
      const mon = game.party[game.subIdx] || game.party[0];
      const mCount = Math.max(1, (mon.moves || []).length);
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.summaryMoveIdx =
          ((game.summaryMoveIdx || 0) + mCount - 1) % mCount;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.summaryMoveIdx = ((game.summaryMoveIdx || 0) + 1) % mCount;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowLeft' || code === 'KeyA') {
        game.subIdx = (game.subIdx + game.party.length - 1) % game.party.length;
        game.summaryMoveIdx = 0;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowRight' || code === 'KeyD') {
        game.subIdx = (game.subIdx + 1) % game.party.length;
        game.summaryMoveIdx = 0;
        GameAudio.sfx('blip');
      }
      if (code === 'KeyC') {
        game.summaryCheer = 1.0;
        GameAudio.sfx('heal');
      }
      if (isA && game.subIdx > 0) {
        const tmp = game.party[0];
        game.party[0] = game.party[game.subIdx];
        game.party[game.subIdx] = tmp;
        game.subIdx = 0;
        GameAudio.sfx('confirm');
      }
    } else if (game.menuSub === 'tm_party') {
      const n = game.party.length;
      if (n === 0) {
        game.menuSub = 'bag';
        return;
      }
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.tmPartyIdx = (game.tmPartyIdx + n - 1) % n;
        game.tmMsg = '';
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.tmPartyIdx = (game.tmPartyIdx + 1) % n;
        game.tmMsg = '';
        GameAudio.sfx('blip');
      }
      if (isA) {
        const it = GameData.ITEMS[game.tmItem];
        const mon = game.party[game.tmPartyIdx];
        const mv = GameData.MOVES[it.move];
        if (!canLearnTM(mon, it.move)) {
          GameAudio.sfx('bump');
          game.tmMsg = mon.name + " can't learn " + mv.name + '!';
        } else if (mon.moves.some((m) => m.id === it.move)) {
          GameAudio.sfx('bump');
          game.tmMsg = mon.name + ' already knows ' + mv.name + '!';
        } else if (mon.moves.length < 4) {
          mon.moves.push({ id: it.move, pp: mv.pp, maxPp: mv.pp });
          if (it.kind === 'tm') game.consumeItem(game.tmItem);
          GameAudio.sfx('levelup');
          game.menuSub = 'bag';
          game.mode = 'overworld';
          openDialog([mon.name + ' learned ' + mv.name + '!']);
        } else {
          game.mode = 'overworld';
          startForgetFlow(mon, it.move, {
            consumeItem: it.kind === 'tm' ? game.tmItem : null,
            returnTo: 'tm',
          });
        }
      }
    } else if (game.menuSub === 'bag') {
      const items = game.getBagList();
      if (items.length === 0) return;
      if (code === 'ArrowUp' || code === 'KeyW') {
        game.subIdx = (game.subIdx + items.length - 1) % items.length;
        GameAudio.sfx('blip');
      }
      if (code === 'ArrowDown' || code === 'KeyS') {
        game.subIdx = (game.subIdx + 1) % items.length;
        GameAudio.sfx('blip');
      }
      if (isA) {
        const entry = items[game.subIdx];
        const it = GameData.ITEMS[entry.id];
        const lead = game.party[0];
        if (!lead) return;
        if (it.kind === 'heal' && lead.hp > 0 && lead.hp < lead.maxHp) {
          game.consumeItem(entry.id);
          lead.hp = Math.min(lead.maxHp, lead.hp + it.amount);
          GameAudio.sfx('heal');
          game.mode = 'overworld';
          openDialog(['Used ' + it.name + ' on ' + lead.name + '!']);
        } else if (it.kind === 'cure' && lead.status === it.status) {
          game.consumeItem(entry.id);
          lead.status = null;
          GameAudio.sfx('heal');
          game.mode = 'overworld';
          openDialog([lead.name + ' was cured!']);
        } else if (it.kind === 'rod') {
          const m = currentMap();
          const dx = game.pDir === 'left' ? -1 : game.pDir === 'right' ? 1 : 0;
          const dy = game.pDir === 'up' ? -1 : game.pDir === 'down' ? 1 : 0;
          if (getTileAt(m, game.px + dx, game.py + dy) !== '~') {
            GameAudio.sfx('bump');
            game.mode = 'overworld';
            openDialog(['Face a body of water to use the OLD ROD!']);
          } else {
            game.mode = 'overworld';
            GameAudio.sfx('confirm');
            openDialog(['{PLAYER} cast the OLD ROD... Oh! A bite!'], () => {
              startBattleWithShutter({
                kind: 'wild',
                biome: 'grass',
                enemyParty: [GameData.createPokemon('magikarp', 5)],
              });
            });
          }
        } else if (it.kind === 'hm') {
          if (
            it.move === 'flash' &&
            currentMap().dark &&
            !game.flags.rockTunnelLit
          ) {
            game.flags.rockTunnelLit = true;
            GameAudio.sfx('heal');
            game.mode = 'overworld';
            openDialog(['A blinding FLASH lights up the pitch-black cave!']);
            return;
          }
          game.tmItem = entry.id;
          game.tmPartyIdx = 0;
          game.tmMsg = '';
          game.menuSub = 'tm_party';
          GameAudio.sfx('confirm');
          return;
          const mv = GameData.MOVES[it.move];
          if (lead.moves.some((m) => m.id === it.move)) {
            GameAudio.sfx('bump');
            game.mode = 'overworld';
            openDialog([lead.name + ' already knows ' + mv.name + '!']);
          } else {
            if (lead.moves.length < 4)
              lead.moves.push({ id: it.move, pp: mv.pp, maxPp: mv.pp });
            else lead.moves[0] = { id: it.move, pp: mv.pp, maxPp: mv.pp };
            GameAudio.sfx('levelup');
            game.mode = 'overworld';
            openDialog([lead.name + ' learned ' + mv.name + '!']);
          }
        } else if (it.kind === 'bike') {
          const m = currentMap();
          if (m.indoor) {
            GameAudio.sfx('bump');
            game.mode = 'overworld';
            openDialog([
              "OAK's words echoed... There's a time and place for everything! But not now.",
            ]);
          } else {
            game.flags.ridingBike = !game.flags.ridingBike;
            GameAudio.sfx('confirm');
            game.mode = 'overworld';
            openDialog([
              game.flags.ridingBike
                ? '{PLAYER} got on the BICYCLE!'
                : '{PLAYER} got off the BICYCLE.',
            ]);
          }
        } else if (it.kind === 'candy') {
          game.consumeItem(entry.id);
          lead.level++;
          GameData.recalcStats(lead, false);
          GameAudio.sfx('levelup');
          game.mode = 'overworld';
          const candyLines = [lead.name + ' grew to Lv' + lead.level + '!'];
          const pendingCandy = [];
          for (const [lv, mId] of GameData.SPECIES[lead.id].learnset || []) {
            if (lv === lead.level && !lead.moves.some((m) => m.id === mId)) {
              if (lead.moves.length < 4) {
                const mv2 = GameData.MOVES[mId];
                lead.moves.push({ id: mId, pp: mv2.pp, maxPp: mv2.pp });
                candyLines.push(lead.name + ' learned ' + moveName(mId) + '!');
              } else pendingCandy.push(mId);
            }
          }
          const nextCandy = () => {
            if (!pendingCandy.length) return;
            const mId = pendingCandy.shift();
            startForgetFlow(lead, mId, { onDone: nextCandy });
          };
          openDialog(candyLines, nextCandy);
        } else if (it.kind === 'repel') {
          game.consumeItem(entry.id);
          game.flags.repelSteps = it.steps || 100;
          GameAudio.sfx('confirm');
          game.mode = 'overworld';
          openDialog([
            '{PLAYER} used REPEL! Weak wild POKéMON will stay away.',
          ]);
        } else if (it.kind === 'tm') {
          game.tmItem = entry.id;
          game.tmPartyIdx = 0;
          game.tmMsg = '';
          game.menuSub = 'tm_party';
          GameAudio.sfx('confirm');
          return;
          game.consumeItem(entry.id);
          const mv = GameData.MOVES[it.move];
          if (lead.moves.length < 4)
            lead.moves.push({ id: it.move, pp: mv.pp, maxPp: mv.pp });
          else lead.moves[0] = { id: it.move, pp: mv.pp, maxPp: mv.pp };
          GameAudio.sfx('levelup');
          game.mode = 'overworld';
          openDialog([lead.name + ' learned ' + mv.name + '!']);
        } else {
          GameAudio.sfx('bump');
        }
      }
    }
  }

  // ---- UPDATE LOOP ----
  let lastT = performance.now();
  let fastForward = false;
  document.addEventListener('visibilitychange', () => {
    lastT = performance.now();
    if (document.hidden) GameAudio.stopIntroSound();
  });
  function update(dt) {
    game.time += dt;
    if (game.mode === 'beach') {
      updateBeach(dt);
      return;
    }
    if (game.printerFlash > 0) game.printerFlash = Math.max(0, game.printerFlash - dt);
    if (game.titleLegendBurst > 0)
      game.titleLegendBurst = Math.max(0, game.titleLegendBurst - dt);
    if (game.mode === 'credits')
      game.creditsScroll = Math.min(260, game.creditsScroll + 27 * dt);
    if (game.anneDepartureDelay > 0) {
      game.anneDepartureDelay = Math.max(0, game.anneDepartureDelay - dt);
      if (game.anneDepartureDelay === 0)
        openDialog([
          'WHOOOOSH! The S.S. ANNE blew its horn and set sail for distant seas!',
        ]);
    }
    if (game.glitchFx > 0) game.glitchFx = Math.max(0, game.glitchFx - dt);
    if (game.musicFx > 0) game.musicFx = Math.max(0, game.musicFx - dt);
    if (game.haunterFx > 0) game.haunterFx = Math.max(0, game.haunterFx - dt);
    if (game.mewFx > 0) game.mewFx = Math.max(0, game.mewFx - dt);

    if (game.banner) {
      game.banner.t -= dt;
      if (game.banner.t <= 0) game.banner = null;
    }
    if (game.alertBubble) {
      game.alertBubble.t -= dt;
      if (game.alertBubble.t <= 0) game.alertBubble = null;
    }
    if (game.flyAnim) {
      const fp = game.flyAnim.t / game.flyAnim.dur;
      const bx = Math.round(-20 + fp * 360);
      const by = Math.round(140 - Math.sin(fp * Math.PI) * 95);
      // Swooping pixel bird silhouette + wind streaks!
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(bx - 22, by + 4, 18, 2);
      ctx.fillRect(bx - 16, by + 9, 14, 2);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx, by, 16, 8);
      ctx.fillRect(bx + 4, by - (Math.floor(fp * 14) % 2 ? 6 : 2), 8, 6);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(bx + 2, by + 2, 10, 4);
    }

    if (game.lavenderGhost) {
      const gp = game.lavenderGhost.t / game.lavenderGhost.dur;
      const gx = Math.round(280 - gp * 240);
      const gy = Math.round(68 + Math.sin(gp * Math.PI * 4) * 10);
      ctx.save();
      ctx.globalAlpha = Math.sin(gp * Math.PI) * 0.55;
      ctx.fillStyle = '#d8c2ff';
      ctx.fillRect(gx, gy, 18, 22);
      ctx.fillRect(gx + 3, gy - 4, 12, 4);
      ctx.fillStyle = '#2d1654';
      ctx.fillRect(gx + 4, gy + 6, 3, 3);
      ctx.fillRect(gx + 11, gy + 6, 3, 3);
      ctx.restore();
    }

    if (game.fade) {
      game.fade.t += dt;
      if (game.fade.t >= game.fade.dur) {
        if (game.fade.dir === 'out') {
          if (game.fade.onMid) game.fade.onMid();
          game.fade.dir = 'in';
          game.fade.t = 0;
        } else {
          game.fade = null;
        }
      }
      return;
    }
    if (game.shutter) {
      game.shutter.t += dt;
      if (game.shutter.t >= game.shutter.dur) {
        const cb = game.shutter.onDone;
        game.shutter = null;
        if (cb) cb();
      }
      return;
    }

    if (game.mode === 'boot_intro') {
      if (game.bootT >= fightEnd) {
        game.bootT += dt;
        if (game.bootT - fightEnd >= CharizardIntro.duration) finishBootIntro();
        return;
      }
      game.bootT += dt;
      if (game.bootT >= 3.4) startIntroMusic();
      if (game.bootT >= 0.45 && !game.bootStarSfx) {
        game.bootStarSfx = true;
        GameAudio.sfx('star');
      }
      if (game.bootT >= 3.55 && !game.bootGhostSfx) {
        game.bootGhostSfx = true;
        GameAudio.sfx('ghost');
      }
      if (game.bootT >= 4.55 && !game.bootChargeSfx) {
        game.bootChargeSfx = true;
        GameAudio.sfx('psychic');
      }
      if (game.bootT >= 5.15 && !game.bootHopSfx) {
        game.bootHopSfx = true;
        GameAudio.sfx('jump');
      }
      if (game.bootT >= 6.35 && !game.bootWaveSfx) {
        game.bootWaveSfx = true;
        GameAudio.sfx('ghost');
      }
      if (game.bootT >= 7.95 && !game.bootMaxChargeSfx) {
        game.bootMaxChargeSfx = true;
        GameAudio.sfx('electric');
      }
      if (game.bootT >= 8.35 && !game.bootRumbleSfx) {
        game.bootRumbleSfx = true;
        GameAudio.sfx('quake');
      }
      if (game.bootT >= 8.72 && !game.bootClashSfx) {
        game.bootClashSfx = true;
        GameAudio.sfx('clash');
        GameAudio.sfx('explosion');
      }
      if (game.bootT >= 9.4 && !game.bootAfterSfx) {
        game.bootAfterSfx = true;
        GameAudio.sfx('rock');
      }
      if (game.bootT >= 10.4 && !game.bootCharge2Sfx) {
        game.bootCharge2Sfx = true;
        GameAudio.sfx('beam');
      }
      if (game.bootT >= 12.0 && !game.bootClash2Sfx) {
        game.bootClash2Sfx = true;
        GameAudio.sfx('clash');
        GameAudio.sfx('explosion');
        GameAudio.sfx('quake');
      }
      if (game.bootT >= 12.75 && !game.bootAfter2Sfx) {
        game.bootAfter2Sfx = true;
        GameAudio.sfx('rock');
      }
      if (game.bootT >= fightEnd) startCharizardIntro();
      return;
    }

    if (game.curDialog) {
      const cps =
        options.textSpeed === 'FAST'
          ? 150
          : options.textSpeed === 'SLOW'
            ? 30
            : 65;
      game.dialogChars = Math.min(
        game.curDialog.length,
        game.dialogChars + dt * cps,
      );
    }

    if (game.mode === 'battle') {
      Battle.update(dt);
      return;
    }

    if (game.badgePolish > 0)
      game.badgePolish = Math.max(0, game.badgePolish - dt);
    if (game.dexCheer > 0) game.dexCheer = Math.max(0, game.dexCheer - dt);
    if (game.townMapPing > 0)
      game.townMapPing = Math.max(0, game.townMapPing - dt);
    if (game.flyAnim) {
      const flight = game.flyAnim;
      const before = flight.t;
      flight.t += dt;
      if (before < 0.34 && flight.t >= 0.34) {
        transitionToMap(flight.mapId, flight.x, flight.y, 'down');
        return;
      }
      if (flight.t >= flight.dur) game.flyAnim = null;
    }
    if (game.lavenderGhost) {
      game.lavenderGhost.t += dt;
      if (game.lavenderGhost.t >= game.lavenderGhost.dur)
        game.lavenderGhost = null;
    }
    if (
      game.mode === 'overworld' ||
      game.mode === 'menu' ||
      game.mode === 'forget_move'
    ) {
      if (!currentMap() || !currentMap().grid) game.mapId = 'pallet_town';
    }
    if (game.mode === 'overworld') {
      const map = currentMap();
      if (map && map.grid) VFX.updateOverworld(dt, map);
      if (game.mapId === 'lavender_town' && !game.moving && !game.curDialog) {
        game.lavIdle = (game.lavIdle || 0) + dt;
        if (game.lavIdle >= 15 && !game.lavenderGhost) {
          game.lavIdle = 0;
          game.lavenderGhost = { t: 0, dur: 2.8 };
          GameAudio.sfx('ghost');
          game.banner = {
            text: 'A faint chill passes through the air...',
            t: 2.6,
          };
        }
      } else {
        game.lavIdle = 0;
      }

      if (game.moving) {
        game.moveT += dt;
        if (game.moveT >= game.moveDur) {
          game.px = game.moveToX;
          game.py = game.moveToY;
          game.moveFromX = game.px;
          game.moveFromY = game.py;
          game.moving = false;
          if (game.jumping) {
            VFX.spawnJumpDust(game.px * 16, game.py * 16);
            game.jumping = false;
          }
          checkTileEvents();
        }
      } else if (!game.curDialog && !game.choice) {
        let dir = game.spinning;
        if (dir) {
          const sdx = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
          const sdy = dir === 'up' ? -1 : dir === 'down' ? 1 : 0;
          if (isBlocked(map, game.px + sdx, game.py + sdy)) {
            game.spinning = null;
            dir = null;
          }
        }
        if (!dir)
          if (held['ArrowUp'] || held['KeyW']) dir = 'up';
          else if (held['ArrowDown'] || held['KeyS']) dir = 'down';
          else if (held['ArrowLeft'] || held['KeyA']) dir = 'left';
          else if (held['ArrowRight'] || held['KeyD']) dir = 'right';

        if (dir) {
          game.pDir = dir;
          const dx = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
          const dy = dir === 'up' ? -1 : dir === 'down' ? 1 : 0;
          const nx = game.px + dx,
            ny = game.py + dy;
          const nextTile = getTileAt(map, nx, ny);

          if (
            dir === 'down' &&
            Tiles.isLedge(nextTile) &&
            !isBlocked(map, nx, ny + 1)
          ) {
            game.moving = true;
            game.jumping = true;
            game.moveFromX = game.px;
            game.moveFromY = game.py;
            game.moveToX = nx;
            game.moveToY = ny + 1;
            game.moveT = 0;
            game.moveDur = 0.28;
            GameAudio.sfx('jump');
          } else if (!isBlocked(map, nx, ny)) {
            game.moving = true;
            game.jumping = false;
            game.moveFromX = game.px;
            game.moveFromY = game.py;
            game.moveToX = nx;
            game.moveToY = ny;
            game.moveT = 0;
            game.moveDur = game.spinning
              ? 0.06
              : game.flags.ridingBike && !map.indoor
                ? 0.08
                : 0.15;
            game.stepCount++;
            game.stepPhase = (game.stepCount % 2) + 1;
          }
        } else {
          game.stepPhase = 0;
        }
      }
    }
  }

  // ---- EPIC INTRO CHARACTER ART ----
  const introPathCache = new Map();
  function introPath(d) {
    let p = introPathCache.get(d);
    if (!p) {
      p = new Path2D(d);
      introPathCache.set(d, p);
    }
    return p;
  }
  function introFill(d, fill, edge = null, lw = 2.4) {
    const p = introPath(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(p);
    }
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = lw;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke(p);
    }
  }
  function introLine(d, col, lw = 1.4) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(introPath(d));
  }

  function drawIntroGengar(time, power) {
    const OUT = '#1a0f2e';
    const gBody = ctx.createLinearGradient(24, 20, 80, 94);
    gBody.addColorStop(0, '#b98df0');
    gBody.addColorStop(0.42, '#8552c8');
    gBody.addColorStop(0.78, '#5c2f9e');
    gBody.addColorStop(1, '#35135f');
    const gEar = ctx.createLinearGradient(20, 8, 58, 46);
    gEar.addColorStop(0, '#a172e0');
    gEar.addColorStop(1, '#562b96');

    // Back spines
    introFill('M36 27 L39 9 L46 25 Z', '#6a3aae', OUT, 2.2);
    introFill('M44 25 L50 5 L56 24 Z', '#7a48be', OUT, 2.2);
    introFill('M54 25 L62 11 L65 28 Z', '#6a3aae', OUT, 2.2);

    // Ears
    introFill('M31 44 L10 7 L47 27 Z', gEar, OUT, 2.8);
    introFill('M31 36 L20 16 L39 27 Z', '#35145f', null);
    introLine('M31 36 L20 16 L39 27 Z', 'rgba(201,166,242,0.35)', 1.2);
    introFill('M69 44 L90 7 L53 27 Z', gEar, OUT, 2.8);
    introFill('M69 36 L80 16 L61 27 Z', '#35145f', null);
    introLine('M69 36 L80 16 L61 27 Z', 'rgba(201,166,242,0.35)', 1.2);

    // Torso
    introFill('M50 23 C73 23 89 39 89 61 C89 80 73 93 50 93 C27 93 11 80 11 61 C11 39 27 23 50 23 Z', gBody, OUT, 3.2);
    // Torso shading + highlights
    introFill('M14 67 C23 83 76 88 86 63 C83 83 69 93 50 93 C31 93 17 84 14 67 Z', 'rgba(35,12,69,0.55)', null);
    introFill('M27 35 C36 26 59 23 73 33 C58 29 41 31 30 43 Z', 'rgba(215,187,250,0.5)', null);
    introFill('M17 57 C17 43 28 32 40 28 C29 35 22 46 22 60 Z', 'rgba(126,78,198,0.6)', null);

    // Left arm + claws
    introFill('M27 53 C17 53 7 59 3 67 C7 75 18 77 26 71 C31 66 32 59 27 53 Z', '#7443b7', OUT, 2.6);
    introFill('M22 57 C14 58 8 62 5 67 C11 64 18 61 24 60 Z', 'rgba(201,166,242,0.45)', null);
    introFill('M8 64 L0 60 L6 70 Z', '#fff2c8', OUT, 1.6);
    introFill('M6 70 L0 72 L8 76 Z', '#fff2c8', OUT, 1.6);
    introFill('M12 74 L7 81 L17 78 Z', '#fff2c8', OUT, 1.6);

    // Right arm raised + claws
    introFill('M73 52 C82 47 92 42 97 47 C100 55 93 64 82 67 C75 67 71 62 73 52 Z', '#7c49c0', OUT, 2.6);
    introFill('M78 52 C85 49 91 47 95 49 C90 50 84 53 79 57 Z', 'rgba(215,187,250,0.45)', null);
    introFill('M93 45 L100 38 L96 51 Z', '#fff2c8', OUT, 1.6);
    introFill('M96 51 L100 55 L92 58 Z', '#fff2c8', OUT, 1.6);
    introFill('M89 58 L96 65 L85 63 Z', '#fff2c8', OUT, 1.6);

    // Feet
    introFill('M19 82 C15 87 19 95 30 95 C39 95 43 90 41 84 C35 80 26 80 19 82 Z', '#6536a6', OUT, 2.6);
    introFill('M81 82 C85 87 81 95 70 95 C61 95 57 90 59 84 C65 80 74 80 81 82 Z', '#6536a6', OUT, 2.6);
    introFill('M20 90 L13 94 L22 96 Z', '#fff2c8', OUT, 1.5);
    introFill('M27 92 L25 100 L33 95 Z', '#fff2c8', OUT, 1.5);
    introFill('M80 90 L87 94 L78 96 Z', '#fff2c8', OUT, 1.5);
    introFill('M73 92 L75 100 L67 95 Z', '#fff2c8', OUT, 1.5);

    // Eye glow
    const eyeGlow = 0.55 + 0.45 * Math.sin(time * 8);
    const eg = ctx.createRadialGradient(50, 50, 4, 50, 50, 42);
    eg.addColorStop(0, 'rgba(255,70,110,' + (0.2 * eyeGlow + power * 0.2).toFixed(2) + ')');
    eg.addColorStop(1, 'rgba(255,70,110,0)');
    ctx.fillStyle = eg;
    ctx.fillRect(8, 10, 84, 84);

    // Eyes
    introFill('M21 43 L43 47 L35 56 L23 52 Z', '#ff365f', OUT, 2.2);
    introFill('M79 43 L57 47 L65 56 L77 52 Z', '#ff365f', OUT, 2.2);
    introFill('M25 46 L36 48 L31 53 Z', '#ff93aa', null);
    introFill('M75 46 L64 48 L69 53 Z', '#ff93aa', null);
    introFill('M28 47 L33 48 L31 50 Z', '#ffffff', null);
    introFill('M72 47 L67 48 L69 50 Z', '#ffffff', null);
    // Angry brows
    introFill('M18 40 L45 45 L43 49 L20 45 Z', '#2a124f', OUT, 1.4);
    introFill('M82 40 L55 45 L57 49 L80 45 Z', '#2a124f', OUT, 1.4);

    // Mouth + massive toothy grin
    introFill('M17 60 C30 68 41 66 50 66 C59 66 70 68 83 60 C79 78 65 87 50 87 C35 87 21 78 17 60 Z', '#2a0c3d', OUT, 2.4);
    introFill('M21 62 C33 69 43 68 50 68 C57 68 67 69 79 62 C76 76 64 83 50 83 C36 83 24 76 21 62 Z', '#fff8ef', OUT, 2.0);
    introFill('M25 73 C35 80 43 82 50 82 C57 82 65 80 75 73 C68 85 32 85 25 73 Z', 'rgba(186,164,214,0.75)', null);
    for (const tx of [29, 36, 43, 50, 57, 64, 71]) {
      const ty0 = tx < 34 || tx > 66 ? 68 : 66;
      introLine('M' + tx + ' ' + ty0 + ' L' + (tx + (tx < 50 ? 1 : -1)) + ' 78', '#1a0f2e', 1.5);
    }
    introLine('M23 63 C34 69 43 68 50 68 C57 68 66 69 77 63', 'rgba(255,255,255,0.8)', 1.2);
  }

  function drawIntroNidorino(time, power) {
    const OUT = '#1c0f30';
    const nBody = ctx.createLinearGradient(24, 34, 72, 86);
    nBody.addColorStop(0, '#c98cf0');
    nBody.addColorStop(0.45, '#9d59c8');
    nBody.addColorStop(0.8, '#73389e');
    nBody.addColorStop(1, '#4a1d70');
    const nHead = ctx.createLinearGradient(54, 28, 86, 58);
    nHead.addColorStop(0, '#d09af2');
    nHead.addColorStop(0.55, '#a561ce');
    nHead.addColorStop(1, '#6d3298');

    // Tail + back spines
    introFill('M24 54 L10 46 L27 48 Z', '#8a4bb8', OUT, 2.2);
    introFill('M28 47 L24 30 L38 43 Z', '#a866d2', OUT, 2.2);
    introFill('M38 42 L43 22 L50 39 Z', '#b774e0', OUT, 2.2);
    introFill('M48 40 L57 23 L60 42 Z', '#a866d2', OUT, 2.2);
    introFill('M59 44 L68 30 L69 47 Z', '#9554c2', OUT, 2.2);
    introFill('M30 35 L27 27 L34 39 Z', 'rgba(255,214,255,0.35)', null);

    // Far legs
    introFill('M36 68 C39 72 40 80 39 88 C43 90 48 88 48 84 L46 68 Z', '#542380', OUT, 2.2);
    introFill('M41 84 L40 92 L46 88 Z', '#fff2c8', OUT, 1.5);
    introFill('M71 60 C76 62 79 70 78 82 C82 84 86 81 86 77 L82 60 Z', '#5c2888', OUT, 2.2);
    introFill('M80 78 L80 87 L86 82 Z', '#fff2c8', OUT, 1.5);

    // Hind leg + foot
    introFill('M18 58 C10 62 10 74 16 82 C20 88 32 88 35 82 C38 74 34 62 28 58 Z', '#7f44ad', OUT, 2.6);
    introFill('M16 68 C13 72 14 78 17 82 C21 75 23 70 25 66 Z', 'rgba(211,161,240,0.4)', null);
    introFill('M17 82 L12 91 L22 87 Z', '#fff2c8', OUT, 1.5);
    introFill('M23 85 L23 94 L30 88 Z', '#fff2c8', OUT, 1.5);
    introFill('M29 84 L34 92 L35 84 Z', '#fff2c8', OUT, 1.5);

    // Body
    introFill('M22 58 C21 44 36 37 55 39 C68 41 75 49 75 60 C75 73 62 82 45 82 C29 82 20 72 22 58 Z', nBody, OUT, 3.0);
    introFill('M24 67 C31 78 61 81 73 63 C69 78 58 84 45 84 C33 84 24 76 24 67 Z', 'rgba(40,13,69,0.5)', null);
    introFill('M30 49 C38 42 55 41 64 46 C53 44 39 47 32 55 Z', 'rgba(241,213,255,0.5)', null);
    introFill('M30 68 C38 77 55 78 65 67 C58 74 42 76 30 68 Z', 'rgba(238,206,255,0.35)', null);

    // Near front leg + big claws
    introFill('M57 61 C64 57 72 62 72 71 L72 84 C72 91 61 91 59 84 L55 68 Z', '#8d50bb', OUT, 2.8);
    introFill('M59 64 C63 62 67 63 68 67 C65 66 62 66 59 68 Z', 'rgba(231,196,250,0.45)', null);
    introFill('M57 83 L53 93 L62 88 Z', '#fff2c8', OUT, 1.7);
    introFill('M63 86 L63 97 L70 88 Z', '#fff2c8', OUT, 1.7);
    introFill('M69 83 L76 92 L73 84 Z', '#fff2c8', OUT, 1.7);

    // Ears
    introFill('M60 35 C52 26 45 12 49 5 C57 5 67 18 69 31 Z', '#a25fce', OUT, 2.6);
    introFill('M61 31 C56 23 51 13 53 10 C58 12 64 21 65 29 Z', '#3b165c', null);
    introFill('M67 34 C64 20 66 8 72 3 C78 9 79 22 74 34 Z', '#8c4cb8', OUT, 2.6);
    introFill('M69 31 C68 21 69 12 72 9 C75 13 75 23 72 31 Z', '#341252', null);

    // Head
    introFill('M54 44 C56 33 67 28 78 32 C84 34 88 38 92 44 C96 48 96 54 90 57 C84 59 74 59 68 59 C60 59 53 52 54 44 Z', nHead, OUT, 3.0);
    introFill('M73 36 C81 36 88 41 91 47 C84 42 77 40 69 42 Z', 'rgba(243,218,255,0.55)', null);
    introFill('M62 52 C70 58 84 59 92 53 C87 61 68 62 62 52 Z', 'rgba(48,15,78,0.55)', null);

    // Horn
    introFill('M73 31 C80 20 87 10 96 4 C92 17 88 27 83 35 Z', '#fff2c8', OUT, 2.6);
    introFill('M76 31 C82 23 87 15 92 9 C88 19 84 27 80 34 Z', '#d9b37a', null);
    introLine('M78 28 C83 21 88 14 92 9', 'rgba(255,255,255,0.8)', 1.3);

    // Eyes + angry brow
    introFill('M67 39 L81 42 L75 48 L68 46 Z', '#ff3559', OUT, 2.0);
    introFill('M73 42 L78 43 L75 46 Z', '#ff9db0', null);
    introFill('M72 42 L76 43 L74 45 Z', '#ffffff', null);
    introFill('M53 41 L64 42 L61 47 L55 46 Z', '#e22c50', OUT, 1.8);
    introFill('M65 36 L84 40 L82 43 L66 40 Z', '#2a124f', OUT, 1.4);
    introFill('M51 39 L64 40 L63 42 L52 42 Z', '#2a124f', OUT, 1.2);

    // Snarl, tongue, fangs
    introFill('M75 52 C82 54 90 54 95 51 C92 58 85 61 78 59 Z', '#3a0c22', OUT, 2.0);
    introFill('M82 55 C86 56 90 54 92 53 C91 57 87 59 83 58 Z', '#e85a7a', null);
    introFill('M78 52 L80 60 L84 54 Z', '#fff8ef', OUT, 1.4);
    introFill('M87 53 L89 61 L93 53 Z', '#fff8ef', OUT, 1.4);
    // Nostril + cheek line
    introFill('M92 46 C94 46 95 47 95 48 C93 49 91 49 90 48 Z', '#3a1458', null);
    introLine('M70 47 C74 49 77 51 78 54', 'rgba(40,13,69,0.55)', 1.2);

    // Subtle horn / eye charge glow
    const ng = ctx.createRadialGradient(86, 20, 2, 86, 20, 30);
    ng.addColorStop(0, 'rgba(255,220,140,' + (0.12 + power * 0.35).toFixed(2) + ')');
    ng.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = ng;
    ctx.fillRect(54, -12, 64, 64);
    const egl = 0.5 + 0.5 * Math.sin(time * 7 + 1);
    const neg = ctx.createRadialGradient(73, 43, 1, 73, 43, 16);
    neg.addColorStop(0, 'rgba(255,70,90,' + (0.25 + egl * 0.25).toFixed(2) + ')');
    neg.addColorStop(1, 'rgba(255,70,90,0)');
    ctx.fillStyle = neg;
    ctx.fillRect(54, 24, 40, 40);
  }

  // ---- RENDERERS ----
  function drawBootIntro() {
    const t = game.bootT;
    if (t >= fightEnd) {
      CharizardIntro.draw(ctx, t - fightEnd);
      return;
    }
    // Phase 1 (0.0 - 3.4s): Game Freak–style Shooting Star & Studio Crest
    if (t < 3.4) {
      ctx.fillStyle = '#0a0d1c';
      ctx.fillRect(0, 0, 320, 240);
      // Twinkling starfield
      for (let i = 0; i < 28; i++) {
        const sx = (i * 47 + 19) % 316;
        const sy = (i * 29 + 11) % 232;
        const tw = Math.floor(t * 6 + i) % 3 !== 0;
        if (tw) {
          ctx.fillStyle = i % 4 === 0 ? '#ffe58a' : '#cfd9ff';
          ctx.fillRect(sx, sy, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
        }
      }
      // Shooting star streaking diagonally across sky (0.2s - 1.45s)
      if (t >= 0.15 && t <= 1.55) {
        const p = (t - 0.15) / 1.4;
        const hx = Math.round(310 - p * 290);
        const hy = Math.round(28 + p * 112);
        // Sparkling tail
        for (let k = 1; k <= 14; k++) {
          const tx = hx + k * 7;
          const ty = hy - k * 3;
          ctx.fillStyle = k < 5 ? '#fff7cc' : k < 10 ? '#ffd94a' : '#7c6aff';
          const sz = k < 4 ? 3 : 2;
          ctx.fillRect(tx, ty, sz, sz);
        }
        // Bright 4-point star head
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(hx - 2, hy - 2, 5, 5);
        ctx.fillRect(hx - 6, hy, 13, 1);
        ctx.fillRect(hx, hy - 6, 1, 13);
      }
      // Descending pixel sparkle shower after star crosses center (0.85s - 3.0s)
      if (t >= 0.85) {
        const sp = t - 0.85;
        for (let i = 0; i < 16; i++) {
          const sx = 64 + ((i * 27) % 192);
          const sy = Math.round(
            74 + sp * (28 + (i % 4) * 10) + Math.sin(i * 2 + sp * 4) * 4,
          );
          if (sy < 216) {
            ctx.fillStyle = ['#ffe066', '#ffffff', '#9ec5ff', '#ff8ca8'][i % 4];
            ctx.fillRect(sx, sy, 2, 2);
          }
        }
      }
      // Studio Emblem & Credit
      if (t >= 1.0) {
        const alpha = Math.min(1, (t - 1.0) / 0.55);
        ctx.save();
        ctx.globalAlpha = alpha;
        // Original pixel Poké-star emblem
        const cx = 160,
          cy = 88;
        ctx.fillStyle = '#ffd93b';
        ctx.fillRect(cx - 10, cy - 2, 20, 4);
        ctx.fillRect(cx - 2, cy - 10, 4, 20);
        ctx.fillStyle = '#fff8d6';
        ctx.fillRect(cx - 6, cy - 6, 12, 12);
        ctx.fillStyle = '#e03a3e';
        ctx.fillRect(cx - 4, cy - 4, 8, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx - 4, cy, 8, 4);
        Pixel.drawText(ctx, 'PIXEL STUDIO', 94, 118, '#ffffff', 2, '#352a6e');
        Pixel.drawText(ctx, 'PRESENTS', 132, 142, '#ffe066', 1, '#1e1642');
        ctx.restore();
      }
      if (GameAudio.needsGesture())
        Pixel.drawText(ctx, 'TAP SCREEN FOR SOUND', 100, 219, '#bcb5e0', 1);
      // Fade to black at end of Phase 1
      if (t > 2.95) {
        ctx.fillStyle =
          'rgba(0,0,0,' + Math.min(1, (t - 2.95) / 0.45).toFixed(2) + ')';
        ctx.fillRect(0, 0, 320, 240);
      }
      return;
    }

    // Phase 2 (3.4 - 14.2s): EPIC two-round Gengar vs Nidorino Showdown!
    const bt = t - 3.4; // 0 .. 10.8s
    const cl = (v) => Math.max(0, Math.min(1, v));
    const ez = (v) => {
      const x = cl(v);
      return x * x * (3 - 2 * x);
    };
    const frac = (a, b, c) => cl((a - b) / (c - b));
    const rnd = (i) => {
      const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    const frame = Math.floor(bt * 48);

    // Extended two-round duel beats
    const landT = 0.85;
    const waveT = 2.95;
    const waveEnd = 4.25;
    const chargeT1 = 4.45;
    const lungeT1 = 5.0;
    const clashT1 = 5.35;
    const knockT1 = 6.0;
    const recover1End = 6.8;
    const chargeT2 = 6.9;
    const lungeT2 = 8.3;
    const clashT2 = 8.65;
    const knockT2 = 9.35;
    const recover2End = 10.45;
    const fadeT = 10.35;
    const DUEL_DUR = 11.02;

    const slide = 1 - Math.pow(1 - cl(bt / landT), 3);
    let gx = -126 + slide * 140; // settles at 14
    let gy = 80;
    let nx = 338 - slide * 144; // settles at 194
    let ny = 81;
    const SPR = 112;

    // Idle bobbing
    gy += Math.round(Math.sin(bt * 4.2) * 2);
    ny += Math.round(Math.sin(bt * 4.6 + 1.2) * 2);

    // Power levels (two charge cycles)
    let charge = ez(frac(bt, 1.15, 2.3));
    if (bt >= knockT1 && bt < chargeT2) {
      const dip =
        frac(bt, knockT1, knockT1 + 0.5) *
        (1 - frac(bt, chargeT2 - 0.75, chargeT2));
      charge = Math.max(0.18, 1 - 0.78 * dip);
    }
    if (bt >= knockT2) {
      charge = Math.max(0.2, 1 - frac(bt, knockT2, knockT2 + 0.65) * 0.75);
    }
    const maxCharge = Math.max(
      ez(frac(bt, chargeT1, lungeT1)) * (1 - frac(bt, clashT1, clashT1 + 0.25)),
      ez(frac(bt, chargeT2, lungeT2)) * (1 - frac(bt, clashT2, clashT2 + 0.35)),
    );

    // Nidorino double hop (1.75 - 2.95s)
    if (bt >= 1.75 && bt < 2.3) {
      ny -= Math.round(Math.sin(((bt - 1.75) / 0.55) * Math.PI) * 21);
    } else if (bt >= 2.4 && bt < 2.95) {
      ny -= Math.round(Math.sin(((bt - 2.4) / 0.55) * Math.PI) * 18);
    }

    // Gengar menacing hover during its shadow wave
    if (bt >= waveT && bt < waveEnd) {
      gy -= Math.round(Math.sin((bt - waveT) * 16) * 3);
    }

    // Round 1: wind-up, lunge, clash, knockback
    if (bt >= chargeT1 && bt < lungeT1) {
      const wp = ez(frac(bt, chargeT1, lungeT1));
      gx -= Math.round(wp * 12);
      nx += Math.round(wp * 12);
    } else if (bt >= lungeT1 && bt < clashT1) {
      const lp = ez(frac(bt, lungeT1, clashT1));
      gx += Math.round(lp * 48);
      nx -= Math.round(lp * 48);
      ny -= Math.round(Math.sin(lp * Math.PI) * 9);
    } else if (bt >= clashT1 && bt < knockT1) {
      const hp = frac(bt, clashT1, knockT1);
      gx += 48 + Math.round(Math.sin(bt * 70) * 1.5);
      nx -= 48 - Math.round(Math.sin(bt * 70) * 1.5);
      ny -= Math.round(Math.sin(hp * Math.PI) * 4);
    } else if (bt >= knockT1 && bt < recover1End) {
      const rp = ez(frac(bt, knockT1, recover1End));
      const recoil = Math.sin(rp * Math.PI) * 9;
      gx += Math.round(48 * (1 - rp) - recoil);
      nx -= Math.round(48 * (1 - rp) - recoil);
    } else if (bt >= chargeT2 && bt < lungeT2) {
      // Round 2: bigger wind-up, both rise off the ground
      const wp = ez(frac(bt, chargeT2, lungeT2));
      gx -= Math.round(wp * 14);
      nx += Math.round(wp * 14);
      gy -= Math.round(wp * 6);
    } else if (bt >= lungeT2 && bt < clashT2) {
      const lp = ez(frac(bt, lungeT2, clashT2));
      gx += Math.round(lp * 52);
      nx -= Math.round(lp * 52);
      ny -= Math.round(Math.sin(lp * Math.PI) * 14);
      gy -= Math.round(Math.sin(lp * Math.PI) * 8);
    } else if (bt >= clashT2 && bt < knockT2) {
      const hp = frac(bt, clashT2, knockT2);
      gx += 52 + Math.round(Math.sin(bt * 78) * 1.8);
      nx -= 52 - Math.round(Math.sin(bt * 78) * 1.8);
      ny -= Math.round(Math.sin(hp * Math.PI) * 5);
      gy -= 2;
    } else if (bt >= knockT2 && bt < recover2End) {
      const rp = ez(frac(bt, knockT2, recover2End));
      const recoil = Math.sin(rp * Math.PI) * 11;
      gx += Math.round(52 * (1 - rp) - recoil);
      nx -= Math.round(52 * (1 - rp) - recoil);
    }

    // Screen shake driving the whole world
    const landShake = bt >= landT && bt < landT + 0.32 ? 1 - (bt - landT) / 0.32 : 0;
    const clashShake1 = frac(bt, clashT1, clashT1 + 0.05) * (1 - frac(bt, clashT1 + 0.05, clashT1 + 0.62));
    const clashShake2 = frac(bt, clashT2, clashT2 + 0.05) * (1 - frac(bt, clashT2 + 0.05, clashT2 + 0.88)) * 1.35;
    const knockShake1 = frac(bt, knockT1, knockT1 + 0.08) * (1 - frac(bt, knockT1 + 0.08, knockT1 + 0.45));
    const knockShake2 = frac(bt, knockT2, knockT2 + 0.08) * (1 - frac(bt, knockT2 + 0.08, knockT2 + 0.5)) * 1.2;
    const rumble = (charge * 0.45 + maxCharge * 1.8) * (1 - frac(bt, knockT2, knockT2 + 0.4));
    let shakeX = 0;
    let shakeY = 0;
    const shakeAmt = landShake * 4 + rumble + clashShake1 * 11 + clashShake2 * 14 + knockShake1 * 5 + knockShake2 * 6;
    if (shakeAmt > 0.08) {
      shakeX = Math.round(Math.sin(bt * 97 + frame * 0.7) * shakeAmt * 0.85);
      shakeY = Math.round(Math.cos(bt * 83 + frame * 0.9) * shakeAmt * 0.65);
    }

    const drawBolt = (x0, y0, x1, y1, seed, col, w) => {
      const steps = 9;
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      for (let i = 1; i < steps; i++) {
        const k = i / steps;
        const bend = Math.sin(k * Math.PI);
        const jx = (rnd(seed + i * 13 + frame) - 0.5) * 26 * bend;
        const jy = (rnd(seed + i * 29 + frame) - 0.5) * 16 * bend;
        ctx.lineTo(x0 + (x1 - x0) * k + jx, y0 + (y1 - y0) * k + jy);
      }
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    ctx.save();
    ctx.translate(shakeX, shakeY);

    // Original-style dark arena backdrop with moving speed lines
    ctx.fillStyle = '#161229';
    ctx.fillRect(-20, 34, 360, 212);
    // Subtle depth bands
    ctx.fillStyle = '#1b1533';
    ctx.fillRect(-20, 34, 360, 46);
    ctx.fillStyle = '#1f1839';
    ctx.fillRect(-20, 136, 360, 32);
    // Original horizontal speed lines
    ctx.fillStyle = '#261f47';
    for (let i = 0; i < 16; i++) {
      const ly = 42 + i * 10;
      const lx = Math.floor((bt * (160 + (i % 3) * 60) + i * 43) % 380) - 40;
      ctx.fillRect(lx, ly, 48 + (i % 4) * 20, 2);
    }
    // Battle ground strip
    ctx.fillStyle = '#2d254f';
    ctx.fillRect(-20, 166, 360, 44);
    ctx.fillStyle = '#483a7a';
    ctx.fillRect(-20, 166, 360, 3);
    // Floor perspective seams
    ctx.fillStyle = 'rgba(92,72,158,0.28)';
    for (let fx = 0; fx < 360; fx += 40) {
      ctx.fillRect(fx - 20, 170, 1, 40);
    }
    // Distant horizon glow (subtle)
    const horizon = ctx.createLinearGradient(0, 130, 0, 172);
    horizon.addColorStop(0, 'rgba(92,52,150,0)');
    horizon.addColorStop(1, 'rgba(128,72,190,0.18)');
    ctx.fillStyle = horizon;
    ctx.fillRect(-20, 130, 360, 42);

    // Ground cracks spreading from both clashes
    const crack1 = frac(bt, clashT1 + 0.03, clashT1 + 0.5);
    const crack2 = frac(bt, clashT2 + 0.03, clashT2 + 0.55);
    const crack = Math.max(crack1, crack2);
    if (crack > 0) {
      const crackGlow = 0.55 + 0.45 * Math.sin(bt * 30);
      ctx.save();
      for (let i = 0; i < 11; i++) {
        const ang = (i / 11) * Math.PI * 2 + 0.25;
        const len = (30 + rnd(i * 9.1 + 2) * 78) * ez(crack) * (1 + crack2 * 0.35);
        let px = 160;
        let py = 186;
        ctx.strokeStyle = i % 2 ? '#ff8a3c' : '#c06bff';
        ctx.globalAlpha = 0.35 + 0.45 * crackGlow;
        ctx.lineWidth = i % 2 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let k = 1; k <= 4; k++) {
          const kk = k / 4;
          px = 160 + Math.cos(ang) * len * kk + (rnd(i * 17 + k) - 0.5) * 16;
          py = 186 + Math.sin(ang) * len * kk * 0.38 + (rnd(i * 31 + k) - 0.5) * 3;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Charging ground sigils
    if (charge > 0.01) {
      for (let side = 0; side < 2; side++) {
        const cx = side ? nx + SPR / 2 : gx + SPR / 2;
        const base = side ? 'rgba(255,92,60,' : 'rgba(154,72,255,';
        ctx.save();
        ctx.strokeStyle = base + (0.35 + 0.4 * Math.sin(bt * 8 + side)).toFixed(2) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, 187, 36 + charge * 13 + Math.sin(bt * 7 + side) * 3, 9 + charge * 3, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Gengar shadow wave tendrils
    const wave = frac(bt, waveT, waveEnd);
    if (wave > 0 && wave < 1) {
      const reach = Math.sin(wave * Math.PI) * 104;
      for (let i = 0; i < 8; i++) {
        const wy = 186 + Math.sin(i * 1.7 + bt * 6) * 7;
        const wx = gx + SPR / 2 - 6 + i * 4 + reach * (0.4 + i * 0.13);
        ctx.fillStyle = i % 2 ? 'rgba(168,72,255,0.55)' : 'rgba(64,20,132,0.7)';
        ctx.fillRect(Math.round(wx), Math.round(wy - 3), 12 + i * 3, 5);
      }
    }

    // Aura glow behind battlers
    if (charge > 0.01) {
      const ga = ctx.createRadialGradient(gx + SPR / 2, gy + SPR / 2, 2, gx + SPR / 2, gy + SPR / 2, 78);
      ga.addColorStop(0, 'rgba(160,74,255,' + (0.24 + 0.24 * charge).toFixed(2) + ')');
      ga.addColorStop(1, 'rgba(160,74,255,0)');
      ctx.fillStyle = ga;
      ctx.fillRect(gx - 36, gy - 40, 164, 164);
      const na = ctx.createRadialGradient(nx + SPR / 2, ny + SPR / 2, 2, nx + SPR / 2, ny + SPR / 2, 78);
      na.addColorStop(0, 'rgba(255,106,58,' + (0.22 + 0.24 * charge).toFixed(2) + ')');
      na.addColorStop(1, 'rgba(255,106,58,0)');
      ctx.fillStyle = na;
      ctx.fillRect(nx - 36, ny - 40, 164, 164);
    }

    // Rising aura embers
    if (charge > 0.04) {
      ctx.save();
      for (let i = 0; i < 30; i++) {
        const side = i % 2;
        const cx = side ? nx + SPR / 2 : gx + SPR / 2;
        const phase = (bt * (0.85 + (i % 5) * 0.26) + rnd(i * 7.3) * 2) % 1;
        const ang = rnd(i * 11.1) * Math.PI * 2;
        const rad = (10 + phase * 48) * (0.6 + charge * 0.6);
        const ax = cx + Math.cos(ang + bt * 1.5) * rad;
        const ay = 184 - phase * (46 + (i % 4) * 8);
        ctx.fillStyle = side ? (i % 3 ? '#ff7b3c' : '#ffd86b') : i % 3 ? '#a64dff' : '#e6b3ff';
        ctx.globalAlpha = (1 - phase) * charge * 0.85;
        ctx.fillRect(Math.round(ax), Math.round(ay), 2 + (i % 3), 2);
      }
      ctx.restore();
    }

    // Ground shadows
    ctx.fillStyle = 'rgba(6,4,16,0.62)';
    ctx.beginPath();
    ctx.ellipse(gx + SPR / 2, 188, 44, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(nx + SPR / 2, 188, 46, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    const drawGengarAt = (ox, oy, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(ox, oy);
      ctx.scale(SPR / 100, SPR / 100);
      drawIntroGengar(bt, charge);
      ctx.restore();
    };
    const drawNidorinoAt = (ox, oy, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(ox + SPR, oy);
      ctx.scale(-SPR / 100, SPR / 100);
      drawIntroNidorino(bt, charge);
      ctx.restore();
    };

    // Afterimage trails during both lunges
    const trail = Math.max(
      frac(bt, lungeT1 - 0.05, lungeT1 + 0.1) * (1 - frac(bt, clashT1, clashT1 + 0.4)),
      frac(bt, lungeT2 - 0.05, lungeT2 + 0.1) * (1 - frac(bt, clashT2, clashT2 + 0.5)),
    );
    if (trail > 0.05) {
      for (let k = 2; k >= 1; k--) {
        drawGengarAt(gx - k * 16 * trail, gy, trail * 0.28);
        drawNidorinoAt(nx + k * 16 * trail, ny, trail * 0.28);
      }
    }

    // Gengar (left, facing right)
    drawGengarAt(gx, gy, 1);

    // Nidorino (right, flipped horizontally)
    drawNidorinoAt(nx, ny, 1);

    // Gengar's charged Shadow Ball (both rounds)
    const orb1 = ez(frac(bt, 3.95, clashT1 - 0.02)) * (1 - frac(bt, clashT1, clashT1 + 0.22));
    const orb2 = ez(frac(bt, 7.35, clashT2 - 0.02)) * (1 - frac(bt, clashT2, clashT2 + 0.28));
    const chargeOrb = Math.max(orb1, orb2);
    if (chargeOrb > 0.01) {
      const ox = gx + SPR - 6;
      const oy = gy + 56 + Math.sin(bt * 10) * 3;
      const orbG = ctx.createRadialGradient(ox, oy, 1, ox, oy, 34 * chargeOrb + 6);
      orbG.addColorStop(0, 'rgba(255,255,255,0.95)');
      orbG.addColorStop(0.25, 'rgba(196,120,255,0.9)');
      orbG.addColorStop(0.65, 'rgba(88,24,170,0.65)');
      orbG.addColorStop(1, 'rgba(40,8,90,0)');
      ctx.fillStyle = orbG;
      ctx.fillRect(ox - 44 * chargeOrb - 6, oy - 44 * chargeOrb - 6, 88 * chargeOrb + 12, 88 * chargeOrb + 12);
      ctx.fillStyle = '#12061f';
      ctx.beginPath();
      ctx.arc(ox, oy, 12 * chargeOrb + 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226,178,255,' + (0.55 + 0.4 * Math.sin(bt * 22)).toFixed(2) + ')';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ox, oy, 16 * chargeOrb + 3, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 7; i++) {
        const a = bt * (5 + i * 0.7) + (i / 7) * Math.PI * 2;
        const rr = 20 * chargeOrb + 4 + Math.sin(bt * 16 + i) * 3;
        ctx.fillStyle = i % 2 ? '#f2d4ff' : '#b56bff';
        ctx.fillRect(Math.round(ox + Math.cos(a) * rr), Math.round(oy + Math.sin(a) * rr), 2, 2);
      }
    }

    // Nidorino's charged horn (both rounds)
    const horn1 = ez(frac(bt, 4.0, clashT1 - 0.02)) * (1 - frac(bt, clashT1, clashT1 + 0.2));
    const horn2 = ez(frac(bt, 7.4, clashT2 - 0.02)) * (1 - frac(bt, clashT2, clashT2 + 0.25));
    const hornP = Math.max(horn1, horn2);
    if (hornP > 0.01) {
      const hx = nx + 18;
      const hy = ny + 23;
      const hg = ctx.createRadialGradient(hx, hy, 1, hx, hy, 26 * hornP + 6);
      hg.addColorStop(0, 'rgba(255,255,255,0.95)');
      hg.addColorStop(0.35, 'rgba(255,180,72,0.8)');
      hg.addColorStop(1, 'rgba(255,92,40,0)');
      ctx.fillStyle = hg;
      ctx.fillRect(hx - 30 * hornP - 6, hy - 30 * hornP - 6, 60 * hornP + 12, 60 * hornP + 12);
      if (hornP > 0.45) {
        ctx.save();
        ctx.globalAlpha = (hornP - 0.45) / 0.55;
        drawBolt(hx, hy - 22, hx + 18, hy + 6, 7 + (frame % 4), '#fff2b8', 1.5);
        drawBolt(hx, hy - 22, hx - 20, hy - 4, 13 + (frame % 3), '#ffd06a', 1.5);
        ctx.restore();
      }
    }

    // --- Mega Clash Impacts (both rounds) ---
    for (const [ctBase, power] of [[clashT1, 1], [clashT2, 1.4]]) {
      if (bt < ctBase) continue;
      const ct = bt - ctBase;
      const lifeMax = 0.9 * (0.85 + power * 0.3);
      if (ct > lifeMax + 0.45) continue;
      // Shockwave rings
      const ringCount = power > 1 ? 5 : 4;
      for (let r = 0; r < ringCount; r++) {
        const rt = ct - r * 0.055;
        if (rt <= 0) continue;
        const rad = rt * (150 + r * 26) * Math.min(1.45, power);
        if (rad > 310) continue;
        ctx.save();
        ctx.strokeStyle = ['#ffffff', '#ff5c9c', '#b56bff', '#ffd66b', '#9ff4ff'][r];
        ctx.globalAlpha = Math.max(0, 1 - rad / 300) * 0.9;
        ctx.lineWidth = Math.max(1, (7 - r * 1.2 - rt * 10) * Math.min(1.4, power));
        ctx.beginPath();
        ctx.arc(160, 132, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      // Starburst
      const burst = ez(cl(ct / 0.16)) * (1 - cl((ct - 0.3) / (0.55 + (power - 1) * 0.4)));
      if (burst > 0.01) {
        ctx.save();
        ctx.translate(160, 132);
        ctx.rotate(ct * 2.2);
        for (let layer = 0; layer < 2; layer++) {
          const spikes = layer === 0 ? 16 : 10;
          const r0 = (layer === 0 ? 64 : 40) * burst * power;
          const r1 = (layer === 0 ? 154 : 96) * burst * Math.min(1.35, power);
          ctx.fillStyle = layer === 0 ? '#a842ff' : '#fff7c2';
          for (let i = 0; i < spikes; i++) {
            const a = (i / spikes) * Math.PI * 2;
            const a2 = a + 0.11;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * 6, Math.sin(a) * 6);
            ctx.lineTo(Math.cos(a2) * r1, Math.sin(a2) * r1);
            ctx.lineTo(Math.cos(a2 + 0.17) * r0 * 0.45, Math.sin(a2 + 0.17) * r0 * 0.45);
            ctx.closePath();
            ctx.fill();
          }
        }
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, (14 * burst + 4) * Math.min(1.3, power), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff72a8';
        ctx.beginPath();
        ctx.arc(0, 0, (8 * burst + 2) * Math.min(1.3, power), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // Cross slash beams
      const slashP = ez(cl(ct / 0.14)) * (1 - cl((ct - 0.2) / (0.36 + (power - 1) * 0.3)));
      if (slashP > 0.01) {
        const reachX = 190 * slashP * Math.min(1.25, power);
        const reachY = 126 * slashP * Math.min(1.25, power);
        ctx.save();
        ctx.globalAlpha = slashP * 0.5;
        ctx.strokeStyle = '#ff5c9c';
        ctx.lineWidth = 12 * Math.min(1.3, power);
        ctx.beginPath();
        ctx.moveTo(160 - reachX, 132 + reachY);
        ctx.lineTo(160 + reachX, 132 - reachY);
        ctx.stroke();
        ctx.globalAlpha = slashP;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 6 * Math.min(1.3, power);
        ctx.beginPath();
        ctx.moveTo(160 - reachX, 132 - reachY);
        ctx.lineTo(160 + reachX, 132 + reachY);
        ctx.stroke();
        ctx.restore();
      }
      // Impact lightning
      const lightDur = 0.44 + (power - 1) * 0.4;
      if (ct < lightDur) {
        const bolts = power > 1 ? 10 : 7;
        ctx.save();
        ctx.globalAlpha = 1 - ct / lightDur;
        for (let i = 0; i < bolts; i++) {
          const a = (i / bolts) * Math.PI * 2 + rnd(i * 5 + Math.floor(ct * 40)) * 0.5;
          drawBolt(160, 132, 160 + Math.cos(a) * 190 * Math.min(1.3, power), 132 + Math.sin(a) * 145 * Math.min(1.3, power), i * 19 + Math.floor(ct * 55), i % 2 ? '#ffffff' : '#e0a8ff', power > 1 ? 2.4 : 2);
        }
        ctx.restore();
      }
      // Flying debris
      const debrisCount = power > 1 ? 64 : 44;
      for (let i = 0; i < debrisCount; i++) {
        const life = ct - rnd(i * 3.7 + power) * 0.16;
        if (life <= 0 || life > lifeMax) continue;
        const ang = rnd(i * 9.3 + power) * Math.PI * 2;
        const sp = (60 + rnd(i * 14.1) * 155) * Math.min(1.4, power);
        const dx = 160 + Math.cos(ang) * sp * life;
        const dy = 132 + Math.sin(ang) * sp * life * 0.7 + 125 * life * life;
        ctx.fillStyle = i % 3 === 0 ? '#ffe066' : i % 3 === 1 ? '#ff7aa8' : '#c38cff';
        ctx.globalAlpha = Math.max(0, 1 - life / lifeMax);
        ctx.fillRect(Math.round(dx), Math.round(dy), 2 + (i % 4), 2 + (i % 3));
      }
      ctx.globalAlpha = 1;
    }

    // Landing / knockback dust
    const dustP = Math.max(
      frac(bt, landT, landT + 0.35) * (1 - frac(bt, landT + 0.35, landT + 0.75)),
      frac(bt, knockT1, knockT1 + 0.35) * (1 - frac(bt, knockT1 + 0.35, knockT1 + 0.8)),
      frac(bt, knockT2, knockT2 + 0.35) * (1 - frac(bt, knockT2 + 0.35, knockT2 + 0.8)),
    );
    if (dustP > 0.01) {
      ctx.save();
      for (let i = 0; i < 12; i++) {
        const side = i % 2;
        const cx = side ? nx + (i % 4 - 1) * 14 : gx + (i % 4 - 1) * 14;
        const rad = 4 + dustP * 14 + (i % 3) * 2;
        ctx.fillStyle = i % 2 ? 'rgba(190,160,240,' + (dustP * 0.35).toFixed(2) + ')' : 'rgba(120,96,170,' + (dustP * 0.3).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(cx, 190 - dustP * (8 + (i % 4) * 4), rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();

    // Impact white flashes (inside viewport)
    let clashFlash = 0;
    if (bt >= clashT1) clashFlash = Math.max(clashFlash, 1 - (bt - clashT1) / 0.17);
    if (bt >= clashT2) clashFlash = Math.max(clashFlash, 1 - (bt - clashT2) / 0.27);
    if (clashFlash > 0) {
      ctx.fillStyle = 'rgba(255,255,255,' + clashFlash.toFixed(2) + ')';
      ctx.fillRect(0, 34, 320, 172);
    }
    // Opening lightning flash
    if (bt < 0.22) {
      ctx.fillStyle = 'rgba(255,255,255,' + (1 - bt / 0.22).toFixed(2) + ')';
      ctx.fillRect(0, 34, 320, 172);
    }

    // Classic widescreen letterbox bars (unchanged original framing)
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 320, 34);
    ctx.fillRect(0, 206, 320, 34);
    const hint = GameAudio.needsGesture() ? 'TAP SCREEN FOR SOUND' : 'PRESS START TO SKIP';
    Pixel.drawText(ctx, hint, 160 - Math.floor(Pixel.measureText(hint, 1) / 2), 219, '#bcb5e0', 1);

    // White flash into the Charizard finale.
    if (bt > fadeT) {
      ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, (bt - fadeT) / (DUEL_DUR - fadeT)).toFixed(2) + ')';
      ctx.fillRect(0, 0, 320, 240);
    }
  }

  function drawTitle() {
    const sky = [
      '#181436',
      '#2b1c4d',
      '#52255c',
      '#8f3258',
      '#c94b4b',
      '#eb7a44',
      '#f7b552',
      '#ffe28a',
    ];
    sky.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * 18, 320, 18);
    });
    const stars = [
      [24, 14],
      [68, 26],
      [112, 10],
      [188, 20],
      [246, 12],
      [292, 28],
      [150, 32],
    ];
    stars.forEach(([sx, sy], i) => {
      if (Math.floor(game.time * 3 + i) % 3 !== 0) {
        ctx.fillStyle = '#fff8d6';
        ctx.fillRect(sx, sy, 2, 2);
      }
    });
    for (let dy = -26; dy <= 26; dy++) {
      const w1 = Math.round(Math.sqrt(26 * 26 - dy * dy));
      ctx.fillStyle = '#ffe58a';
      ctx.fillRect(160 - w1, 118 + dy, w1 * 2, 1);
      if (Math.abs(dy) <= 19) {
        const w2 = Math.round(Math.sqrt(19 * 19 - dy * dy));
        ctx.fillStyle = '#fff9d6';
        ctx.fillRect(160 - w2, 118 + dy, w2 * 2, 1);
      }
    }
    ctx.fillStyle = '#2d2042';
    for (let x = 0; x < 320; x += 4) {
      const h =
        28 + Math.round(Math.sin(x * 0.03) * 14 + Math.cos(x * 0.07) * 8);
      ctx.fillRect(x, 152 - h, 4, h);
    }
    ctx.fillStyle = '#235c35';
    ctx.fillRect(0, 148, 320, 92);
    ctx.fillStyle = '#358744';
    ctx.fillRect(0, 152, 320, 12);
    ctx.fillStyle = '#52b34d';
    ctx.fillRect(0, 152, 320, 3);

    const TITLE_SHOWCASE = [
      'charizard',
      'gyarados',
      'blastoise',
      'venusaur',
      'pikachu',
      'gengar',
      'alakazam',
      'dragonite',
      'nidoking',
      'arcanine',
      'lapras',
      'mewtwo',
    ];
    const cycleT =
      Math.max(0, game.time || 0) / 2.8 + (game.titleShowcaseOffset || 0);
    const sIdx =
      ((Math.floor(cycleT) % TITLE_SHOWCASE.length) + TITLE_SHOWCASE.length) %
      TITLE_SHOWCASE.length;
    const fracT = cycleT - Math.floor(cycleT);
    const slideX =
      fracT < 0.14
        ? Math.round((1 - fracT / 0.14) * 70)
        : fracT > 0.88
          ? -Math.round(((fracT - 0.88) / 0.12) * 70)
          : 0;
    const bobC = Math.round(Math.sin(game.time * 4.5) * 2);
    const featuredId = TITLE_SHOWCASE[sIdx];
    const spMeta = GameData.SPECIES[featuredId] || {
      num: 0,
      name: featuredId.toUpperCase(),
    };

    // Iconic Title Composition: Red standing on the left + Cycling 80x80 Kanto Pokémon on the right!
    ctx.fillStyle = 'rgba(18,22,44,0.34)';
    ctx.fillRect(46, 178, 66, 8);
    ctx.fillRect(160 + slideX, 178, 86, 8);

    // Draw Red portrait standing proudly on the left
    const redPort = Sprites.getPortrait('red');
    if (redPort) ctx.drawImage(redPort, 42, 102, 72, 82);

    // Featured 80x80 cycling Kanto Pokémon
    ctx.drawImage(
      PokemonArt.getBattleSprite(featuredId, false, game.time),
      164 + slideX,
      102 + bobC,
      80,
      80,
    );
    Pixel.drawText(
      ctx,
      '#' + String(spMeta.num).padStart(3, '0') + ' ' + spMeta.name,
      162,
      183,
      '#fff3b0',
      1,
      '#181436',
    );

    if (game.titleLegendBurst > 0) {
      Pixel.drawText(ctx, 'KANTO LEGEND!', 118, 82, '#ffe066', 1, '#181436');
    }

    // Bold Pokémon Red Logo
    Pixel.drawText(ctx, 'POKéMON', 78, 18, '#ffd93b', 4, '#1e2a5c');
    Pixel.drawBox(ctx, 96, 54, 128, 20, {
      bg: '#c9323b',
      borderOuter: '#1c1218',
      borderMid: '#f5a642',
      borderLight: '#ffe28a',
      accent: '#ffffff',
    });
    Pixel.drawText(ctx, 'RED VERSION', 128, 61, '#ffffff', 1, '#5c1419');

    if (game.titleSparkle) {
      for (let i = 0; i < 18; i++) {
        const cx = (i * 23 + Math.floor(game.time * 32)) % 316;
        const cy = (i * 19 + Math.floor(game.time * 44)) % 236;
        ctx.fillStyle = ['#ffe066', '#ff6680', '#66e0ff', '#8cff80'][i % 4];
        ctx.fillRect(cx, cy, 3, 3);
      }
      Pixel.drawText(
        ctx,
        'RETRO PIXEL MASTER!',
        104,
        80,
        '#ffe066',
        1,
        '#181436',
      );
    }

    // Blinking PRESS START bar
    Pixel.drawBox(ctx, 88, 199, 144, 28, {
      bg: '#151a2e',
      borderOuter: '#0a0d18',
      borderMid: '#526b96',
      borderLight: '#9ab3db',
      accent: '#e8545e',
    });
    const blink = Math.floor(game.time * 2.8) % 2 === 0;
    if (Art.dev) Pixel.drawText(ctx, 'DEV', 296, 6, '#ffe066', 1, '#181436');
    Pixel.drawText(
      ctx,
      'PRESS START',
      126,
      209,
      blink ? '#ffe066' : '#f5f7ff',
      1,
      '#0a0d18',
    );
  }

  function drawMainMenu() {
    // Classic crisp Pokémon Red framed Main Menu screen
    ctx.fillStyle = '#e8ecf4';
    ctx.fillRect(0, 0, 320, 240);
    // Subtle decorative top header band
    ctx.fillStyle = '#c9323b';
    ctx.fillRect(0, 0, 320, 26);
    ctx.fillStyle = '#8a1e26';
    ctx.fillRect(0, 26, 320, 3);
    Pixel.drawText(ctx, 'POKéMON RED VERSION', 14, 9, '#ffe58a', 1, '#4a0f14');

    const items = game.hasSave
      ? ['CONTINUE', 'NEW GAME', 'OPTION']
      : ['NEW GAME', 'OPTION'];
    const boxH = 22 + items.length * 24;
    Pixel.drawBox(ctx, 16, 40, 146, boxH, {
      bg: '#ffffff',
      borderOuter: '#181a24',
      borderMid: '#4a5568',
      borderLight: '#cbd5e0',
      accent: '#c9323b',
    });
    items.forEach((label, i) => {
      const sel = i === game.mainMenuIdx;
      const y = 53 + i * 24;
      if (sel) {
        ctx.fillStyle = '#f2e8ff';
        ctx.fillRect(24, y - 4, 130, 17);
      }
      Pixel.drawText(
        ctx,
        (sel ? '> ' : '  ') + label,
        30,
        y,
        sel ? '#5a2ca0' : '#181a24',
        1,
      );
    });

    // If a save exists, draw a neat Save File Summary card on the right!
    if (game.hasSave && game.saveMeta) {
      const sm = game.saveMeta;
      Pixel.drawBox(ctx, 170, 40, 134, 126, {
        bg: '#ffffff',
        borderOuter: '#181a24',
        borderMid: '#4a5568',
        borderLight: '#cbd5e0',
        accent: '#3b5ba5',
      });
      Pixel.drawText(ctx, 'TRAINER CARD', 184, 50, '#3b5ba5', 1);
      ctx.fillStyle = '#d9e1f0';
      ctx.fillRect(180, 62, 114, 1);
      Pixel.drawText(ctx, 'PLAYER  ' + sm.name, 182, 70, '#181a24', 1);
      Pixel.drawText(
        ctx,
        'BADGES  ' + sm.badges + ' / 8',
        182,
        86,
        '#181a24',
        1,
      );
      Pixel.drawText(
        ctx,
        'POKéDEX ' + sm.dexCaught + ' CAUGHT',
        182,
        102,
        '#181a24',
        1,
      );
      // Mini party icons
      sm.party.forEach((pid, idx) => {
        const sp = PokemonArt.getSprite(pid, false);
        if (sp) ctx.drawImage(sp, 178 + idx * 19, 124, 24, 24);
      });
    } else {
      // Friendly Starter Preview box when starting fresh
      Pixel.drawBox(ctx, 170, 40, 134, 116, {
        bg: '#ffffff',
        borderOuter: '#181a24',
        borderMid: '#4a5568',
        borderLight: '#cbd5e0',
        accent: '#c9323b',
      });
      Pixel.drawText(ctx, 'KANTO AWAITS!', 190, 52, '#c9323b', 1);
      ctx.drawImage(PokemonArt.getSprite('charmander', false), 206, 68, 64, 64);
      Pixel.drawText(ctx, 'ALL 151 POKéMON', 188, 138, '#4a5568', 1);
    }

    // Footer control hint
    Pixel.drawBox(ctx, 16, 198, 288, 28, {
      bg: '#ffffff',
      borderOuter: '#181a24',
      borderMid: '#4a5568',
      borderLight: '#cbd5e0',
      accent: '#5a2ca0',
    });
    Pixel.drawText(
      ctx,
      'D-PAD: SELECT   A: CONFIRM   B: TITLE',
      30,
      208,
      '#2d3748',
      1,
    );
  }

  const JUKEBOX_TRACKS = [
    ['intro', 'OPENING MOVIE'],
    ['yellow_intro', 'OPENING (YELLOW)'],
    ['red_title', 'TITLE SCREEN'],
    ['title', 'HEROES TONIGHT'],
    ['town', 'PALLET TOWN'],
    ['route', 'ROUTE 1'],
    ['route3', 'ROUTE 3'],
    ['route11', 'ROUTE 11'],
    ['route24', 'ROUTE 24'],
    ['forest', 'VIRIDIAN FOREST'],
    ['city', 'VIRIDIAN CITY'],
    ['cerulean_city', 'CERULEAN CITY'],
    ['vermilion_city', 'VERMILION CITY'],
    ['celadon_city', 'CELADON CITY'],
    ['cinnabar_island', 'CINNABAR ISLAND'],
    ['lavender', 'LAVENDER TOWN'],
    ['pokemon_center', 'POKéMON CENTER'],
    ['lab', "OAK'S LAB"],
    ['professor_oak', 'PROFESSOR OAK'],
    ['hurry_along', 'HURRY ALONG'],
    ['gym', 'POKéMON GYM'],
    ['cave', 'MT. MOON'],
    ['ss_anne', 'S.S. ANNE'],
    ['bike', 'BICYCLE'],
    ['surf', 'SURF'],
    ['game_corner', 'GAME CORNER'],
    ['rocket_hideout', 'ROCKET HIDEOUT'],
    ['silph_co', 'SILPH CO.'],
    ['pokemon_tower', 'POKéMON TOWER'],
    ['pokemon_mansion', 'POKéMON MANSION'],
    ['victory_road', 'VICTORY ROAD'],
    ['hall_of_fame', 'HALL OF FAME'],
    ['ending', 'ENDING THEME'],
    ['battle', 'WILD BATTLE'],
    ['trainer_battle', 'TRAINER BATTLE'],
    ['e4_battle', 'GYM LEADER / ELITE 4'],
    ['champion_battle', 'FINAL BATTLE'],
    ['rival_appears', 'RIVAL APPEARS!'],
    ['trainer_boy', 'TRAINER APPEARS (BOY)'],
    ['trainer_girl', 'TRAINER APPEARS (GIRL)'],
    ['trainer_badguy', 'TRAINER APPEARS (BAD GUY)'],
    ['trainer_rocket_duo', 'ROCKET DUO APPEARS'],
    ['victory_wild', 'VICTORY! (WILD)'],
    ['victory_trainer', 'VICTORY! (TRAINER)'],
    ['victory_gym', 'VICTORY! (GYM LEADER)'],
    ['jingle_obtained', 'POKéMON OBTAINED!'],
    ['jingle_levelup', 'LEVEL UP!'],
    ['jingle_item', 'ITEM OBTAINED!'],
    ['jingle_healed', 'POKéMON HEALED'],
    ['jingle_caught', 'POKéMON CAUGHT!'],
    ['jingle_traded', 'TRADED POKéMON'],
    ['jingle_oak_eval', "OAK'S EVALUATION"],
    ['jigglypuff_song', "JIGGLYPUFF'S SONG"],
    ['poke_flute', 'POKé FLUTE'],
    ['evolution', 'EVOLUTION'],
    ['unused_song', 'UNUSED SONG'],
    ['printer_menu', 'PRINTER MENU'],
    ['pikachu_beach', "PIKACHU'S BEACH"],
  ];

  const HM_MOVE_IDS = ['cut', 'fly', 'surf', 'strength', 'flash'];
  function moveName(id) {
    return (
      (GameData.MOVES[id] && GameData.MOVES[id].name) ||
      String(id).toUpperCase()
    );
  }

  // Classic "trying to learn" flow when a POKéMON already knows 4 moves.
  function startForgetFlow(mon, moveId, opts) {
    opts = opts || {};
    const nm = moveName(moveId);
    const done = (learned) => {
      if (learned && opts.consumeItem) game.consumeItem(opts.consumeItem);
      if (opts.onDone) opts.onDone(learned);
    };
    const askAbandon = () => {
      openDialog(['Abandon learning ' + nm + '?'], () => {
        game.curDialog = 'Abandon learning ' + nm + '?';
        game.dialogChars = 999;
        game.choice = {
          options: ['YES', 'NO'],
          idx: 0,
          onPick: (i) => {
            if (i === 0)
              openDialog([mon.name + ' did not learn ' + nm + '!'], () =>
                done(false),
              );
            else askDelete();
          },
        };
      });
    };
    const askDelete = () => {
      openDialog(['Delete an older move to make room for ' + nm + '?'], () => {
        game.curDialog = 'Delete an older move to make room for ' + nm + '?';
        game.dialogChars = 999;
        game.choice = {
          options: ['YES', 'NO'],
          idx: 0,
          onPick: (i) => {
            if (i === 1) {
              askAbandon();
              return;
            }
            game.forget = { mon, moveId, idx: 0, msg: '', askAbandon };
            game.mode = 'forget_move';
          },
        };
      });
    };
    game.forgetDone = done;
    openDialog(
      [
        mon.name + ' is trying to learn ' + nm + '!',
        'But, ' + mon.name + " can't learn more than 4 moves!",
      ],
      askDelete,
    );
  }

  function finishForget(slot) {
    const f = game.forget;
    const mon = f.mon;
    const nm = moveName(f.moveId);
    if (slot < 0) {
      game.forget = null;
      game.mode = 'overworld';
      f.askAbandon();
      return;
    }
    const oldId = mon.moves[slot].id;
    if (HM_MOVE_IDS.includes(oldId)) {
      GameAudio.sfx('bump');
      f.msg = "HM moves can't be deleted!";
      return;
    }
    const mv = GameData.MOVES[f.moveId];
    mon.moves[slot] = { id: f.moveId, pp: mv.pp, maxPp: mv.pp };
    game.forget = null;
    game.mode = 'overworld';
    GameAudio.sfx('levelup');
    openDialog(
      [
        '1, 2 and... Poof!',
        mon.name + ' forgot ' + moveName(oldId) + '!',
        'And...',
        mon.name + ' learned ' + nm + '!',
      ],
      () => {
        const d = game.forgetDone;
        game.forgetDone = null;
        if (d) d(true);
      },
    );
  }

  function drawForgetMove() {
    drawOverworld();
    const f = game.forget;
    if (!f) return;
    Pixel.drawBox(ctx, 8, 40, 190, 92, { bg: '#f7f5eb', accent: '#3b7dd8' });
    f.mon.moves.forEach((slot, i) => {
      const y = 50 + i * 19;
      if (i === f.idx) Pixel.drawText(ctx, '>', 16, y, '#c92831', 1);
      Pixel.drawText(
        ctx,
        moveName(slot.id),
        28,
        y,
        i === f.idx ? '#2255a8' : '#1e2438',
        1,
      );
      if (HM_MOVE_IDS.includes(slot.id))
        Pixel.drawText(ctx, 'HM', 160, y, '#b7791f', 1);
    });
    Pixel.drawBox(ctx, 204, 40, 108, 92, { bg: '#f7f5eb', accent: '#4c638c' });
    const sel = f.mon.moves[f.idx];
    const sm = GameData.MOVES[sel.id] || { type: 'NORMAL', power: 0 };
    Pixel.drawText(ctx, 'NEW:', 212, 50, '#4c566a', 1);
    Pixel.drawText(ctx, moveName(f.moveId), 212, 62, '#2255a8', 1);
    Pixel.drawTypeBadge(ctx, sm.type, 212, 78, 60);
    Pixel.drawText(ctx, 'POW ' + (sm.power || '-'), 212, 100, '#1e2438', 1);
    Pixel.drawText(
      ctx,
      'PP ' + sel.pp + '/' + sel.maxPp,
      212,
      114,
      '#1e2438',
      1,
    );
    Pixel.drawBox(ctx, 8, 176, 304, 56, { bg: '#f7f5eb', accent: '#3b7dd8' });
    Pixel.drawText(
      ctx,
      f.msg || 'Which move should be forgotten?',
      18,
      188,
      f.msg ? '#c53030' : '#1e2438',
      1,
    );
    Pixel.drawText(ctx, 'A: FORGET   B: CANCEL', 18, 208, '#4c566a', 1);
  }

  function canLearnTM(mon, moveId) {
    // Real Gen 1 TM/HM compatibility (pret/pokered data/pokemon/base_stats tmhm lists)
    if (GameData.canLearnTMHM) return GameData.canLearnTMHM(mon.id, moveId);
    const sp = GameData.SPECIES[mon.id];
    return !!sp && (sp.learnset || []).some((en) => en[1] === moveId);
  }

  function drawOptions() {
    ctx.fillStyle = '#e8ecf4';
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = '#4c2a85';
    ctx.fillRect(0, 0, 320, 22);
    ctx.fillStyle = '#2d1654';
    ctx.fillRect(0, 22, 320, 2);
    Pixel.drawText(ctx, 'OPTION', 14, 7, '#ffe58a', 1, '#1e0e38');
    Pixel.drawText(ctx, 'L/R: CHANGE  B: BACK', 174, 7, '#d8c8ff', 1);

    const artChoices = Art.shows.map(([, name]) => name);
    const artNow = Art.shows.find(([id]) => id === Art.show)[1];
    const rows = [
      {
        label: 'TEXT SPEED',
        choices: ['SLOW', 'NORMAL', 'FAST'],
        val: options.textSpeed,
      },
      {
        label: 'BATTLE SCENE',
        choices: ['ON', 'OFF'],
        val: options.battleAnim ? 'ON' : 'OFF',
      },
      {
        label: 'SOUND',
        choices: ['ON', 'MUTE'],
        val: options.muted ? 'MUTE' : 'ON',
      },
      {
        label: 'GB FRAME',
        choices: ['AUTO', 'ON', 'OFF'],
        val: options.frameMode.toUpperCase(),
      },
      {
        label: 'DAY TINT',
        choices: ['OFF', 'SUBTLE', 'FULL'],
        val: (options.dayTint || 'subtle').toUpperCase(),
      },
      ...(Art.dev
        ? [
            {
              label: 'ART',
              choices: artChoices.length > 3 ? [artNow] : artChoices,
              val: artNow,
            },
            { label: 'SPRITES', choices: ['A: LOOK THROUGH THE ART'], val: '' },
          ]
        : []),
      { label: 'JUKEBOX', choices: ['A: OPEN SOUND TEST'], val: '' },
    ];

    // Two more rows in dev mode, so they sit closer together.
    const [top, step, high, pad] = Art.dev ? [26, 23, 21, 7] : [27, 30, 27, 10];
    rows.forEach((r, idx) => {
      const y = top + idx * step;
      const sel = game.optIdx === idx;
      Pixel.drawBox(ctx, 12, y, 296, high, {
        bg: sel ? '#faf5ff' : '#ffffff',
        borderOuter: sel ? '#4c2a85' : '#181a24',
        borderMid: sel ? '#7c4dff' : '#4a5568',
        borderLight: '#cbd5e0',
        accent: '#7c4dff',
      });
      Pixel.drawText(
        ctx,
        (sel ? '> ' : '  ') + r.label,
        20,
        y + pad,
        sel ? '#4c2a85' : '#181a24',
        1,
      );
      r.choices.forEach((c, ci) => {
        const cx = 128 + ci * 62;
        const active = c === r.val;
        if (active) {
          ctx.fillStyle = '#4c2a85';
          ctx.fillRect(cx - 4, y + pad - 3, c.length * 6 + 8, 13);
        }
        Pixel.drawText(ctx, c, cx, y + pad, active ? '#ffe58a' : '#718096', 1);
      });
    });

    const backSel = game.optIdx === rows.length;
    Pixel.drawBox(ctx, 110, Art.dev ? 213 : 210, 100, Art.dev ? 22 : 24, {
      bg: backSel ? '#4c2a85' : '#ffffff',
      borderOuter: '#181a24',
      borderMid: '#7c4dff',
      borderLight: '#cbd5e0',
      accent: '#ffe58a',
    });
    Pixel.drawText(
      ctx,
      (backSel ? '> ' : '  ') + 'DONE',
      142,
      Art.dev ? 220 : 218,
      backSel ? '#ffe58a' : '#181a24',
      1,
    );
  }

  function drawJukebox() {
    ctx.fillStyle = '#1a1230';
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = '#4c2a85';
    ctx.fillRect(0, 0, 320, 22);
    Pixel.drawText(ctx, 'JUKEBOX  SOUND TEST', 12, 7, '#ffe58a', 1, '#1e0e38');
    Pixel.drawText(ctx, 'A: PLAY  B: BACK', 214, 7, '#d8c8ff', 1);
    const n = JUKEBOX_TRACKS.length;
    const pageSize = 16;
    const page = Math.floor(game.jukeIdx / pageSize);
    const start = page * pageSize;
    const slice = JUKEBOX_TRACKS.slice(start, start + pageSize);
    const half = Math.ceil(slice.length / 2);
    slice.forEach((tr, k) => {
      const i = start + k;
      const col = k < half ? 0 : 1;
      const row = k < half ? k : k - half;
      const x = 12 + col * 152;
      const y = 30 + row * 22;
      const sel = i === game.jukeIdx;
      const playing = game.jukePlaying === tr[0];
      Pixel.drawBox(ctx, x, y, 144, 20, {
        bg: sel ? '#faf5ff' : '#ffffff',
        borderOuter: sel ? '#4c2a85' : '#181a24',
        borderMid: sel ? '#7c4dff' : '#4a5568',
        borderLight: '#cbd5e0',
        accent: '#7c4dff',
      });
      Pixel.drawText(
        ctx,
        (sel ? '> ' : '  ') + tr[1].slice(0, 17),
        x + 6,
        y + 6,
        sel ? '#4c2a85' : '#181a24',
        1,
      );
      if (playing) {
        const h = 3 + Math.round(Math.abs(Math.sin(game.time * 9 + k)) * 7);
        ctx.fillStyle = '#e8545e';
        ctx.fillRect(x + 128, y + 15 - h, 3, h);
        ctx.fillRect(x + 133, y + 15 - (10 - h + 3), 3, 10 - h + 3);
      }
    });
    Pixel.drawText(
      ctx,
      'PAGE ' + (page + 1) + '/' + Math.ceil(n / pageSize),
      268,
      222,
      '#d8c8ff',
      1,
    );
    Pixel.drawText(
      ctx,
      game.jukeSurfEgg && game.jukePlaying === 'surf'
        ? 'HIDDEN: THE SEA REMEMBERS...'
        : game.jukePlaying === 'mew_lullaby'
          ? "HIDDEN TRACK: MEW'S LULLABY"
          : game.jukePlaying
            ? 'NOW PLAYING: ' +
              (JUKEBOX_TRACKS.find((t) => t[0] === game.jukePlaying) || [
                '',
                '',
              ])[1].slice(0, 22)
            : 'PICK A TRACK',
      12,
      222,
      '#ffe58a',
      1,
    );
  }

  function startPikachuBeach() {
    game.beach = {
      t: 0,
      h: 0,
      vy: 0,
      x: 44,
      speed: 92,
      spawn: 0.8,
      obstacles: [],
      score: 0,
      lives: 3,
      alive: true,
      overT: 0,
      inv: 0,
      best: Math.max(game.flags.beachHigh || 0, 0),
    };
    game.mode = 'beach';
    GameAudio.playMusic('pikachu_beach');
  }

  function updateBeach(dt) {
    const b = game.beach;
    if (!b) return;
    b.t += dt;
    if (b.t < 0.6) return;
    if (!b.alive) {
      b.overT += dt;
      return;
    }
    if (b.inv > 0) b.inv = Math.max(0, b.inv - dt);
    b.speed += dt * 3.5;
    if (b.h > 0 || b.vy > 0) {
      b.h += b.vy * dt;
      b.vy -= 760 * dt;
      if (b.h <= 0) {
        b.h = 0;
        b.vy = 0;
      }
    }
    b.spawn -= dt;
    if (b.spawn <= 0) {
      const kind = Math.random() < 0.5 ? 'ball' : 'rock';
      b.obstacles.push({
        x: 336,
        kind,
        w: kind === 'ball' ? 16 : 13,
        h: kind === 'ball' ? 14 : 16,
      });
      b.spawn = Math.max(0.55, 1.05 - b.speed * 0.0022) + Math.random() * 0.35;
    }
    for (const o of b.obstacles) o.x -= b.speed * dt;
    b.obstacles = b.obstacles.filter((o) => o.x > 10);
    if (b.inv <= 0) {
      for (const o of b.obstacles) {
        if (Math.abs(o.x - b.x) < o.w * 0.5 + 7 && b.h < o.h + 3) {
          o.x = -99;
          b.lives -= 1;
          b.inv = 0.9;
          GameAudio.sfx('bump');
          if (b.lives <= 0) {
            b.alive = false;
            b.best = Math.max(b.best, b.score);
            game.flags.beachHigh = b.best;
          }
          break;
        }
      }
      b.obstacles = b.obstacles.filter((o) => o.x > 10 || o.x === -99);
    }
    b.score += dt * 10;
  }

  function drawBeach() {
    const b = game.beach || { t: 0, h: 0, x: 44, obstacles: [], score: 0, lives: 3, alive: true, inv: 0 };
    ctx.fillStyle = '#7ec8f8';
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = '#3a9ad9';
    ctx.fillRect(0, 118, 320, 70);
    ctx.fillStyle = '#8fe3ff';
    for (let i = 0; i < 9; i++) {
      const wx = ((i * 47 + Math.round(b.t * 26)) % 360) - 20;
      ctx.fillRect(wx, 126 + (i % 3) * 16, 26, 3);
    }
    ctx.fillStyle = '#ffe58a';
    ctx.fillRect(278, 46, 24, 24);
    ctx.fillStyle = '#fff3b8';
    ctx.fillRect(282, 50, 12, 12);
    ctx.fillStyle = '#f6d98d';
    ctx.fillRect(0, 186, 320, 54);
    ctx.fillStyle = '#e8c06a';
    ctx.fillRect(0, 215, 320, 25);
    for (const o of b.obstacles) {
      const gy = 200 - o.h;
      if (o.kind === 'ball') {
        ctx.fillStyle = '#e8545e';
        ctx.fillRect(o.x - 7, gy, 14, 14);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(o.x - 7, gy + 5, 14, 4);
      } else {
        ctx.fillStyle = '#6b7280';
        ctx.fillRect(o.x - 6, gy, 12, 16);
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(o.x - 4, gy + 2, 5, 5);
      }
    }
    const py = 200 - b.h;
    if (b.inv <= 0 || Math.floor(b.inv * 14) % 2 === 0) {
      ctx.fillStyle = '#ffd23f';
      ctx.fillRect(b.x - 9, py - 20, 18, 20);
      ctx.fillRect(b.x - 9, py - 28, 5, 9);
      ctx.fillRect(b.x + 4, py - 28, 5, 9);
      ctx.fillStyle = '#181a24';
      ctx.fillRect(b.x - 9, py - 28, 5, 4);
      ctx.fillRect(b.x + 4, py - 28, 5, 4);
      ctx.fillRect(b.x - 5, py - 14, 2, 3);
      ctx.fillRect(b.x + 3, py - 14, 2, 3);
      ctx.fillStyle = '#e8545e';
      ctx.fillRect(b.x - 9, py - 10, 3, 3);
      ctx.fillRect(b.x + 6, py - 10, 3, 3);
      ctx.fillStyle = '#b07818';
      ctx.fillRect(b.x + 8, py - 6, 8, 3);
      ctx.fillRect(b.x - 10, py, 6, 3);
      ctx.fillRect(b.x + 4, py, 6, 3);
    }
    Pixel.drawText(ctx, "PIKACHU'S BEACH", 12, 8, '#1e0e38', 1, '#ffe58a');
    Pixel.drawText(ctx, 'SCORE ' + Math.floor(b.score), 212, 8, '#1e0e38', 1, '#ffe58a');
    Pixel.drawText(ctx, 'LIVES ' + b.lives, 212, 20, '#1e0e38', 1, '#ffe58a');
    if (b.alive) {
      Pixel.drawText(ctx, 'A/SPACE: JUMP   B: LEAVE', 12, 224, '#1e0e38', 1, '#fff7cc');
    } else {
      Pixel.drawText(ctx, 'WIPEOUT! SCORE ' + Math.floor(b.score) + '  BEST ' + Math.floor(b.best), 42, 102, '#ffffff', 1, '#1e0e38');
      Pixel.drawText(ctx, 'A: SURF AGAIN   B: LEAVE', 62, 122, '#ffffff', 1, '#1e0e38');
    }
  }

  function drawPrinter() {
    ctx.fillStyle = '#e9e2d0';
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = '#4c2a85';
    ctx.fillRect(0, 0, 320, 22);
    Pixel.drawText(ctx, 'GAME BOY PRINTER', 12, 7, '#ffe58a', 1, '#1e0e38');
    Pixel.drawText(ctx, 'A: PRINT  B: BACK', 196, 7, '#d8c8ff', 1);
    const opts = ['POKéDEX DATA', 'PARTY DATA', 'BOX DATA', 'EXIT'];
    opts.forEach((t, i) => {
      const y = 42 + i * 20;
      const sel = i === game.printerIdx;
      Pixel.drawText(ctx, (sel ? '> ' : '  ') + t, 16, y, sel ? '#4c2a85' : '#181a24', 1);
    });
    Pixel.drawBox(ctx, 158, 34, 148, 158, {
      bg: '#ffffff',
      borderOuter: '#181a24',
      borderMid: '#8a94a6',
      borderLight: '#e2e8f0',
      accent: '#4c2a85',
    });
    const caught = Object.keys(game.dexCaught || {}).length;
    const seen = Object.keys(game.dexSeen || {}).length;
    Pixel.drawText(ctx, 'POKéMON REPORT', 172, 44, '#181a24', 1);
    Pixel.drawText(ctx, 'SEEN: ' + seen, 172, 62, '#181a24', 1);
    Pixel.drawText(ctx, 'CAUGHT: ' + caught, 172, 76, '#181a24', 1);
    Pixel.drawText(ctx, 'PARTY: ' + (game.party || []).length + '/6', 172, 90, '#181a24', 1);
    Pixel.drawText(ctx, 'BADGES: ' + (game.badges || []).length, 172, 104, '#181a24', 1);
    const px = 198;
    const py = 128;
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(px, py, 28, 26);
    ctx.fillRect(px + 1, py - 12, 8, 14);
    ctx.fillRect(px + 19, py - 12, 8, 14);
    ctx.fillStyle = '#181a24';
    ctx.fillRect(px + 1, py - 12, 8, 6);
    ctx.fillRect(px + 19, py - 12, 8, 6);
    ctx.fillRect(px + 7, py + 8, 3, 4);
    ctx.fillRect(px + 18, py + 8, 3, 4);
    ctx.fillStyle = '#e8545e';
    ctx.fillRect(px, py + 14, 5, 5);
    ctx.fillRect(px + 23, py + 14, 5, 5);
    const msg = game.printerMsg;
    if (msg) {
      Pixel.drawText(ctx, msg, 168, 164, game.printerFlash > 0 ? '#2f855a' : '#4a5568', 1);
      if (game.printerFlash > 0) {
        Pixel.drawText(
          ctx,
          Math.floor(game.printerFlash * 12) % 2 ? 'PRINTING...' : '',
          168,
          176,
          '#2f855a',
          1,
        );
      }
    } else {
      Pixel.drawText(ctx, 'SELECT DATA TO PRINT', 166, 170, '#4a5568', 1);
    }
    Pixel.drawText(ctx, 'GAME BOY PRINTER IS READY!', 16, 224, '#4a5568', 1);
  }

  function drawIntro() {
    // Soft studio gradient backdrop with subtle floating bokeh & spotlight ellipse
    ctx.fillStyle = "#d6e2f5"; ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = "#e4ecf9"; ctx.fillRect(0, 0, 320, 118);
    ctx.fillStyle = "#eef4fc"; ctx.fillRect(0, 0, 320, 62);
    ctx.fillStyle = "#c0d2eb"; ctx.fillRect(0, 126, 320, 50);
    // Subtle studio sparkles
    for (let i = 0; i < 10; i++) {
      const sx = (i * 37 + Math.floor(game.time * 6)) % 320;
      const sy = 16 + ((i * 23) % 92);
      ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fillRect(sx, sy, 2, 2);
    }
    // Elliptical spotlight pad under character
    for (let dy = -12; dy <= 12; dy++) {
      const w = Math.round(62 * Math.sqrt(1 - (dy * dy) / 148));
      ctx.fillStyle = "#9cb4d6"; ctx.fillRect(160 - w, 146 + dy + 2, w * 2, 1);
      ctx.fillStyle = "#b5c9e6"; ctx.fillRect(160 - w + 3, 146 + dy, Math.max(0, w * 2 - 6), 1);
    }
    if (game.introStep === 0) {
      ctx.drawImage(Sprites.getPortrait("oak"), 120, 48, 80, 94);
    } else if (game.introStep === 1) {
      ctx.drawImage(Sprites.getPortrait("oak"), 72, 50, 80, 94);
      const bob = Math.round(Math.sin(game.time * 5) * 2);
      ctx.drawImage(PokemonArt.getSprite("nidorino", false), 166, 62 + bob, 80, 80);
    } else if (game.introStep === 2) {
      ctx.drawImage(Sprites.getPortrait("red"), 120, 48, 80, 94);
    } else {
      ctx.drawImage(Sprites.getPortrait("blue"), 120, 48, 80, 94);
    }
    drawDialogAndChoice();
  }

  function drawOverworld() {
    const mapTheme = Tiles.themeFor(game.mapId);
    let map = currentMap();
    if (!map || !map.grid || !map.grid.length) {
      // Guard: an unknown map id (bad save, stale fly target) must not crash the render loop.
      game.mapId = "pallet_town";
      map = currentMap();
      if (!map || !map.grid) return;
    }
    const mw = map.grid[0].length * 16;
    const mh = map.grid.length * 16;

    const frac = game.moving ? Math.min(1, game.moveT / game.moveDur) : 0;
    const pwx = (game.moveFromX + (game.moveToX - game.moveFromX) * frac) * 16;
    const pwy = (game.moveFromY + (game.moveToY - game.moveFromY) * frac) * 16;
    const jumpArc = game.jumping ? -Math.round(Math.sin(frac * Math.PI) * 12) : 0;

    let camX = Math.round(pwx + 8 - 160);
    let camY = Math.round(pwy + 8 - 120);
    if (mw <= 320) camX = -Math.floor((320 - mw) / 2);
    else camX = Math.max(0, Math.min(mw - 320, camX));
    if (mh <= 240) camY = -Math.floor((240 - mh) / 2);
    else camY = Math.max(0, Math.min(mh - 240, camY));

    ctx.fillStyle = "#111522";
    ctx.fillRect(0, 0, 320, 240);

    const animFrame = Math.floor(game.time * 2.2);

    for (let ty = 0; ty < map.grid.length; ty++) {
      const sy = ty * 16 - camY;
      if (sy < -16 || sy > 240) continue;
      for (let tx = 0; tx < map.grid[0].length; tx++) {
        const sx = tx * 16 - camX;
        if (sx < -16 || sx > 320) continue;
        const ch = getTileAt(map, tx, ty);
        ctx.drawImage(Tiles.get(ch, animFrame, tx, ty, mapTheme), sx, sy);
        // Subtle rippling water highlight shimmer
        if (ch === "~" && ((tx * 7 + ty * 13 + Math.floor(game.time * 3)) % 9 === 0)) {
          ctx.fillStyle = "rgba(220,248,255,0.55)";
          ctx.fillRect(sx + 3 + ((tx * 3) % 6), sy + 5 + ((ty * 5) % 6), 5, 1);
        }
        // Subtle twinkling sparkle on item balls!
        if (ch === "i") {
          const spk = Math.floor(game.time * 5 + tx + ty) % 8;
          if (spk === 0 || spk === 1) {
            ctx.fillStyle = "#fff8b8";
            ctx.fillRect(sx + 11, sy + 2, 2, 2);
            if (spk === 0) { ctx.fillStyle = "#ffffff"; ctx.fillRect(sx + 10, sy + 3, 4, 1); ctx.fillRect(sx + 11, sy + 1, 1, 4); }
          }
        }
      }
    }

    // Subtle golden speed sparkles when biking on Cycling Road
    if (game.moving && game.flags.ridingBike && mapTheme === "route_cycling") {
      for (let d = 0; d < 4; d++) {
        const dx = Math.round(game.moveFromX * 16 - camX + 4 + ((d * 4 + Math.floor(game.time * 28)) % 9));
        const dy = Math.round(game.moveFromY * 16 - camY + 10 + ((d * 3) % 5));
        ctx.fillStyle = d % 2 ? "#ffe866" : "#fff8cc";
        ctx.fillRect(dx, dy, 2, 2);
      }
    }
    // Subtle dust puffs when walking or biking!
    if (game.moving && !game.flags.surfing) {
      const dustAmt = game.flags.ridingBike ? 3 : 1;
      for (let d = 0; d < dustAmt; d++) {
        const dx = Math.round(game.moveFromX * 16 - camX + 6 + ((d * 5 + Math.floor(game.time * 20)) % 6));
        const dy = Math.round(game.moveFromY * 16 - camY + 12 - Math.floor(frac * 4));
        ctx.fillStyle = "rgba(235,226,200," + (0.55 * (1 - frac)).toFixed(2) + ")";
        ctx.fillRect(dx, dy, 3, 2);
      }
    }

    const entities = getActiveNpcs(map).map(n => ({
      y: n.y * 16,
      draw: () => {
        if (n.style === "snorlax") {
          ctx.drawImage(Sprites.getSnorlaxOverworld(Math.floor(game.time * 2) & 1), n.x * 16 - camX, (n.y - 1) * 16 - camY);
        } else if (n.style === "boulder") {
          ctx.drawImage(Sprites.getBoulderOverworld(), n.x * 16 - camX, n.y * 16 - camY);
        } else if (n.style === "bird_ice" || n.style === "bird_elec" || n.style === "bird_fire" || n.style === "mewtwo_ow") {
          ctx.drawImage(Sprites.getLegendaryOverworld(n.style, Math.floor(game.time * 3) & 1), n.x * 16 - 2 - camX, n.y * 16 - 4 - camY);
        } else {
          const nx = n.x * 16 - camX, ny = n.y * 16 - 4 - camY;
          ctx.drawImage(Sprites.getOverworld(n.style, n.dir || "down", 0), nx, ny);
          // Blink, at the original eyes: a drawing from the art pack has its own face.
          if ((n.dir || "down") === "down" && !Art.replaced("character_" + n.style, 16, 20, 3, 4) && ((Math.floor(game.time * 4 + n.x * 3 + n.y * 7) % 24) === 0)) {
            ctx.fillStyle = "#f2c29b";
            ctx.fillRect(nx + 5, ny + 7, 2, 1); ctx.fillRect(nx + 9, ny + 7, 2, 1);
          }
        }
      }
    }));
    entities.push({
      y: pwy,
      draw: () => {
        const st = game.moving ? game.stepPhase : 0;
        const pStyle = game.flags.surfing ? "red_surf" : (game.flags.ridingBike && !map.indoor) ? "red_bike" : "red";
        ctx.drawImage(Sprites.getOverworld(pStyle, game.pDir, st), Math.round(pwx - camX), Math.round(pwy - 4 + jumpArc - camY));
      }
    });
    entities.sort((a, b) => a.y - b.y);
    for (const e of entities) e.draw();

    // Hand-crafted pixel props in select Kanto locations
    if (game.mapId === "reds_house_2f") {
      // Blue-and-red Texas Rangers pennant on Red's bedroom wall!
      const px = 4 * 16 - camX + 2, py = 1 * 16 - camY + 2;
      ctx.fillStyle = "#141622"; ctx.fillRect(px - 1, py - 1, 16, 11);
      ctx.fillStyle = "#1c4da8"; ctx.fillRect(px, py, 14, 9);
      ctx.fillStyle = "#d92b3a"; ctx.fillRect(px, py, 3, 9);
      ctx.fillStyle = "#ffd94a"; ctx.fillRect(px, py, 14, 1); ctx.fillRect(px, py + 8, 14, 1);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(px + 5, py + 2, 5, 1); ctx.fillRect(px + 7, py + 2, 1, 5);
    } else if (game.mapId === "vermilion_dock") {
      // Classic Gen 1 mysterious white pickup truck parked by the S.S. Anne dock!
      const tx = 16 * 16 - camX, ty = 2 * 16 - camY;
      ctx.fillStyle = "#141622"; ctx.fillRect(tx - 1, ty + 2, 26, 13);
      ctx.fillStyle = "#e8edf5"; ctx.fillRect(tx, ty + 3, 24, 9);
      ctx.fillStyle = "#c4ccd9"; ctx.fillRect(tx, ty + 8, 24, 4);
      ctx.fillStyle = "#6cb4f0"; ctx.fillRect(tx + 14, ty + 4, 6, 4); // windshield
      ctx.fillStyle = "#ffe066"; ctx.fillRect(tx + 22, ty + 8, 2, 2); // headlight
      ctx.fillStyle = "#1c202c"; ctx.fillRect(tx + 3, ty + 11, 5, 4); ctx.fillRect(tx + 16, ty + 11, 5, 4);
      ctx.fillStyle = "#8c95a6"; ctx.fillRect(tx + 5, ty + 12, 2, 2); ctx.fillRect(tx + 18, ty + 12, 2, 2);
    } else if (game.mapId === "mt_moon_b2f") {
      // Mt. Moon Clefairy Dance at night (19:00-05:59)!
      const hr = new Date().getHours();
      if (hr >= 19 || hr < 6) {
        const cx = 10 * 16 - camX, cy = 8 * 16 - camY;
        for (let k = 0; k < 3; k++) {
          const ang = game.time * 2.2 + k * ((Math.PI * 2) / 3);
          const fx = Math.round(cx + Math.cos(ang) * 14);
          const fy = Math.round(cy + Math.sin(ang) * 9);
          ctx.fillStyle = "#ffb8d0"; ctx.fillRect(fx, fy, 6, 6);
          ctx.fillStyle = "#141622"; ctx.fillRect(fx + 1, fy + 2, 1, 1); ctx.fillRect(fx + 4, fy + 2, 1, 1);
        }
        if (Math.floor(game.time * 3) % 2 === 0) Pixel.drawText(ctx, "*", cx + 2, cy - 8, "#ffe066", 1);
      }
    }

    // Cosmetic Easter-egg overlays (harmless glitch shimmer, musical notes, ghost peek, pink sparkle)
    if (game.glitchFx > 0) {
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = i % 2 ? "rgba(220,240,255,0.45)" : "rgba(40,20,70,0.45)";
        ctx.fillRect((i * 47 + Math.floor(game.time * 90)) % 300, (i * 23) % 220, 18 + (i % 4) * 6, 5);
      }
    }
    if (game.musicFx > 0) {
      for (let i = 0; i < 6; i++) {
        const nx = 60 + i * 38 + Math.round(Math.sin(game.time * 5 + i) * 8);
        const ny = 120 - Math.floor(((3.0 - game.musicFx) * 32 + i * 12) % 90);
        Pixel.drawText(ctx, "o", nx, ny, i % 2 ? "#ff9ec4" : "#ffe066", 1);
      }
    }
    if (game.haunterFx > 0) {
      ctx.drawImage(PokemonArt.getSprite("haunter", false), 130, 56 + Math.round(Math.sin(game.time * 10) * 4), 60, 60);
    }
    if (game.mewFx > 0) {
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 ? "#ffb3d9" : "#ffffff";
        ctx.fillRect(110 + ((i * 29 + Math.floor(game.time * 40)) % 100), 60 + ((i * 17) % 60), 3, 3);
      }
    }

    // Exclamation alert bubble
    if (game.alertBubble) {
      const ax = game.alertBubble.x * 16 - camX + 2;
      const ay = game.alertBubble.y * 16 - camY - 18;
      Pixel.drawBox(ctx, ax, ay, 14, 15, { bg: "#ffffff", accent: "#e83b44" });
      Pixel.drawText(ctx, "!", ax + 5, ay + 4, "#e83b44", 1);
    }

    VFX.drawOverworld(ctx, camX, camY, map, game.time);
    if (!map.indoor && (options.dayTint || "subtle") !== "off") {
      const hr = new Date().getHours() + new Date().getMinutes() / 60;
      let tint = null;
      if (hr >= 5 && hr < 8) tint = [255, 196, 140];        // dawn
      else if (hr >= 17 && hr < 19.5) tint = [255, 150, 80]; // dusk
      else if (hr >= 19.5 || hr < 5) tint = [40, 56, 130];   // night
      if (tint) {
        const base = options.dayTint === "full" ? 0.34 : 0.14;
        ctx.fillStyle = "rgba(" + tint[0] + "," + tint[1] + "," + tint[2] + "," + base + ")";
        ctx.fillRect(0, 0, 320, 240);
        if ((hr >= 19.5 || hr < 5) && options.dayTint === "full") {
          ctx.fillStyle = "rgba(255,255,220,0.8)";
          for (let i = 0; i < 6; i++) ctx.fillRect((i * 53 + 17) % 316, (i * 29 + 9) % 60, 1, 1);
        }
      }
    }
    // Atmospheric touches: drifting clouds & butterflies outdoors, fog in Tower, drips in caves, warm lamp flicker indoors
    const mid = game.mapId || "";
    if (!map.indoor) {
      // Soft drifting cloud shadow
      const clX = ((Math.floor(game.time * 7) % 420) - 80);
      ctx.fillStyle = "rgba(18,28,52,0.06)";
      ctx.fillRect(clX, 28, 76, 18); ctx.fillRect(clX + 12, 20, 48, 8);
      // Fluttering pixel butterflies on routes & towns
      for (let b = 0; b < 2; b++) {
        const bx = Math.round(((game.time * (14 + b * 5) + b * 160) % 340) - 10);
        const by = Math.round(56 + b * 90 + Math.sin(game.time * 4 + b * 2) * 14);
        const wing = Math.floor(game.time * 10 + b) & 1;
        ctx.fillStyle = b === 0 ? "#ffe870" : "#ffffff";
        ctx.fillRect(bx, by, 2, 1);
        ctx.fillRect(bx + 1, by - (wing ? 1 : 0), 1, 2);
      }
    } else if (mid.includes("pokemon_tower")) {
      // Eerie drifting mist & flickering spirit candles
      const fx = Math.floor(game.time * 9) % 320;
      ctx.fillStyle = "rgba(185,155,245,0.11)";
      ctx.fillRect(0, 0, 320, 240);
      ctx.fillStyle = "rgba(210,185,255,0.14)";
      ctx.fillRect(fx - 120, 52, 140, 20); ctx.fillRect((fx + 140) % 320 - 80, 142, 120, 18);
    } else if (mid.includes("mt_moon") || mid.includes("rock_tunnel") || mid.includes("diglett") || mid.includes("seafoam") || mid.includes("victory_road") || mid.includes("cerulean_cave")) {
      // Subtle falling cave water drips!
      for (let dr = 0; dr < 3; dr++) {
        const dy = Math.floor((game.time * (48 + dr * 9) + dr * 71) % 210);
        const dx = 48 + dr * 104;
        ctx.fillStyle = "rgba(140,215,255,0.55)";
        ctx.fillRect(dx, dy, 1, 4);
      }
    } else if (mid.includes("cinnabar_gym") || mid.includes("reds_house") || mid.includes("mansion")) {
      // Subtle warm lamp/candle flicker
      const flick = 0.03 + 0.02 * Math.sin(game.time * 9);
      ctx.fillStyle = "rgba(255,210,120," + flick.toFixed(3) + ")";
      ctx.fillRect(0, 0, 320, 240);
    }
    if (map.dark && !game.flags.rockTunnelLit) {
      // Pitch-black Rock Tunnel darkness with small warm halo around player until HM05 FLASH!
      const pxS = Math.round(pwx - camX + 8), pyS = Math.round(pwy - camY + 8);
      const grad = ctx.createRadialGradient(pxS, pyS, 14, pxS, pyS, 44);
      grad.addColorStop(0, "rgba(6,8,16,0)");
      grad.addColorStop(1, "rgba(6,8,16,0.96)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 320, 240);
    }

    if (game.banner) {
      const bw = Pixel.measureText(game.banner.text, 1) + 20;
      Pixel.drawBox(ctx, 6, 6, bw, 20, { bg: "#1c2336", accent: "#ffe066" });
      Pixel.drawText(ctx, game.banner.text, 16, 13, "#f5f7ff", 1);
    }

    if (!game.curDialog && game.mode === "overworld") {
      const badgeOrder = [
        ["BOULDER", PokemonArt.getBoulderBadge],
        ["CASCADE", PokemonArt.getCascadeBadge],
        ["THUNDER", PokemonArt.getThunderBadge],
        ["RAINBOW", PokemonArt.getRainbowBadge],
        ["SOUL",    PokemonArt.getSoulBadge],
        ["MARSH",   PokemonArt.getMarshBadge],
        ["VOLCANO", PokemonArt.getVolcanoBadge],
        ["EARTH",   PokemonArt.getEarthBadge],
      ];
      let bx = 298;
      for (const [bName, fn] of badgeOrder) {
        if (game.badges.includes(bName)) {
          ctx.drawImage(fn(), bx, 6);
          bx -= 18;
        }
      }
    }

    if (game.mode === "menu") drawStartMenu();
    if (game.mode === "shop") drawMartShop();
    if (game.mode === "pc") drawPcStorage();
    drawDialogAndChoice();
  }

  function drawDialogAndChoice() {
    if (game.curDialog) {
      Pixel.drawBox(ctx, 6, 174, 308, 60, { bg: "#f7f5eb", accent: "#d95b5b" });
      const shown = game.curDialog.slice(0, Math.floor(game.dialogChars));
      const lines = Pixel.wrapText(shown, 47);
      lines.slice(0, 3).forEach((ln, i) => {
        Pixel.drawText(ctx, ln, 16, 184 + i * 14, "#1e2438", 1);
      });
      if (game.dialogChars >= game.curDialog.length && Math.floor(game.time * 4) % 2 === 0) {
        Pixel.drawText(ctx, ">", 296, 218, "#d93644", 1);
      }
    }
    if (game.choice) {
      const opts = game.choice.options;
      const h = opts.length * 16 + 14;
      const w = 96;
      const x = 216, y = 170 - h;
      Pixel.drawBox(ctx, x, y, w, h, { bg: "#f7f5eb", accent: "#3b7dd8" });
      opts.forEach((o, i) => {
        const oy = y + 8 + i * 16;
        if (game.choice.idx === i) Pixel.drawText(ctx, ">", x + 10, oy, "#d93644", 1);
        Pixel.drawText(ctx, o, x + 20, oy, "#1e2438", 1);
      });
    }
  }

  function drawStartMenu() {
    const curDx = Math.round(Math.sin(game.time * 8) * 1.5);
    const badgeOrder = [
      ["BOULDER", PokemonArt.getBoulderBadge],
      ["CASCADE", PokemonArt.getCascadeBadge],
      ["THUNDER", PokemonArt.getThunderBadge],
      ["RAINBOW", PokemonArt.getRainbowBadge],
      ["SOUL",    PokemonArt.getSoulBadge],
      ["MARSH",   PokemonArt.getMarshBadge],
      ["VOLCANO", PokemonArt.getVolcanoBadge],
      ["EARTH",   PokemonArt.getEarthBadge],
    ];
    if (game.menuSub === "main") {
      Pixel.drawBox(ctx, 208, 8, 106, 134, { bg: "#f7f5eb", accent: "#3b7dd8" });
      MAIN_MENU.forEach((item, i) => {
        const oy = 18 + i * 18;
        if (game.menuIdx === i) {
          ctx.fillStyle = "rgba(59,125,216,0.12)";
          ctx.fillRect(214, oy - 3, 94, 13);
          Pixel.drawText(ctx, ">", 218 + curDx, oy, "#d93644", 1);
        }
        const label = item === "AUDIO" ? (GameAudio.isMuted() ? "AUDIO:OFF" : "AUDIO:ON") : item;
        Pixel.drawText(ctx, label, 228, oy, game.menuIdx === i ? "#2255a8" : "#1e2438", 1);
      });
      // Trainer Card with all 8 miniature Kanto Badge slots!
      Pixel.drawBox(ctx, 8, 8, 160, 82, { bg: "#f7f5eb", accent: "#d95b5b" });
      Pixel.drawText(ctx, game.playerName, 18, 16, "#1e2438", 1);
      Pixel.drawText(ctx, "¥" + game.money, 96, 16, "#2b7a3d", 1);
      Pixel.drawText(ctx, "DEX: " + Object.keys(game.dexCaught).length + "/150  BADGES: " + game.badges.length + "/8", 18, 30, "#4c638c", 1);
      // 8 badge icons row (earned = full color, unearned = clean dark slot)
      badgeOrder.forEach(([bName, fn], bi) => {
        const bx = 18 + bi * 18, by = 46;
        ctx.fillStyle = "#e0dccb"; ctx.fillRect(bx, by, 16, 16);
        if (game.badges.includes(bName)) {
          ctx.drawImage(fn(), bx, by, 16, 16);
        } else {
          ctx.fillStyle = "#c2bcab"; ctx.fillRect(bx + 4, by + 4, 8, 8);
        }
      });
      Pixel.drawText(ctx, "ENTER: Close  Z: Select", 18, 70, "#7c859e", 1);
    } else if (game.menuSub === "dex") {
      Pixel.drawBox(ctx, 8, 8, 304, 224, { bg: "#f7f5eb", accent: "#d93644" });
      Pixel.drawText(ctx, "POKéDEX  SEEN:" + Object.keys(game.dexSeen).length + " OWN:" + Object.keys(game.dexCaught).length + " (A:DETAIL)", 14, 16, "#d93644", 1);
      const ids = Object.keys(GameData.SPECIES);
      const start = Math.max(0, Math.min(ids.length - 8, game.subIdx - 3));
      ids.slice(start, start + 8).forEach((id, k) => {
        const idx = start + k;
        const sp = GameData.SPECIES[id];
        const seen = !!game.dexSeen[id];
        const caught = !!game.dexCaught[id];
        const oy = 34 + k * 16;
        if (idx === game.subIdx) {
          ctx.fillStyle = "rgba(217,54,68,0.10)";
          ctx.fillRect(14, oy - 3, 174, 13);
          Pixel.drawText(ctx, ">", 16 + curDx, oy, "#d93644", 1);
        }
        if (caught) Pixel.drawMiniPokeball(ctx, 25, oy, true);
        const num = String(sp.num).padStart(3, "0");
        Pixel.drawText(ctx, "#" + num + " " + (seen ? sp.name : "-----"), 35, oy, seen ? "#1e2438" : "#8c95a6", 1);
      });
      const selId = ids[game.subIdx];
      if (game.dexSeen[selId]) {
        const sp = GameData.SPECIES[selId];
        Pixel.drawBox(ctx, 198, 30, 102, 132, { bg: "#eef3fa", accent: "#4c638c" });
        ctx.drawImage(PokemonArt.getSprite(selId, false), 209, 34, 80, 80);
        // Type badge(s)
        const types = Array.isArray(sp.types) ? sp.types : [sp.type || "NORMAL"];
        types.slice(0, 2).forEach((t, ti) => Pixel.drawTypeBadge(ctx, t, 204 + ti * 46, 118, 44));
        // Compact base stats bar preview
        const stats = [["HP", sp.hp || sp.baseHp, "#3cd070"], ["AT", sp.atk || sp.baseAtk, "#e86430"], ["DF", sp.def || sp.baseDef, "#4a88e0"], ["SP", sp.spd || sp.baseSpd, "#e8be24"]];
        stats.forEach(([lbl, val, col], si) => {
          const sx = 204 + (si % 2) * 46, sy = 135 + Math.floor(si / 2) * 11;
          Pixel.drawText(ctx, lbl, sx, sy, "#4c566a", 1);
          ctx.fillStyle = "#cfd6e6"; ctx.fillRect(sx + 14, sy + 2, 28, 4);
          ctx.fillStyle = col; ctx.fillRect(sx + 14, sy + 2, Math.min(28, Math.round((val || 50) / 5)), 4);
        });
        const lines = Pixel.wrapText(sp.dex, 46);
        lines.slice(0, 3).forEach((ln, i) => Pixel.drawText(ctx, ln, 18, 174 + i * 14, "#1e2438", 1));
      } else {
        Pixel.drawText(ctx, "NOT YET SEEN", 210, 82, "#8c95a6", 1);
      }
    } else if (game.menuSub === "dex_detail") {
      const ids = Object.keys(GameData.SPECIES);
      const selId = ids[game.subIdx];
      const sp = GameData.SPECIES[selId];
      const caught = !!game.dexCaught[selId];
      Pixel.drawBox(ctx, 6, 6, 308, 228, { bg: "#f7f5eb", borderOuter: "#181a24", borderMid: "#d93644", borderLight: "#f6a5ad", accent: "#d93644" });
      // Header bar
      ctx.fillStyle = "#d93644"; ctx.fillRect(10, 10, 300, 18);
      Pixel.drawText(ctx, "#" + String(sp.num).padStart(3, "0") + " " + sp.name, 16, 15, "#ffffff", 1, "#5c1419");
      Pixel.drawText(ctx, caught ? "CAUGHT" : "SEEN", 256, 15, caught ? "#ffe58a" : "#ffd6da", 1);

      // Left column: 80x80 Sprite (with cheerful hop on Secret #17) + Type badges
      Pixel.drawBox(ctx, 14, 34, 92, 92, { bg: "#eef3fa", accent: "#4c638c" });
      const hopY = game.dexCheer > 0 ? -Math.round(Math.sin((game.dexCheer / 0.65) * Math.PI) * 10) : 0;
      ctx.drawImage(PokemonArt.getSprite(selId, false), 20, 38 + hopY, 80, 80);
      const types = Array.isArray(sp.types) ? sp.types : [sp.type || "NORMAL"];
      types.slice(0, 2).forEach((t, ti) => Pixel.drawTypeBadge(ctx, t, 14 + ti * 48, 129, 44));

      // Right column: Full 5 Base-Stat Bars (HP, ATK, DEF, SPD, SPC)
      Pixel.drawText(ctx, "BASE STATS", 116, 34, "#2b4c7e", 1);
      const statRows = [
        ["HP ", sp.hp  || sp.baseHp  || 50, "#38b000"],
        ["ATK", sp.atk || sp.baseAtk || 50, "#e85d04"],
        ["DEF", sp.def || sp.baseDef || 50, "#3a86ff"],
        ["SPD", sp.spd || sp.baseSpd || 50, "#ffbe0b"],
        ["SPC", sp.spc || sp.baseSpc || sp.atk || 50, "#8338ec"]
      ];
      statRows.forEach(([lbl, val, col], si) => {
        const sy = 47 + si * 15;
        Pixel.drawText(ctx, lbl, 116, sy, "#2d3748", 1);
        Pixel.drawText(ctx, String(val).padStart(3, " "), 140, sy, "#1a202c", 1);
        ctx.fillStyle = "#dce3ef"; ctx.fillRect(166, sy + 1, 134, 7);
        ctx.fillStyle = col; ctx.fillRect(166, sy + 1, Math.min(134, Math.round((val / 160) * 134)), 7);
      });

      // Habitat / Areas (scanned dynamically from GameData.ENCOUNTERS!)
      const areas = [];
      const encs = GameData.ENCOUNTERS || {};
      for (const [mId, list] of Object.entries(encs)) {
        if (Array.isArray(list) && list.some(e => e[1] === selId)) {
          areas.push(mId.replace(/_/g, " ").toUpperCase());
        }
      }
      const areaStr = areas.length ? areas.slice(0, 3).join(", ") : "STARTER / SPECIAL / EVOLVE";
      Pixel.drawText(ctx, "AREA: " + areaStr.slice(0, 40), 14, 148, "#2b6cb0", 1);

      // Evolution Chain (walk backwards to base form, then forwards via sp.evolve!)
      let rootId = selId;
      for (let guard = 0; guard < 3; guard++) {
        const prev = Object.keys(GameData.SPECIES).find(k => {
          const ev = GameData.SPECIES[k].evolve;
          return (ev && ev.to === rootId) || GameData.SPECIES[k].evolvesTo === rootId;
        });
        if (prev) rootId = prev; else break;
      }
      const chain = [rootId];
      while (chain.length < 3) {
        const cur = GameData.SPECIES[chain[chain.length - 1]];
        const nxt = (cur && cur.evolve && cur.evolve.to) || (cur && cur.evolvesTo);
        if (nxt && GameData.SPECIES[nxt]) chain.push(nxt); else break;
      }
      Pixel.drawText(ctx, "EVOLUTION CHAIN:", 14, 164, "#5a2ca0", 1);
      chain.forEach((cid, ci) => {
        const cx = 14 + ci * 100;
        const csp = GameData.SPECIES[cid];
        ctx.drawImage(PokemonArt.getSprite(cid, false), cx, 174, 32, 32);
        Pixel.drawText(ctx, csp.name.slice(0, 10), cx + 33, 182, cid === selId ? "#d93644" : "#1e2438", 1);
        if (ci < chain.length - 1) {
          const lv = (csp.evolve && csp.evolve.level) ? ("Lv" + csp.evolve.level) : "EVO";
          Pixel.drawText(ctx, lv + " ->", cx + 33, 195, "#4a5568", 1);
        }
      });
      Pixel.drawText(ctx, "B: BACK   L/R: PREV/NEXT", 156, 218, "#718096", 1);
    } else if (game.menuSub === "trainer_card") {
      const hof = game.flags.hofClears || 0;
      const isGold = hof > 0; // Secret #18: Gold Champion Card!
      const bgCol = isGold ? "#fff7d6" : "#eef3fa";
      const hdrCol = isGold ? "#c78d12" : "#2b5aa0";
      const accCol = isGold ? "#e0a82e" : "#4c78bd";
      Pixel.drawBox(ctx, 8, 8, 304, 224, { bg: bgCol, borderOuter: "#181a24", borderMid: hdrCol, borderLight: "#ffffff", accent: accCol });
      ctx.fillStyle = hdrCol; ctx.fillRect(12, 12, 296, 22);
      Pixel.drawText(ctx, isGold ? "CHAMPION TRAINER CARD" : "KANTO TRAINER CARD", 20, 19, "#ffe58a", 1, "#181a24");
      Pixel.drawText(ctx, "IDNo. 00151", 232, 19, "#ffffff", 1);

      // Trainer Info (left) + Red Portrait (right)
      const mins = Math.floor((game.playTime || 0) / 60);
      const hrs = Math.floor(mins / 60);
      const timeStr = String(hrs).padStart(2, "0") + ":" + String(mins % 60).padStart(2, "0");
      Pixel.drawText(ctx, "NAME      " + game.playerName + (isGold ? " *" : ""), 20, 44, "#1a202c", 1);
      Pixel.drawText(ctx, "MONEY     ¥" + game.money, 20, 60, "#2b7a3d", 1);
      Pixel.drawText(ctx, "POKéDEX   " + Object.keys(game.dexCaught).length + " OWN / " + Object.keys(game.dexSeen).length + " SEEN", 20, 76, "#2b4c7e", 1);
      Pixel.drawText(ctx, "TIME      " + timeStr, 20, 92, "#1a202c", 1);
      Pixel.drawText(ctx, "HOF CLEAR " + hof, 20, 108, isGold ? "#b7791f" : "#4a5568", 1);

      // Portrait frame
      Pixel.drawBox(ctx, 224, 38, 78, 86, { bg: "#ffffff", accent: accCol });
      const rPort = Sprites.getPortrait("red");
      if (rPort) ctx.drawImage(rPort, 232, 42, 62, 74);

      // 8-Slot Kanto Gym Badge Case!
      Pixel.drawBox(ctx, 16, 128, 288, 82, { bg: isGold ? "#f7e8b2" : "#dde6f4", borderOuter: "#2d3748", borderMid: accCol, borderLight: "#ffffff", accent: accCol });
      Pixel.drawText(ctx, "KANTO GYM BADGES (" + game.badges.length + "/8)", 24, 135, hdrCol, 1);
      const badgeShort = ["BOULD", "CASCD", "THUND", "RAINB", "SOUL", "MARSH", "VOLC", "EARTH"];
      const glintPhase = (game.time * 1.4) % 8;
      badgeOrder.forEach(([bName, fn], bi) => {
        const bx = 24 + bi * 34;
        const by = 152;
        const earned = game.badges.includes(bName);
        ctx.fillStyle = earned ? "#ffffff" : "#c5cee0";
        ctx.fillRect(bx, by, 28, 28);
        ctx.strokeStyle = earned ? hdrCol : "#9aa5b8";
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 0.5, by + 0.5, 27, 27);
        if (earned) {
          ctx.drawImage(fn(), bx + 2, by + 2, 24, 24);
          // Subtle metallic shine sweep (or rainbow polish burst on Secret #16!)
          if (game.badgePolish > 0 || Math.abs(glintPhase - bi) < 0.45) {
            ctx.fillStyle = game.badgePolish > 0 ? "rgba(255,230,102,0.55)" : "rgba(255,255,255,0.45)";
            ctx.fillRect(bx + 4, by + 4, 6, 20);
          }
        } else {
          ctx.fillStyle = "#aeb8cc";
          ctx.fillRect(bx + 8, by + 8, 12, 12);
        }
        Pixel.drawText(ctx, badgeShort[bi], bx, by + 32, earned ? "#1a202c" : "#718096", 1);
      });
      if (game.badgePolish > 0) {
        Pixel.drawText(ctx, "BADGES POLISHED!", 20, 215, "#c78d12", 1);
      } else {
        Pixel.drawText(ctx, "B: BACK TO MENU", 206, 215, "#4a5568", 1);
      }
    } else if (game.menuSub === "party") {
      Pixel.drawBox(ctx, 8, 8, 304, 224, { bg: "#f7f5eb", accent: "#42a858" });
      Pixel.drawText(ctx, "PARTY (Z:Summary  Shift:Lead  X:Back)", 18, 16, "#2b7a3d", 1);
      if (game.party.length === 0) {
        Pixel.drawText(ctx, "You have no POKéMON yet!", 24, 48, "#1e2438", 1);
      } else {
        game.party.forEach((m, i) => {
          const oy = 34 + i * 31;
          const sel = i === game.subIdx;
          if (sel) {
            ctx.fillStyle = "rgba(66,168,88,0.14)";
            ctx.fillRect(14, oy - 3, 292, 29);
            Pixel.drawText(ctx, ">", 15 + curDx, oy + 7, "#d93644", 1);
          }
          ctx.drawImage(PokemonArt.getSprite(m.id, false), 24, oy - 3, 28, 28);
          Pixel.drawText(ctx, m.name + " Lv" + m.level + (i === 0 ? " [LEAD]" : ""), 56, oy, sel ? "#1d5c2b" : "#1e2438", 1);
          if (m.status) Pixel.drawStatusPill(ctx, m.status, 204, oy - 1);
          const sp = GameData.SPECIES[m.id];
          const primaryType = (sp && (Array.isArray(sp.types) ? sp.types[0] : sp.type)) || "NORMAL";
          Pixel.drawTypeBadge(ctx, primaryType, 246, oy - 1, 54);
          Pixel.drawHpBar(ctx, 56, oy + 12, 104, m.hp / m.maxHp);
          Pixel.drawText(ctx, m.hp + "/" + m.maxHp, 166, oy + 11, "#1e2438", 1);
          const curLv = GameData.expForLevel(m.level), nxtLv = GameData.expForLevel(m.level + 1);
          Pixel.drawExpBar(ctx, 56, oy + 20, 76, (m.exp - curLv) / Math.max(1, nxtLv - curLv));
        });
      }
    } else if (game.menuSub === "summary") {
      const mon = game.party[game.subIdx] || game.party[0];
      if (!mon) { game.menuSub = "party"; return; }
      const sp = GameData.SPECIES[mon.id] || { num: 0, types: ["NORMAL"] };
      const types = Array.isArray(sp.types) ? sp.types : [sp.type || "NORMAL"];
      const primaryColor = (GameData.TYPE_COLORS && GameData.TYPE_COLORS[types[0]]) || "#42a858";
      Pixel.drawBox(ctx, 4, 4, 312, 232, { bg: "#f7f5eb", accent: primaryColor });

      // Header bar: Dex #, Name, Level, Lead tag, Type Badges & Status
      const numStr = "#" + String(sp.num || 0).padStart(3, "0");
      Pixel.drawText(ctx, numStr + " " + mon.name + " Lv" + mon.level, 12, 11, "#1e2438", 1);
      if (game.subIdx === 0) Pixel.drawText(ctx, "[LEAD]", 158, 11, "#2b7a3d", 1);
      if (mon.status) Pixel.drawStatusPill(ctx, mon.status, 198, 10);
      types.slice(0, 2).forEach((t, ti) => {
        Pixel.drawTypeBadge(ctx, t, 200 + ti * 56, 10, 52);
      });

      // Left Sprite Showcase Card (86x86)
      ctx.fillStyle = "#eef2f8";
      ctx.fillRect(12, 24, 86, 86);
      ctx.strokeStyle = "#b8c4d9";
      ctx.strokeRect(12.5, 24.5, 85, 85);
      const cheer = game.summaryCheer > 0 ? game.summaryCheer : 0;
      if (game.summaryCheer > 0) game.summaryCheer = Math.max(0, game.summaryCheer - 0.03);
      const hopY = cheer > 0 ? -Math.round(Math.abs(Math.sin(cheer * Math.PI * 3)) * 6) : Math.round(Math.sin(game.time * 3.5));
      const spr = PokemonArt.getBattleSprite(mon.id, false, game.time);
      ctx.drawImage(spr, 15, 27 + hopY, 80, 80);
      if (cheer > 0) {
        const cols = ["#ffe066", "#ff7eb6", "#66e0ff", "#a8ff78"];
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + cheer * 4;
          const rad = 18 + (1 - cheer) * 26;
          ctx.fillStyle = cols[k % cols.length];
          ctx.fillRect(Math.round(55 + Math.cos(a) * rad), Math.round(67 + Math.sin(a) * rad), 2, 2);
        }
      }

      // Right Stats Card (x=104..308, y=24..110)
      ctx.fillStyle = "#fbfaf4";
      ctx.fillRect(104, 24, 204, 86);
      ctx.strokeStyle = "#d2cebe";
      ctx.strokeRect(104.5, 24.5, 203, 85);
      Pixel.drawText(ctx, "HP", 110, 30, "#2b7a3d", 1);
      Pixel.drawHpBar(ctx, 130, 31, 108, mon.hp / Math.max(1, mon.maxHp));
      Pixel.drawText(ctx, mon.hp + "/" + mon.maxHp, 244, 30, "#1e2438", 1);
      const curLv = GameData.expForLevel(mon.level), nxtLv = GameData.expForLevel(mon.level + 1);
      const expToNext = Math.max(0, nxtLv - (mon.exp || curLv));
      Pixel.drawText(ctx, "EXP", 110, 42, "#2d64b3", 1);
      Pixel.drawExpBar(ctx, 130, 44, 108, ((mon.exp || curLv) - curLv) / Math.max(1, nxtLv - curLv));
      Pixel.drawText(ctx, "NX " + expToNext, 244, 42, "#4c566a", 1);

      const stats = [
        ["ATTACK",  mon.atk, "#e05a47"],
        ["DEFENSE", mon.def, "#e6a23c"],
        ["SPEED",   mon.spd, "#42a858"],
        ["SPECIAL", mon.spc, "#8c5cc4"],
      ];
      stats.forEach(([label, val, col], si) => {
        const sy = 56 + si * 13;
        Pixel.drawText(ctx, label, 110, sy, "#4c566a", 1);
        ctx.fillStyle = "#e4e2d8";
        ctx.fillRect(160, sy + 1, 106, 6);
        const w = Math.min(106, Math.max(4, Math.round((val / 180) * 106)));
        ctx.fillStyle = col;
        ctx.fillRect(160, sy + 1, w, 6);
        ctx.fillStyle = "rgba(255,255,255,0.28)";
        ctx.fillRect(160, sy + 1, w, 2);
        Pixel.drawText(ctx, String(val), 272, sy, "#1e2438", 1);
      });

      // Bottom Moves & Description Panel (y=114..228)
      Pixel.drawText(ctx, "MOVES (U/D:Info  L/R:Mon  Z:Lead  X:Back)", 12, 115, "#2d64b3", 1);
      const moves = mon.moves || [];
      const mIdx = Math.min(Math.max(0, game.summaryMoveIdx || 0), Math.max(0, moves.length - 1));
      moves.slice(0, 4).forEach((m, mi) => {
        const mv = GameData.MOVES[m.id] || { name: m.id, type: "NORMAL", power: 0, acc: 100 };
        const my = 126 + mi * 16;
        const isSel = mi === mIdx;
        if (isSel) {
          ctx.fillStyle = "rgba(59,125,216,0.14)";
          ctx.fillRect(10, my - 2, 300, 15);
          Pixel.drawText(ctx, ">", 12 + curDx, my + 1, "#d93644", 1);
        }
        Pixel.drawTypeBadge(ctx, mv.type, 22, my, 48);
        Pixel.drawText(ctx, mv.name, 76, my + 1, isSel ? "#1b4d96" : "#1e2438", 1);
        Pixel.drawText(ctx, "PP " + m.pp + "/" + m.maxPp, 190, my + 1, m.pp === 0 ? "#cc2d35" : "#4c566a", 1);
        Pixel.drawText(ctx, "PWR " + (mv.power > 0 ? mv.power : "--"), 256, my + 1, "#1e2438", 1);
      });

      // Selected Move Description Box
      const selMove = moves[mIdx] ? GameData.MOVES[moves[mIdx].id] : null;
      const desc = moves[mIdx] && GameData.getMoveDescription ? GameData.getMoveDescription(moves[mIdx].id) : "No moves learned.";
      Pixel.drawBox(ctx, 10, 192, 300, 38, { bg: "#eef3fa", accent: "#3b7dd8" });
      if (selMove) {
        Pixel.drawText(ctx, selMove.name + "  ACC:" + (selMove.acc || 100) + "%  " + selMove.type, 18, 199, "#2255a8", 1);
      }
      Pixel.drawText(ctx, desc.slice(0, 46), 18, 212, "#1e2438", 1);
    } else if (game.menuSub === "tm_party") {
      const it = GameData.ITEMS[game.tmItem] || { name: "TM", move: "tackle", kind: "tm" };
      const mv = GameData.MOVES[it.move] || { name: "?", type: "NORMAL", power: 0, acc: 100 };
      Pixel.drawBox(ctx, 6, 6, 308, 228, { bg: "#f7f5eb", accent: "#3b7dd8" });
      Pixel.drawText(ctx, it.name, 16, 14, "#2255a8", 1);
      Pixel.drawTypeBadge(ctx, mv.type, 150, 11, 52);
      Pixel.drawText(ctx, "POW " + (mv.power || "-") + "  ACC " + (mv.acc || 100), 212, 14, "#1e2438", 1);
      Pixel.drawText(ctx, "USE ON WHICH POKéMON?", 16, 30, "#4c566a", 1);
      game.party.forEach((mon, i) => {
        const y = 46 + i * 26;
        const sel = i === game.tmPartyIdx;
        const able = canLearnTM(mon, it.move);
        const knows = mon.moves.some(m => m.id === it.move);
        if (sel) { ctx.fillStyle = "rgba(59,125,216,0.12)"; ctx.fillRect(12, y - 3, 296, 24); }
        ctx.drawImage(PokemonArt.getSprite(mon.id, false), 18, y - 4, 24, 24);
        Pixel.drawText(ctx, (sel ? "> " : "  ") + mon.name, 44, y, sel ? "#2255a8" : "#1e2438", 1);
        Pixel.drawText(ctx, "Lv" + mon.level, 150, y, "#4c566a", 1);
        const tag = knows ? "KNOWS IT" : (able ? "ABLE" : "NOT ABLE");
        Pixel.drawText(ctx, tag, 214, y, knows ? "#b7791f" : (able ? "#2b7a3d" : "#c53030"), 1);
      });
      Pixel.drawBox(ctx, 12, 204, 296, 24, { bg: "#eef3fa", accent: "#3b7dd8" });
      Pixel.drawText(ctx, game.tmMsg || "A: TEACH   B: BACK", 20, 212, game.tmMsg ? "#c53030" : "#4c566a", 1);
    } else if (game.menuSub === "bag") {
      Pixel.drawBox(ctx, 8, 8, 304, 224, { bg: "#f7f5eb", accent: "#3b7dd8" });
      Pixel.drawText(ctx, "ITEM BAG (Z: Use on Lead, X: Back)", 18, 16, "#2d64b3", 1);
      const items = game.getBagList();
      if (items.length === 0) {
        Pixel.drawText(ctx, "Your bag is empty.", 24, 48, "#1e2438", 1);
      } else {
        const start = Math.max(0, Math.min(items.length - 8, game.subIdx - 3));
        items.slice(start, start + 8).forEach((e, k) => {
          const idx = start + k;
          const it = GameData.ITEMS[e.id]; if (!it) return;
          const oy = 36 + k * 19;
          if (idx === game.subIdx) {
            ctx.fillStyle = "rgba(59,125,216,0.12)";
            ctx.fillRect(14, oy - 3, 290, 17);
            Pixel.drawText(ctx, ">", 18 + curDx, oy + 1, "#d93644", 1);
          }
          ctx.drawImage(PokemonArt.getItemIcon(e.id), 28, oy - 3, 16, 16);
          Pixel.drawText(ctx, it.name, 50, oy + 1, idx === game.subIdx ? "#2255a8" : "#1e2438", 1);
          Pixel.drawText(ctx, "x" + e.qty, 256, oy + 1, "#4c566a", 1);
        });
        const sel = GameData.ITEMS[items[game.subIdx]?.id] || { desc: "" };
        Pixel.drawBox(ctx, 14, 190, 292, 34, { bg: "#eef3fa", accent: "#3b7dd8" });
        if ((sel.kind === "tm" || sel.kind === "hm") && GameData.MOVES[sel.move]) {
          const tmv = GameData.MOVES[sel.move];
          Pixel.drawText(ctx, tmv.name + "  TYPE/" + tmv.type + "  POW/" + (tmv.power || "-"), 22, 196, "#2255a8", 1);
          Pixel.drawText(ctx, "A: CHOOSE POKéMON (ABLE / NOT ABLE)", 22, 210, "#4c566a", 1);
        } else {
          Pixel.drawText(ctx, sel.desc, 22, 202, "#1e2438", 1);
        }
      }
    }
  }

  function drawPcStorage() {
    const curDx = Math.round(Math.sin(game.time * 8) * 1.5);
    Pixel.drawBox(ctx, 4, 4, 312, 232, { bg: "#edf3fc", accent: "#2d64b3" });
    Pixel.drawText(ctx, "BILL's PC STORAGE", 12, 11, "#1e4b8f", 1);
    Pixel.drawText(ctx, "PARTY:" + game.party.length + "/6   BOX:" + game.pcBox.length, 174, 11, "#4c566a", 1);

    // Left column: Party (x=10..150, y=24..148)
    const pActive = game.pcCol === 0;
    Pixel.drawBox(ctx, 10, 24, 142, 124, { bg: pActive ? "#ffffff" : "#f4f6fa", accent: pActive ? "#42a858" : "#9aa6bd" });
    Pixel.drawText(ctx, "PARTY (DEPOSIT)", 18, 30, pActive ? "#2b7a3d" : "#5c667a", 1);
    game.party.forEach((m, i) => {
      const oy = 44 + i * 16;
      const sel = pActive && i === game.pcPartyIdx;
      if (sel) {
        ctx.fillStyle = "rgba(66,168,88,0.16)";
        ctx.fillRect(14, oy - 2, 134, 14);
        Pixel.drawText(ctx, ">", 15 + curDx, oy + 1, "#d93644", 1);
      }
      Pixel.drawText(ctx, m.name.slice(0, 10), 25, oy + 1, sel ? "#1d5c2b" : "#1e2438", 1);
      Pixel.drawText(ctx, "Lv" + m.level, 116, oy + 1, "#4c566a", 1);
    });

    // Right column: PC Box (x=158..308, y=24..148)
    const bActive = game.pcCol === 1;
    Pixel.drawBox(ctx, 158, 24, 150, 124, { bg: bActive ? "#ffffff" : "#f4f6fa", accent: bActive ? "#3b7dd8" : "#9aa6bd" });
    Pixel.drawText(ctx, "PC BOX (WITHDRAW)", 166, 30, bActive ? "#2255a8" : "#5c667a", 1);
    if (game.pcBox.length === 0) {
      Pixel.drawText(ctx, "(Empty Box)", 184, 72, "#7a8599", 1);
    } else {
      const start = Math.max(0, Math.min(game.pcBox.length - 6, game.pcBoxIdx - 2));
      game.pcBox.slice(start, start + 6).forEach((m, k) => {
        const idx = start + k;
        const oy = 44 + k * 16;
        const sel = bActive && idx === game.pcBoxIdx;
        if (sel) {
          ctx.fillStyle = "rgba(59,125,216,0.16)";
          ctx.fillRect(162, oy - 2, 142, 14);
          Pixel.drawText(ctx, ">", 163 + curDx, oy + 1, "#d93644", 1);
        }
        Pixel.drawText(ctx, m.name.slice(0, 10), 173, oy + 1, sel ? "#1b4d96" : "#1e2438", 1);
        Pixel.drawText(ctx, "Lv" + m.level, 270, oy + 1, "#4c566a", 1);
      });
    }

    // Bottom Preview Card: 64x64 sprite, Type badges, HP & status message
    Pixel.drawBox(ctx, 10, 152, 298, 76, { bg: "#fbfaf4", accent: "#3b7dd8" });
    const previewMon = game.pcCol === 0 ? game.party[game.pcPartyIdx] : game.pcBox[game.pcBoxIdx];
    if (previewMon) {
      const sp = GameData.SPECIES[previewMon.id] || { num: 0, types: ["NORMAL"] };
      const types = Array.isArray(sp.types) ? sp.types : [sp.type || "NORMAL"];
      ctx.drawImage(PokemonArt.getSprite(previewMon.id, false), 16, 157, 64, 64);
      Pixel.drawText(ctx, "#" + String(sp.num).padStart(3, "0") + " " + previewMon.name + " Lv" + previewMon.level, 86, 160, "#1e2438", 1);
      types.slice(0, 2).forEach((t, ti) => Pixel.drawTypeBadge(ctx, t, 86 + ti * 54, 173, 50));
      Pixel.drawHpBar(ctx, 86, 190, 110, previewMon.hp / Math.max(1, previewMon.maxHp));
      Pixel.drawText(ctx, "HP " + previewMon.hp + "/" + previewMon.maxHp, 202, 189, "#2b7a3d", 1);
    }
    Pixel.drawText(ctx, (game.pcMsg || "Z:Transfer  L/R:Col  X:Exit").slice(0, 36), 86, 209, "#2255a8", 1);
  }

  function drawMartShop() {
    const curDx = Math.round(Math.sin(game.time * 8) * 1.5);
    Pixel.drawBox(ctx, 8, 8, 304, 168, { bg: "#f7f5eb", accent: "#3678d6" });
    Pixel.drawText(ctx, "POKé MART   MONEY: ¥" + game.money, 18, 16, "#2d64b3", 1);
    const stock = game.shopStock || DEFAULT_SHOP_STOCK;
    stock.slice(0, 6).forEach((id, i) => {
      const it = GameData.ITEMS[id]; if (!it) return;
      const oy = 36 + i * 19;
      if (i === game.shopIdx) {
        ctx.fillStyle = "rgba(54,120,214,0.12)";
        ctx.fillRect(14, oy - 3, 290, 17);
        Pixel.drawText(ctx, ">", 18 + curDx, oy + 1, "#d93644", 1);
      }
      ctx.drawImage(PokemonArt.getItemIcon(id), 28, oy - 3, 16, 16);
      Pixel.drawText(ctx, it.name, 50, oy + 1, i === game.shopIdx ? "#2255a8" : "#1e2438", 1);
      Pixel.drawText(ctx, "¥" + it.price, 236, oy + 1, "#2b7a3d", 1);
    });
    const sel = GameData.ITEMS[stock[game.shopIdx]] || { desc: "" };
    Pixel.drawText(ctx, sel.desc, 18, 156, "#4c566a", 1);
  }

  function drawVictory() {
    ctx.fillStyle = "#14192e"; ctx.fillRect(0, 0, 320, 240);
    Pixel.drawBox(ctx, 18, 18, 284, 204, { bg: "#f7f5eb", accent: "#e6b83c" });
    const lastBadge = game.badges[game.badges.length - 1] || "BOULDER";
    const BADGE_META = {
      BOULDER: { title: "BOULDERBADGE EARNED!", col: "#7a8499", img: PokemonArt.getBoulderBadge(), msg: "You conquered PEWTER GYM and defeated BROCK!" },
      CASCADE: { title: "CASCADEBADGE EARNED!", col: "#2b70d6", img: PokemonArt.getCascadeBadge(), msg: "You conquered CERULEAN GYM and defeated MISTY!" },
      THUNDER: { title: "THUNDERBADGE EARNED!", col: "#d99b1e", img: PokemonArt.getThunderBadge(), msg: "You conquered VERMILION GYM and defeated LT. SURGE!" },
      RAINBOW: { title: "RAINBOWBADGE EARNED!", col: "#3e8f30", img: PokemonArt.getRainbowBadge(), msg: "You conquered CELADON GYM and defeated ERIKA!" },
      SOUL:    { title: "SOULBADGE EARNED!",    col: "#c9327a", img: PokemonArt.getSoulBadge(),    msg: "You conquered FUCHSIA GYM and defeated KOGA!" },
      MARSH:   { title: "MARSHBADGE EARNED!",   col: "#d0a020", img: PokemonArt.getMarshBadge(),   msg: "You conquered SAFFRON GYM and defeated SABRINA!" },
      VOLCANO: { title: "VOLCANOBADGE EARNED!", col: "#d93b2b", img: PokemonArt.getVolcanoBadge(), msg: "You conquered CINNABAR GYM and defeated BLAINE!" },
      EARTH:   { title: "EARTHBADGE EARNED!",   col: "#2c8a44", img: PokemonArt.getEarthBadge(),   msg: "You conquered VIRIDIAN GYM and defeated GIOVANNI!" },
    };
    const bm = BADGE_META[lastBadge] || BADGE_META.BOULDER;
    const badgeTitle = bm.title, badgeCol = bm.col, badgeImg = bm.img, badgeMsg = bm.msg;
    const titleW = Pixel.measureText(badgeTitle, 2);
    Pixel.drawText(ctx, badgeTitle, Math.round((320 - titleW) / 2), 34, badgeCol, 2, "#e8edf5");
    ctx.drawImage(badgeImg, 136, 62, 48, 48);
    const congrats = "CONGRATULATIONS, " + game.playerName + "!";
    Pixel.drawText(ctx, congrats, Math.round((320 - Pixel.measureText(congrats, 1)) / 2), 120, "#1e2438", 1);
    const badgeLines = Pixel.wrapText(badgeMsg, 44);
    badgeLines.forEach((line, i) => {
      Pixel.drawText(ctx, line, Math.round((320 - Pixel.measureText(line, 1)) / 2), 134 + i * 11, "#1e2438", 1);
    });
    game.party.slice(0, 6).forEach((m, i) => {
      ctx.drawImage(PokemonArt.getSprite(m.id, false), 28 + i * 44, 160, 40, 40);
    });
    const prompt = "Press Z to keep exploring Kanto.";
    Pixel.drawText(ctx, prompt, Math.round((320 - Pixel.measureText(prompt, 1)) / 2), 205, "#4c638c", 1);
  }

  function drawNamingScreen() {
    const nm = game.naming;
    ctx.fillStyle = "#182038"; ctx.fillRect(0, 0, 320, 240);
    Pixel.drawBox(ctx, 14, 10, 292, 54, { bg: "#f7f5eb", accent: "#d93644" });
    Pixel.drawText(ctx, nm.title, 26, 18, "#4c638c", 1);
    // 7 letter slots
    for (let i = 0; i < 7; i++) {
      const sx = 28 + i * 24;
      const ch = nm.buf[i] || "";
      if (ch) Pixel.drawText(ctx, ch, sx + 4, 34, "#1e2438", 2);
      ctx.fillStyle = i === nm.buf.length ? "#d93644" : "#8c95a6";
      ctx.fillRect(sx, 52, 18, 2);
    }
    Pixel.drawText(ctx, "Type or Arrows+Space", 198, 20, "#6b768f", 1);
    Pixel.drawText(ctx, "ENTER to confirm", 198, 34, "#6b768f", 1);

    Pixel.drawBox(ctx, 14, 70, 292, 158, { bg: "#f7f5eb", accent: "#3b7dd8" });
    const chars = nm.lower ? NAME_LOWER : NAME_UPPER;
    for (let i = 0; i < 30; i++) {
      const col = i % 10, row = Math.floor(i / 10);
      const cx = 28 + col * 27, cy = 86 + row * 32;
      if (nm.cursor === i) {
        ctx.fillStyle = "#ffe066";
        ctx.fillRect(cx - 4, cy - 4, 20, 22);
      }
      Pixel.drawText(ctx, chars[i], cx, cy, "#1e2438", 2);
    }
    // Bottom 3 action buttons: lower/UPPER, DEL, END
    const actions = [nm.lower ? "UPPER" : "lower", "DEL", "END"];
    actions.forEach((lbl, idx) => {
      const ax = 30 + idx * 92, ay = 192;
      const sel = nm.cursor === 30 + idx;
      Pixel.drawBox(ctx, ax, ay, 76, 24, { bg: sel ? "#ffe066" : "#e8edf5", accent: sel ? "#d93644" : "#4c638c" });
      Pixel.drawText(ctx, lbl, ax + 18, ay + 8, "#1e2438", 1);
    });
  }


  function drawHallOfFame() {
    ctx.fillStyle = "#121629"; ctx.fillRect(0, 0, 320, 240);
    // Golden celebratory border & stars
    Pixel.drawBox(ctx, 10, 10, 300, 220, { bg: "#fdfaf0", accent: "#e6b83c" });
    Pixel.drawText(ctx, "WELCOME TO THE", 92, 22, "#b5820c", 1);
    Pixel.drawText(ctx, "HALL OF FAME!", 58, 34, "#c93842", 2, "#f5e6b3");
    Pixel.drawText(ctx, "CHAMPION " + game.playerName + "  |  BADGES: " + game.badges.length + "/8", 44, 58, "#1e2438", 1);
    const team = game.party.slice(0, 6);
    team.forEach((m, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const sx = 24 + col * 96, sy = 74 + row * 68;
      Pixel.drawBox(ctx, sx, sy, 88, 62, { bg: "#f0f4fa", accent: "#e6b83c" });
      ctx.drawImage(PokemonArt.getSprite(m.id, false), sx + 20, sy + 6, 40, 40);
      Pixel.drawText(ctx, "L" + m.level, sx + 64, sy + 6, "#3b7dd8", 1);
      const nm = m.name.slice(0, 12);
      Pixel.drawText(ctx, nm, sx + Math.max(4, Math.floor((88 - nm.length * 6) / 2)), sy + 48, "#1e2438", 1);
    });
    Pixel.drawText(ctx, "Press Z for CREDITS", 104, 214, "#4c638c", 1);
  }

  function drawCredits() {
    ctx.fillStyle = "#0b0e1c"; ctx.fillRect(0, 0, 320, 240);
    // Twinkling pixel starfield
    for (let i = 0; i < 40; i++) {
      const sx = (i * 73 + 17) % 320;
      const sy = (i * 41 + 29) % 240;
      const bright = ((Math.floor(game.time * 4) + i) % 5 === 0) ? "#ffe46b" : "#8ea4d6";
      ctx.fillStyle = bright; ctx.fillRect(sx, sy, 2, 2);
    }
    const baseY = 230 - game.creditsScroll;
    const lines = [
      ["POKéMON RED", "#ff5757", 2],
      ["PIXEL ART REMAKE", "#ffe066", 1],
      ["", "#ffffff", 1],
      ["CHAMPION: " + game.playerName, "#8fd4ff", 1],
      ["RIVAL: " + game.rivalName, "#c79ef2", 1],
      ["BADGES EARNED: " + game.badges.length + "/8", "#7fd49e", 1],
      ["", "#ffffff", 1],
      ["150 KANTO POKéMON", "#f5f7ff", 1],
      ["169 CONNECTED MAPS", "#f5f7ff", 1],
      ["100% RAW PIXEL ART IN CODE", "#f5f7ff", 1],
      ["", "#ffffff", 1],
      ["THANK YOU FOR PLAYING!", "#ffe066", 1],
      ["THE END", "#ff666e", 2],
    ];
    lines.forEach(([txt, col, sc], i) => {
      if (!txt) return;
      const w = Pixel.measureText(txt, sc);
      Pixel.drawText(ctx, txt, Math.round((320 - w) / 2), Math.round(baseY + i * 20), col, sc);
    });
    // Clean dark footer behind Champion party parade so scrolling credits never overlap
    ctx.fillStyle = "#0b0e1c"; ctx.fillRect(0, 168, 320, 72);
    ctx.fillStyle = "#263052"; ctx.fillRect(0, 168, 320, 1);
    // Champion party parade along bottom
    game.party.slice(0, 6).forEach((m, i) => {
      const bob = Math.round(Math.sin(game.time * 5 + i) * 2);
      ctx.drawImage(PokemonArt.getSprite(m.id, false), 14 + i * 50, 178 + bob, 40, 40);
    });
    Pixel.drawText(ctx, "Press Z to return to PALLET TOWN (Post-Game!)", 26, 224, "#9aa4c2", 1);
  }


  let kantoMapCache = null;
  function buildKantoMapCanvas() {
    if (kantoMapCache) return kantoMapCache;
    const c = document.createElement("canvas");
    c.width = 320; c.height = 240;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;

    // Ocean: deep blue with lighter bands and subtle horizontal striping (Gen 1 town map sea)
    g.fillStyle = "#1b4f9c"; g.fillRect(0, 0, 320, 240);
    g.fillStyle = "#2360b4";
    for (let y = 28; y < 200; y += 4) g.fillRect(0, y, 320, 2);

    const polyPath = (ctx2, pts) => {
      ctx2.beginPath();
      pts.forEach(([x, y], i) => i === 0 ? ctx2.moveTo(x, y) : ctx2.lineTo(x, y));
      ctx2.closePath();
    };
    const fillPoly = (pts, col) => { g.fillStyle = col; polyPath(g, pts); g.fill(); };

    // Kanto mainland silhouette traced from the Gen 1 Town Map:
    // western highlands, Pallet peninsula pointing south, big southern bay,
    // Fuchsia peninsula pointing south-west, eastern coast, northern mountain range.
    const mainland = [
      [10, 32], [300, 32], [300, 44],
      [290, 50], [284, 60], [286, 72], [280, 82], [276, 92],
      [270, 100], [262, 106], [258, 116], [256, 128],
      [252, 140], [248, 150], [240, 158], [230, 166],
      [222, 176], [214, 186], [204, 192], [192, 190],
      [184, 182], [180, 172], [186, 164], [196, 158],
      [206, 152], [206, 144], [196, 140], [184, 142],
      [172, 146], [160, 148], [150, 146], [142, 140],
      [134, 134], [124, 132], [114, 136], [106, 144],
      [98, 152], [90, 160], [80, 166], [70, 168],
      [60, 164], [54, 154], [52, 142], [48, 132],
      [40, 126], [30, 122], [20, 116], [12, 106], [10, 92]
    ];
    const cinnabar = [[56, 178], [72, 177], [76, 184], [70, 192], [58, 191], [54, 184]];
    const seafoam = [[104, 182], [116, 181], [118, 187], [106, 188]];

    // Coastal shallows + surf foam
    g.save();
    g.lineJoin = "round";
    for (const pts of [mainland, cinnabar, seafoam]) {
      g.strokeStyle = "#2f6fc0"; g.lineWidth = 12; polyPath(g, pts); g.stroke();
      g.strokeStyle = "#5aa0dc"; g.lineWidth = 6; g.stroke();
      g.strokeStyle = "#bfe6fb"; g.lineWidth = 2; g.stroke();
    }
    g.restore();

    // Land base + darker coastal rim
    fillPoly(mainland, "#2f8a45");
    g.save();
    polyPath(g, mainland); g.clip();
    // terrain texture: grass patches, darker forest bands, tan highlands
    g.fillStyle = "#49a957";
    for (let y = 34; y < 196; y += 6) {
      for (let x = 12 + ((y / 6) % 2) * 5; x < 300; x += 10) g.fillRect(x, y, 4, 2);
    }
    g.fillStyle = "#3b9a4c";
    for (let i = 0; i < 90; i++) {
      const x = 14 + ((i * 53) % 282), y = 36 + ((i * 31) % 150);
      g.fillRect(x, y, 3, 3);
    }
    // northern mountain range (tan/olive highlands across the top)
    g.fillStyle = "#8fae4a"; g.fillRect(10, 32, 290, 14);
    g.fillStyle = "#b9c46a";
    for (let x = 16; x < 296; x += 14) { g.fillRect(x, 34, 8, 4); g.fillRect(x + 4, 38, 6, 3); }
    // western Indigo highlands
    g.fillStyle = "#7d9a45"; g.fillRect(10, 32, 40, 86);
    g.fillStyle = "#a3b85a";
    for (let y = 40; y < 112; y += 8) g.fillRect(14 + (y % 3) * 4, y, 10, 3);
    // eastern ochre coast (Route 12-15 shoreline)
    g.fillStyle = "#c9a24a";
    g.fillRect(262, 104, 16, 60);
    g.fillStyle = "#dcb85e";
    for (let y = 108; y < 160; y += 7) g.fillRect(266, y, 8, 2);
    g.restore();

    // Cinnabar (volcanic) & Seafoam (icy)
    fillPoly(cinnabar, "#b5532a");
    g.fillStyle = "#e07a3a"; g.fillRect(60, 181, 10, 6);
    g.fillStyle = "#ffd28a"; g.fillRect(63, 182, 3, 2);
    fillPoly(seafoam, "#d9f1fb");
    g.fillStyle = "#8cc8ea"; g.fillRect(107, 184, 8, 2);

    // ---- Routes ----
    const road = (pts, col = "#f4dc6a", border = "#8a5a1a") => {
      for (const pass of [0, 1]) {
        g.fillStyle = pass === 0 ? border : col;
        const w = pass === 0 ? 6 : 4;
        for (let s = 1; s < pts.length; s++) {
          const [x1, y1] = pts[s - 1], [x2, y2] = pts[s];
          if (x1 === x2) g.fillRect(x1 - w / 2, Math.min(y1, y2) - (pass ? 0 : 1), w, Math.abs(y2 - y1) + (pass ? 0 : 2));
          else g.fillRect(Math.min(x1, x2) - (pass ? 0 : 1), y1 - w / 2, Math.abs(x2 - x1) + (pass ? 0 : 2), w);
        }
      }
    };
    road([[64, 150], [64, 62]]);                                   // Route 1 (Pallet-Viridian) & Route 2 (Viridian-Pewter)
    road([[64, 114], [26, 114], [26, 50]]);                        // Route 22 west of Viridian, Route 23 north to Indigo
    road([[64, 62], [170, 56]]);                                   // Route 3 & 4: Pewter - Mt Moon - Cerulean
    road([[170, 56], [170, 38], [196, 38]]);                       // Route 24/25 north of Cerulean, east to Bill
    road([[170, 56], [236, 56], [236, 92]]);                       // Route 9 east, Route 10 south to Lavender
    road([[170, 56], [170, 128]]);                                 // Route 5 & 6: Cerulean - Saffron - Vermilion
    road([[122, 92], [236, 92]]);                                  // Route 7 & 8: Celadon - Saffron - Lavender
    road([[170, 128], [236, 128], [236, 92]]);                     // Route 11 east from Vermilion to Route 12
    road([[236, 92], [236, 156], [160, 156], [160, 164]]);         // Routes 12-15 down the east coast, west to Fuchsia
    road([[122, 92], [96, 92], [96, 164], [160, 164]], "#f0a04a", "#7a3e12"); // Cycling Road Routes 16-18

    // Dotted sea routes: 21 Pallet-Cinnabar, 20 Cinnabar-Seafoam-Fuchsia, 19 Fuchsia south
    g.fillStyle = "#eafcff";
    for (let y = 156; y < 178; y += 5) g.fillRect(63, y, 2, 3);
    for (let x = 78; x < 160; x += 6) g.fillRect(x, 185, 3, 2);
    for (let y = 170; y < 185; y += 5) g.fillRect(159, y, 2, 3);

    // ---- Landmarks ----
    const mountain = (mx, my) => {
      g.fillStyle = "#4e3b2a";
      for (let r = 0; r < 9; r++) g.fillRect(mx - r, my - 8 + r, r * 2 + 1, 1);
      g.fillStyle = "#8a6a48";
      for (let r = 0; r < 7; r++) g.fillRect(mx - r + 1, my - 6 + r, r * 2, 1);
      g.fillStyle = "#f4f1e6"; g.fillRect(mx - 1, my - 7, 3, 2);
    };
    // Viridian Forest between Viridian and Pewter
    for (const [fx, fy] of [[56, 84], [55, 94], [72, 90]]) {
      g.fillStyle = "#174d2a"; g.fillRect(fx - 4, fy - 1, 9, 6);
      g.fillStyle = "#1f6b36"; g.fillRect(fx - 3, fy - 4, 7, 5);
      g.fillStyle = "#3c9a52"; g.fillRect(fx - 2, fy - 3, 3, 2);
      g.fillStyle = "#5a3a1e"; g.fillRect(fx, fy + 5, 1, 2);
    }
    mountain(112, 54); mountain(124, 55);          // Mt. Moon
    mountain(236, 50);                             // Rock Tunnel (north of Lavender)
    // Power Plant (east of Route 10)
    g.fillStyle = "#2b2b33"; g.fillRect(246, 66, 10, 9);
    g.fillStyle = "#9aa3b5"; g.fillRect(247, 67, 8, 7);
    g.fillStyle = "#ffe14a"; g.fillRect(251, 67, 2, 3); g.fillRect(249, 70, 4, 1); g.fillRect(250, 71, 2, 3);
    // Pokemon Tower at Lavender
    g.fillStyle = "#4b3480"; g.fillRect(243, 84, 6, 10);
    g.fillStyle = "#7a5cc0"; g.fillRect(244, 85, 2, 8);
    g.fillStyle = "#e6d8ff"; g.fillRect(245, 81, 2, 3);
    // Safari Zone north of Fuchsia
    g.fillStyle = "#1f6b36"; g.fillRect(146, 150, 12, 8);
    g.strokeStyle = "#f4dc6a"; g.lineWidth = 1; g.strokeRect(145.5, 149.5, 13, 9);
    // Cycling Road marker
    g.fillStyle = "#2b2b33"; g.fillRect(90, 124, 12, 7);
    g.strokeStyle = "#f4f1e6"; g.strokeRect(91.5, 125.5, 3, 4); g.strokeRect(97.5, 125.5, 3, 4);

    // ---- Small city labels on dark backing plates, offset clear of markers ----
    const labelPlate = (text, x, y, fg) => {
      const w = String(text).length * 6 + 3;
      g.fillStyle = "rgba(12, 22, 34, 0.82)";
      g.fillRect(x - 2, y - 2, w, 11);
      g.fillStyle = "rgba(255, 255, 255, 0.35)";
      g.fillRect(x - 2, y - 2, w, 1);
      Pixel.drawText(g, text, x, y, fg, 1);
    };
    const LABEL_POS = {
      indigo_plateau_lobby: [12, 36],
      pewter_city: [72, 68],
      cerulean_city: [140, 42],
      celadon_city: [100, 78],
      saffron_city: [140, 104],
      lavender_town: [246, 84],
      viridian_city: [14, 124],
      vermilion_city: [112, 136],
      pallet_town: [74, 156],
      fuchsia_city: [168, 168],
      cinnabar_island: [4, 183]
    };
    for (const n of KANTO_MAP_NODES) {
      const pos = LABEL_POS[n.id] || [n.lx, n.ly];
      labelPlate(n.label, pos[0], pos[1], "#fffbe6");
    }
    labelPlate("SEAFOAM", 100, 176, "#eafcff");

    kantoMapCache = c;
    return c;
  }

  function drawTownMap() {
    ctx.drawImage(buildKantoMapCanvas(), 0, 0);

    // Animated ocean glints
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    const gx = Math.floor(game.time * 10) % 32;
    ctx.fillRect(18 + gx, 182, 8, 2);
    ctx.fillRect(210 + gx, 156, 8, 2);

    // Draw all 11 Kanto City Nodes
    const visitedMap = game.flags.visitedMaps || { pallet_town: true };
    KANTO_MAP_NODES.forEach((n, idx) => {
      const isVis = !!visitedMap[n.id] || n.id === "pallet_town" || n.id === game.mapId;
      const isHere = n.id === game.mapId;
      const isSel = idx === game.townMapIdx;
      ctx.fillStyle = "#1a202c";
      ctx.fillRect(n.x - 5, n.y - 5, 10, 10);
      ctx.fillStyle = isVis ? "#e53e3e" : "#718096";
      ctx.fillRect(n.x - 4, n.y - 4, 8, 8);
      ctx.fillStyle = isVis ? "#fed7d7" : "#cbd5e0";
      ctx.fillRect(n.x - 3, n.y - 3, 3, 3);

      // Pulsing gold ring on current location
      if (isHere) {
        const pulse = Math.floor(game.time * 4) % 2 === 0;
        ctx.strokeStyle = pulse ? "#ffe066" : "#68d391";
        ctx.lineWidth = 2;
        ctx.strokeRect(n.x - 8, n.y - 8, 16, 16);
      }

      // Blinking white cursor brackets around selected city
      if (isSel) {
        const bob = Math.floor(game.time * 6) % 2;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.strokeRect(n.x - 9 - bob, n.y - 9 - bob, 18 + bob * 2, 18 + bob * 2);
      }
    });

    // Secret #14: Hidden pink sonar ping near Vermilion S.S. Anne harbor!
    if (game.townMapPing > 0) {
      const pr = 4 + Math.round(((3.5 - game.townMapPing) * 24) % 16);
      ctx.strokeStyle = "#ff66c4";
      ctx.lineWidth = 2;
      ctx.strokeRect(178 - pr, 138 - pr, pr * 2, pr * 2);
      ctx.fillStyle = "#ff8ce0";
      ctx.fillRect(176, 136, 4, 4);
    }

    // Header bar
    ctx.fillStyle = "#141a2b";
    ctx.fillRect(0, 0, 320, 24);
    ctx.fillStyle = "#e53e3e";
    ctx.fillRect(0, 24, 320, 2);
    Pixel.drawText(ctx, game.townMapFly ? "KANTO TOWN MAP  [FLY MODE]" : "KANTO TOWN MAP", 10, 8, "#ffe58a", 1);
    Pixel.drawText(ctx, "B: EXIT", 268, 8, "#cbd5e0", 1);

    // Bottom Info & Action Box
    const selNode = KANTO_MAP_NODES[game.townMapIdx] || KANTO_MAP_NODES[0];
    const selVis = !!visitedMap[selNode.id] || selNode.id === "pallet_town" || selNode.id === game.mapId;
    Pixel.drawBox(ctx, 8, 200, 304, 36, { bg: "#ffffff", borderOuter: "#181a24", borderMid: "#4a5568", borderLight: "#cbd5e0", accent: "#e53e3e" });
    Pixel.drawText(ctx, selNode.name + (selNode.id === game.mapId ? " (YOU)" : (selVis ? "  VISITED" : "  UNVISITED")), 16, 207, "#1a202c", 1);
    const subText = game.townMapMsg || (game.townMapFly && selVis ? ("A: FLY TO " + selNode.name + "   D-PAD: MOVE") : selNode.sub);
    Pixel.drawText(ctx, subText.slice(0, 47), 16, 221, game.townMapMsg ? "#c53030" : "#4a5568", 1);
  }

  function render() {
    ctx.imageSmoothingEnabled = false;
    if (game.mode === 'boot_intro') drawBootIntro();
    else if (game.mode === 'title') drawTitle();
    else if (game.mode === 'main_menu') drawMainMenu();
    else if (game.mode === 'options') drawOptions();
    else if (game.mode === 'jukebox') drawJukebox();
    else if (game.mode === 'printer') drawPrinter();
    else if (game.mode === 'beach') drawBeach();
    else if (game.mode === 'town_map') drawTownMap();
    else if (game.mode === 'intro') drawIntro();
    else if (game.mode === 'battle') Battle.draw(ctx, game.time);
    else if (game.mode === 'victory') drawVictory();
    else if (game.mode === 'hall_of_fame') drawHallOfFame();
    else if (game.mode === 'credits') drawCredits();
    else if (game.mode === 'forget_move') drawForgetMove();
    else drawOverworld();

    if (game.naming) drawNamingScreen();

    if (game.fade) {
      const a =
        game.fade.dir === 'out'
          ? game.fade.t / game.fade.dur
          : 1 - game.fade.t / game.fade.dur;
      ctx.fillStyle =
        'rgba(8,10,18,' + Math.max(0, Math.min(1, a)).toFixed(2) + ')';
      ctx.fillRect(0, 0, 320, 240);
    }

    if (game.shutter) {
      const p = Math.min(1, game.shutter.t / game.shutter.dur);
      ctx.fillStyle = '#080a12';
      const strips = 8;
      const sh = 240 / strips;
      for (let i = 0; i < strips; i++) {
        const w = Math.round(320 * p);
        const x = i % 2 === 0 ? 0 : 320 - w;
        ctx.fillRect(x, i * sh, w, sh);
      }
    }
  }

  // Basic Gamepad polling
  let prevPad = {};
  function pollGamepad(paused) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (!pad) return;
    const mapBtn = (idx, code) => {
      const down = !!pad.buttons[idx]?.pressed;
      held[code] = !paused && down;
      if (!paused && down && !prevPad[code]) onKeyPress(code);
      prevPad[code] = down;
    };
    mapBtn(12, 'ArrowUp');
    mapBtn(13, 'ArrowDown');
    mapBtn(14, 'ArrowLeft');
    mapBtn(15, 'ArrowRight');
    mapBtn(0, 'KeyZ');
    mapBtn(1, 'KeyX');
    mapBtn(9, 'Enter');
  }

  function loop(now) {
    const elapsed = Math.max(0, now - lastT);
    lastT = now;
    const paused = secretMenu.open || Art.browserOpen || document.hidden;
    if (paused && game.mode === 'boot_intro') GameAudio.stopIntroSound();
    pollGamepad(paused);
    if (!paused) {
      if (
        saveModes.has(game.mode) ||
        game.mode === 'battle' ||
        game.mode === 'forget_move'
      ) {
        game.playTime += elapsed / 1000;
        if (options.autoSaveEnabled) autoSaveElapsed += elapsed;
      }
      const dt = Math.min(0.05, elapsed / 1000);
      const steps = fastForward ? options.fastForwardSpeed : 1;
      for (let i = 0; i < steps; i++) {
        update(dt);
        if (
          options.autoSaveEnabled &&
          autoSaveElapsed >= options.autoSaveMinutes * 60_000 &&
          now >= nextAutoSaveAttempt &&
          canSaveNow() &&
          !saveGame()
        )
          nextAutoSaveAttempt = now + 5000;
      }
      if (game.mode === 'boot_intro' && game.bootT >= fightEnd) {
        CharizardIntro.update(game.bootT - fightEnd, steps);
      }
      render();
    }
    requestAnimationFrame(loop);
  }

  window.GameInput = {
    press(code) {
      if (secretMenu.open || Art.browserOpen) return;
      GameAudio.unlock();
      held[code] = true;
      onKeyPress(code);
    },
    release(code) {
      held[code] = false;
    },
    clear() {
      for (const code of Object.keys(held)) held[code] = false;
    },
    updateScale: updateCanvasScale,
  };
  if (window.MobileFrame) window.MobileFrame.applyLayout();

  refreshSaveMeta();
  // Start once the finished drawings are in, or after 2 seconds on a very slow connection.
  // In the installed app, the icon first grows into the console; the intro waits for it.
  Promise.race([Art.ready, new Promise((go) => setTimeout(go, 2000))])
    .catch(() => {})
    .then(() => Launch.play())
    .finally(() => requestAnimationFrame(loop));

  window.__GAME__ = {
    state: game,
    enterMap,
    startBattleWithShutter,
    startPikachuBeach,
    interactFacing,
    onKeyPress,
    openTownMap,
    openQuickMap,
    saveGame,
    canSaveNow,
    getSaveFile,
    parseSaveFile,
    replaceSaveFile,
    resetAutoSaveClock,
    setFastForward(enabled) {
      fastForward = enabled;
    },
    options,
    saveOptions,
  };
})();
