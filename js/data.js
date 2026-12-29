// Authentic Gen 1 Pokémon Red Data: Species, Moves, Type Chart, Items, Encounters, Trainers
window.GameData = (function() {
  const TYPE_COLORS = {
    NORMAL:   "#a8a878",
    FIRE:     "#f08030",
    WATER:    "#6890f0",
    GRASS:    "#78c850",
    ELECTRIC: "#f8d030",
    POISON:   "#a040a0",
    GROUND:   "#e0c068",
    FLYING:   "#a890f0",
    BUG:      "#a8b820",
    ROCK:     "#b8a038",
    PSYCHIC:  "#f85888",
    FIGHTING: "#c03028"
  };

  // Gen 1 Type Effectiveness Chart (only non-1x entries)
  const TYPE_CHART = {
    NORMAL:   { ROCK: 0.5 },
    FIRE:     { FIRE: 0.5, WATER: 0.5, GRASS: 2, BUG: 2, ROCK: 0.5 },
    WATER:    { FIRE: 2, WATER: 0.5, GRASS: 0.5, GROUND: 2, ROCK: 2 },
    GRASS:    { FIRE: 0.5, WATER: 2, GRASS: 0.5, POISON: 0.5, GROUND: 2, FLYING: 0.5, BUG: 0.5, ROCK: 2 },
    ELECTRIC: { WATER: 2, GRASS: 0.5, ELECTRIC: 0.5, GROUND: 0, FLYING: 2 },
    POISON:   { GRASS: 2, POISON: 0.5, GROUND: 0.5, BUG: 2, ROCK: 0.5 },
    GROUND:   { FIRE: 2, GRASS: 0.5, ELECTRIC: 2, POISON: 2, FLYING: 0, BUG: 0.5, ROCK: 2 },
    FLYING:   { GRASS: 2, ELECTRIC: 0.5, BUG: 2, ROCK: 0.5 },
    BUG:      { FIRE: 0.5, GRASS: 2, POISON: 2, FLYING: 0.5 },
    ROCK:     { FIRE: 2, GROUND: 0.5, FLYING: 2, BUG: 2 },
    PSYCHIC:  { FIGHTING: 2, POISON: 2, PSYCHIC: 0.5 },
    FIGHTING: { NORMAL: 2, ROCK: 2, POISON: 0.5, FLYING: 0.5, PSYCHIC: 0.5, BUG: 0.5 },

    route_19: [[20,"tentacool"],[25,"tentacool"],[30,"tentacool"],[35,"tentacruel"]],
    route_20: [[20,"tentacool"],[25,"tentacool"],[30,"tentacool"],[35,"tentacruel"]],
    route_21: [[21,"tangela"],[28,"tangela"],[30,"tentacool"],[32,"pidgeotto"],[35,"tentacruel"]],
    seafoam_islands_1f: [[30,"seel"],[30,"slowpoke"],[30,"shellder"],[30,"horsea"],[28,"krabby"],[30,"psyduck"],[32,"golduck"]],
    seafoam_islands_b4f: [[32,"seel"],[37,"dewgong"],[32,"slowpoke"],[37,"slowbro"],[34,"kingler"],[34,"seadra"],[36,"golduck"]],
    pokemon_mansion_1f: [[32,"koffing"],[30,"vulpix"],[34,"growlithe"],[34,"ponyta"],[32,"grimer"],[37,"weezing"]],
    pokemon_mansion_b1f: [[33,"koffing"],[34,"ponyta"],[35,"grimer"],[38,"magmar"],[39,"weezing"],[39,"muk"],[35,"ditto"]],
    route_23: [[36,"fearow"],[38,"arbok"],[38,"sandslash"],[41,"ditto"],[43,"fearow"]],
    victory_road_1f: [[36,"machoke"],[38,"graveler"],[39,"onix"],[40,"golbat"],[41,"marowak"],[42,"venomoth"]],
    victory_road_2f: [[38,"machoke"],[40,"graveler"],[41,"onix"],[42,"golbat"],[43,"marowak"],[44,"rhyhorn"]],
    power_plant: [[24,"pikachu"],[30,"magnemite"],[32,"voltorb"],[35,"magneton"],[36,"electabuzz"],[36,"raichu"]],
    cerulean_cave_1f: [[49,"golbat"],[52,"hypno"],[52,"magneton"],[53,"dodrio"],[54,"venomoth"],[55,"kadabra"],[55,"rhydon"],[55,"ditto"],[56,"chansey"]],
    cerulean_cave_b1f: [[55,"rhydon"],[55,"marowak"],[55,"electrode"],[56,"chansey"],[57,"parasect"],[58,"raichu"],[60,"ditto"],[64,"lickitung"]],

  };

  function getEffectiveness(moveType, defTypes) {
    let mult = 1;
    const row = TYPE_CHART[moveType] || {};
    for (const dt of defTypes) {
      if (row[dt] !== undefined) mult *= row[dt];
    }
    return mult;
  }

  // Gen 1 Special vs Physical is determined by Move Type
  const SPECIAL_TYPES = new Set(["FIRE", "WATER", "GRASS", "ELECTRIC", "PSYCHIC", "ICE", "DRAGON"]);

  const MOVES = {
    tackle:      { name: "TACKLE",       type: "NORMAL",   power: 35, acc: 95,  pp: 35, vfx: "tackle" },
    scratch:     { name: "SCRATCH",      type: "NORMAL",   power: 40, acc: 100, pp: 35, vfx: "scratch" },
    pound:       { name: "POUND",        type: "NORMAL",   power: 40, acc: 100, pp: 35, vfx: "tackle" },
    quickattack: { name: "QUICK ATTACK", type: "NORMAL",   power: 40, acc: 100, pp: 30, priority: 1, vfx: "quick" },
    growl:       { name: "GROWL",        type: "NORMAL",   power: 0,  acc: 100, pp: 40, stat: { target: "foe", stat: "atk", delta: -1 }, vfx: "growl" },
    tailwhip:    { name: "TAIL WHIP",    type: "NORMAL",   power: 0,  acc: 100, pp: 30, stat: { target: "foe", stat: "def", delta: -1 }, vfx: "tailwhip" },
    leer:        { name: "LEER",         type: "NORMAL",   power: 0,  acc: 100, pp: 30, stat: { target: "foe", stat: "def", delta: -1 }, vfx: "leer" },
    defensecurl: { name: "DEFENSE CURL", type: "NORMAL",   power: 0,  acc: 100, pp: 40, stat: { target: "self", stat: "def", delta: 1 }, vfx: "buff" },
    harden:      { name: "HARDEN",       type: "NORMAL",   power: 0,  acc: 100, pp: 30, stat: { target: "self", stat: "def", delta: 1 }, vfx: "buff" },
    sandattack:  { name: "SAND-ATTACK",  type: "NORMAL",   power: 0,  acc: 100, pp: 15, stat: { target: "foe", stat: "acc", delta: -1 }, vfx: "sand" },
    ember:       { name: "EMBER",        type: "FIRE",     power: 40, acc: 100, pp: 25, status: { type: "BRN", chance: 0.1 }, vfx: "fire" },
    watergun:    { name: "WATER GUN",    type: "WATER",    power: 40, acc: 100, pp: 25, vfx: "water" },
    bubble:      { name: "BUBBLE",       type: "WATER",    power: 20, acc: 100, pp: 30, vfx: "water" },
    vinewhip:    { name: "VINE WHIP",    type: "GRASS",    power: 35, acc: 100, pp: 10, vfx: "grass" },
    leechseed:   { name: "LEECH SEED",   type: "GRASS",    power: 0,  acc: 90,  pp: 10, leech: true, vfx: "grass" },
    thundershock:{ name: "THUNDERSHOCK", type: "ELECTRIC", power: 40, acc: 100, pp: 30, status: { type: "PAR", chance: 0.1 }, vfx: "electric" },
    thunderwave: { name: "THUNDER WAVE", type: "ELECTRIC", power: 0,  acc: 100, pp: 20, status: { type: "PAR", chance: 1.0 }, vfx: "electric" },
    poisonsting: { name: "POISON STING", type: "POISON",   power: 15, acc: 100, pp: 35, status: { type: "PSN", chance: 0.2 }, vfx: "poison" },
    stringshot:  { name: "STRING SHOT",  type: "BUG",      power: 0,  acc: 95,  pp: 40, stat: { target: "foe", stat: "spd", delta: -1 }, vfx: "string" },
    peck:        { name: "PECK",         type: "FLYING",   power: 35, acc: 100, pp: 35, vfx: "flying" },
    hornattack:  { name: "HORN ATTACK",  type: "NORMAL",   power: 65, acc: 100, pp: 25, vfx: "tackle" },
    doublekick:  { name: "DOUBLE KICK",  type: "NORMAL",   power: 60, acc: 100, pp: 30, vfx: "tackle" },
    gust:        { name: "GUST",         type: "NORMAL",   power: 40, acc: 100, pp: 35, vfx: "wind" },
    rockthrow:   { name: "ROCK THROW",   type: "ROCK",     power: 50, acc: 65,  pp: 15, vfx: "rock" },
    screech:     { name: "SCREECH",      type: "NORMAL",   power: 0,  acc: 85,  pp: 40, stat: { target: "foe", stat: "def", delta: -2 }, vfx: "growl" },
    bind:        { name: "BIND",         type: "NORMAL",   power: 25, acc: 85,  pp: 20, vfx: "tackle" },
    bide:        { name: "BIDE",         type: "NORMAL",   power: 45, acc: 100, pp: 10, vfx: "bide" },
    bubblebeam:  { name: "BUBBLEBEAM",   type: "WATER",    power: 65, acc: 100, pp: 20, vfx: "water" },
    leechlife:   { name: "LEECH LIFE",   type: "BUG",      power: 20, acc: 100, pp: 15, vfx: "bug" },
    bite:        { name: "BITE",         type: "NORMAL",   power: 60, acc: 100, pp: 25, vfx: "scratch" },
    sing:        { name: "SING",         type: "NORMAL",   power: 0,  acc: 55,  pp: 15, stat: { target: "foe", stat: "spd", delta: -2 }, vfx: "growl" },
    absorb:      { name: "ABSORB",       type: "GRASS",    power: 20, acc: 100, pp: 20, vfx: "grass" },
    confusion:   { name: "CONFUSION",    type: "PSYCHIC",  power: 50, acc: 100, pp: 25, vfx: "psychic" },
    karatechop:  { name: "KARATE CHOP",  type: "FIGHTING", power: 50, acc: 100, pp: 25, vfx: "fighting" },
    splash:      { name: "SPLASH",       type: "NORMAL",   power: 0,  acc: 100, pp: 40, vfx: "water" },
    wrap:        { name: "WRAP",         type: "NORMAL",   power: 25, acc: 85,  pp: 20, vfx: "string" },
    hyperfang:   { name: "HYPER FANG",   type: "NORMAL",   power: 80, acc: 90,  pp: 15, vfx: "scratch" },
    cut:         { name: "CUT",          type: "NORMAL",   power: 50, acc: 95,  pp: 30, vfx: "scratch" },
    dig:         { name: "DIG",          type: "GROUND",   power: 100,acc: 100, pp: 10, vfx: "dig" },
    thunderbolt: { name: "THUNDERBOLT",  type: "ELECTRIC", power: 95, acc: 100, pp: 15, status: { type: "PAR", chance: 0.1 }, vfx: "electric" },
    thunder:     { name: "THUNDER",      type: "ELECTRIC", power: 120,acc: 70,  pp: 10, status: { type: "PAR", chance: 0.1 }, vfx: "thunder" },
    sonicboom:   { name: "SONICBOOM",    type: "NORMAL",   power: 45, acc: 90,  pp: 20, vfx: "wind" },
    selfdestruct:{ name: "SELFDESTRUCT", type: "NORMAL",   power: 130,acc: 100, pp: 5,  vfx: "explosion" },
    sludge:      { name: "SLUDGE",       type: "POISON",   power: 65, acc: 100, pp: 20, status: { type: "PSN", chance: 0.3 }, vfx: "poison" },
    smog:        { name: "SMOG",         type: "POISON",   power: 20, acc: 70,  pp: 20, status: { type: "PSN", chance: 0.4 }, vfx: "poison" },
    acid:        { name: "ACID",         type: "POISON",   power: 40, acc: 100, pp: 30, stat: { target: "foe", stat: "def", delta: -1 }, vfx: "poison" },
    psybeam:     { name: "PSYBEAM",      type: "PSYCHIC",  power: 65, acc: 100, pp: 20, vfx: "psychic" },
    hypnosis:    { name: "HYPNOSIS",     type: "PSYCHIC",  power: 0,  acc: 60,  pp: 20, stat: { target: "foe", stat: "spd", delta: -2 }, vfx: "electric" },
    lowkick:     { name: "LOW KICK",     type: "FIGHTING", power: 50, acc: 90,  pp: 20, vfx: "fighting" },
    stomp:       { name: "STOMP",        type: "NORMAL",   power: 65, acc: 100, pp: 20, vfx: "tackle" },
    flamethrower:{ name: "FLAMETHROWER", type: "FIRE",     power: 95, acc: 100, pp: 15, status: { type: "BRN", chance: 0.1 }, vfx: "fire" },
    megapunch:   { name: "MEGA PUNCH",   type: "NORMAL",   power: 80, acc: 85,  pp: 20, vfx: "tackle" },
    megadrain:   { name: "MEGA DRAIN",   type: "GRASS",    power: 40, acc: 100, pp: 10, vfx: "grass" },
    razorleaf:   { name: "RAZOR LEAF",   type: "GRASS",    power: 55, acc: 95,  pp: 25, vfx: "grass" },
    petaldance:  { name: "PETAL DANCE",  type: "GRASS",    power: 70, acc: 100, pp: 20, vfx: "grass" },
    sleeppowder: { name: "SLEEP POWDER", type: "GRASS",    power: 0,  acc: 75,  pp: 15, stat: { target: "foe", stat: "spd", delta: -2 }, vfx: "grass" },
    stunspore:   { name: "STUN SPORE",   type: "GRASS",    power: 0,  acc: 75,  pp: 30, status: { type: "PAR", chance: 1.0 }, vfx: "grass" },
    nightshade:  { name: "NIGHT SHADE",  type: "GHOST",    power: 50, acc: 100, pp: 15, vfx: "ghost" },
    lick:        { name: "LICK",         type: "GHOST",    power: 20, acc: 100, pp: 30, status: { type: "PAR", chance: 0.3 }, vfx: "ghost" },
    confuseray:  { name: "CONFUSE RAY",  type: "GHOST",    power: 0,  acc: 100, pp: 10, stat: { target: "foe", stat: "acc", delta: -2 }, vfx: "electric" },
    boneclub:    { name: "BONE CLUB",    type: "GROUND",   power: 65, acc: 85,  pp: 20, vfx: "rock" },
    bonemerang:  { name: "BONEMERANG",   type: "GROUND",   power: 90, acc: 90,  pp: 10, vfx: "rock" },
    earthquake:  { name: "EARTHQUAKE",   type: "GROUND",   power: 100,acc: 100, pp: 10, vfx: "earthquake" },
    bodyslam:    { name: "BODY SLAM",    type: "NORMAL",   power: 85, acc: 100, pp: 15, status: { type: "PAR", chance: 0.3 }, vfx: "tackle" },
    payday:      { name: "PAY DAY",      type: "NORMAL",   power: 40, acc: 100, pp: 20, vfx: "quick" },
    flash:       { name: "FLASH",        type: "NORMAL",   power: 0,  acc: 70,  pp: 20, stat: { target: "foe", stat: "acc", delta: -1 }, vfx: "electric" },
    swift:       { name: "SWIFT",        type: "NORMAL",   power: 60, acc: 100, pp: 20, vfx: "quick" },
    dragonrage:  { name: "DRAGON RAGE",  type: "DRAGON",   power: 55, acc: 100, pp: 10, vfx: "dragon" },
    hydro_pump:  { name: "HYDRO PUMP",   type: "WATER",    power: 110,acc: 80,  pp: 5,  vfx: "water" },
    slash:       { name: "SLASH",        type: "NORMAL",   power: 70, acc: 100, pp: 20, vfx: "scratch" },
    cometpunch:  { name: "COMET PUNCH",  type: "NORMAL",   power: 55, acc: 85,  pp: 15, vfx: "tackle" },
    wingattack:  { name: "WING ATTACK",  type: "FLYING",   power: 60, acc: 100, pp: 35, vfx: "flying" },
    disable: { name: "DISABLE", type: "NORMAL", power: 0, acc: 55, pp: 20, vfx: "hit" },
    recover: { name: "RECOVER", type: "NORMAL", power: 0, acc: 100, pp: 20, heal: true, vfx: "hit" },
    psychic: { name: "PSYCHIC", type: "PSYCHIC", power: 90, acc: 100, pp: 10, vfx: "psychic_sig" },
    reflect: { name: "REFLECT", type: "PSYCHIC", power: 0, acc: 100, pp: 20, vfx: "psychic" },
    lightscreen: { name: "LIGHT SCREEN", type: "PSYCHIC", power: 0, acc: 100, pp: 30, vfx: "psychic" },
    explosion: { name: "EXPLOSION", type: "NORMAL", power: 170, acc: 100, pp: 5, vfx: "explosion" },
    firepunch: { name: "FIRE PUNCH", type: "FIRE", power: 75, acc: 100, pp: 15, vfx: "fire" },
    icepunch: { name: "ICE PUNCH", type: "ICE", power: 75, acc: 100, pp: 15, vfx: "ice" },
    thunderpunch: { name: "THUNDERPUNCH", type: "ELECTRIC", power: 75, acc: 100, pp: 15, vfx: "electric" },
    counter: { name: "COUNTER", type: "FIGHTING", power: 1, acc: 100, pp: 20, vfx: "hit" },
    rollingkick: { name: "ROLLING KICK", type: "FIGHTING", power: 60, acc: 85, pp: 15, vfx: "hit" },
    jumpkick: { name: "JUMP KICK", type: "FIGHTING", power: 70, acc: 95, pp: 25, vfx: "hit" },
    focusenergy: { name: "FOCUS ENERGY", type: "NORMAL", power: 0, acc: 100, pp: 30, vfx: "hit" },
    hijumpkick: { name: "HI JUMP KICK", type: "FIGHTING", power: 85, acc: 90, pp: 20, vfx: "fighting" },
    megakick: { name: "MEGA KICK", type: "NORMAL", power: 120, acc: 75, pp: 5, vfx: "hit" },
    headbutt: { name: "HEADBUTT", type: "NORMAL", power: 70, acc: 100, pp: 15, vfx: "hit" },
    poisongas: { name: "POISON GAS", type: "POISON", power: 0, acc: 55, pp: 40, vfx: "poison" },
    meditate: { name: "MEDITATE", type: "PSYCHIC", power: 0, acc: 100, pp: 40, vfx: "psychic" },
    seismictoss: { name: "SEISMIC TOSS", type: "FIGHTING", power: 1, acc: 100, pp: 20, vfx: "fighting" },
    submission: { name: "SUBMISSION", type: "FIGHTING", power: 80, acc: 80, pp: 25, vfx: "fighting" },
    furyswipes: { name: "FURY SWIPES", type: "NORMAL", power: 18, acc: 80, pp: 15, vfx: "hit" },
    thrash: { name: "THRASH", type: "NORMAL", power: 90, acc: 100, pp: 20, vfx: "hit" },
    withdraw: { name: "WITHDRAW", type: "WATER", power: 0, acc: 100, pp: 40, vfx: "water" },
    amnesia: { name: "AMNESIA", type: "PSYCHIC", power: 0, acc: 100, pp: 20, vfx: "psychic" },
    poisonpowder: { name: "POISONPOWDER", type: "POISON", power: 0, acc: 75, pp: 35, vfx: "poison" },
    mist: { name: "MIST", type: "ICE", power: 0, acc: 100, pp: 30, vfx: "ice" },
    icebeam: { name: "ICE BEAM", type: "ICE", power: 95, acc: 100, pp: 10, vfx: "ice" },
    whirlwind: { name: "WHIRLWIND", type: "NORMAL", power: 0, acc: 85, pp: 20, vfx: "hit" },
    agility: { name: "AGILITY", type: "PSYCHIC", power: 0, acc: 100, pp: 30, vfx: "psychic" },
    mirrormove: { name: "MIRROROVE", type: "FLYING", power: 0, acc: 100, pp: 20, vfx: "wind" },
    rage: { name: "RAGE", type: "NORMAL", power: 20, acc: 100, pp: 20, vfx: "hit" },
    firespin: { name: "FIRE SPIN", type: "FIRE", power: 15, acc: 70, pp: 15, vfx: "fire" },
    skullbash: { name: "SKULL BASH", type: "NORMAL", power: 100, acc: 100, pp: 15, vfx: "hit" },
    growth: { name: "GROWTH", type: "NORMAL", power: 0, acc: 100, pp: 40, vfx: "hit" },
    solarbeam: { name: "SOLARBEAM", type: "GRASS", power: 120, acc: 100, pp: 10, vfx: "solar_beam" },
    furyattack: { name: "FURY ATTACK", type: "NORMAL", power: 15, acc: 85, pp: 20, vfx: "hit" },
    horndrill: { name: "HORN DRILL", type: "NORMAL", power: 1, acc: 30, pp: 5, vfx: "hit" },
    takedown: { name: "TAKE DOWN", type: "NORMAL", power: 90, acc: 85, pp: 20, vfx: "hit" },
    supersonic: { name: "SUPERSONIC", type: "NORMAL", power: 0, acc: 55, pp: 20, vfx: "hit" },
    waterfall: { name: "WATERFALL", type: "WATER", power: 80, acc: 100, pp: 15, vfx: "water" },
    smokescreen: { name: "SMOKESCREEN", type: "NORMAL", power: 0, acc: 100, pp: 20, vfx: "hit" },
    vicegrip: { name: "VICEGRIP", type: "NORMAL", power: 55, acc: 100, pp: 30, vfx: "hit" },
    guillotine: { name: "GUILLOTINE", type: "NORMAL", power: 1, acc: 30, pp: 5, vfx: "hit" },
    crabhammer: { name: "CRABHAMMER", type: "WATER", power: 90, acc: 85, pp: 10, vfx: "water" },
    aurorabeam: { name: "AURORA BEAM", type: "ICE", power: 65, acc: 100, pp: 20, vfx: "ice" },
    rest: { name: "REST", type: "PSYCHIC", power: 0, acc: 100, pp: 10, heal: true, vfx: "psychic" },
    spikecannon: { name: "SPIKE CANNON", type: "NORMAL", power: 20, acc: 100, pp: 15, vfx: "hit" },
    doubleslap: { name: "DOUBLESLAP", type: "NORMAL", power: 15, acc: 85, pp: 10, vfx: "hit" },
    blizzard: { name: "BLIZZARD", type: "ICE", power: 120, acc: 90, pp: 5, vfx: "blizzard" },
    teleport: { name: "TELEPORT", type: "PSYCHIC", power: 0, acc: 100, pp: 20, vfx: "psychic" },
    barrier: { name: "BARRIER", type: "PSYCHIC", power: 0, acc: 100, pp: 30, vfx: "psychic" },
    roar: { name: "ROAR", type: "NORMAL", power: 0, acc: 100, pp: 20, vfx: "hit" },
    clamp: { name: "CLAMP", type: "WATER", power: 35, acc: 75, pp: 10, vfx: "water" },
    lovelykiss: { name: "LOVELY KISS", type: "NORMAL", power: 0, acc: 75, pp: 10, status: { type: "SLP", chance: 1 }, vfx: "hit" },
    barrage: { name: "BARRAGE", type: "NORMAL", power: 15, acc: 85, pp: 20, vfx: "hit" },

    fireblast:   { name: "FIRE BLAST",  type: "FIRE",     power: 120, acc: 85,  pp: 5,  status: { type: "BRN", chance: 0.3 }, vfx: "fire_blast" },
    fissure:     { name: "FISSURE",     type: "GROUND",   power: 150, acc: 30,  pp: 5,  vfx: "rock" },
    surf:        { name: "SURF",        type: "WATER",    power: 95,  acc: 100, pp: 15, vfx: "surf" },
    strength:    { name: "STRENGTH",    type: "NORMAL",   power: 80,  acc: 100, pp: 15, vfx: "normal" },
    rockslide:   { name: "ROCK SLIDE",  type: "ROCK",     power: 75,  acc: 90,  pp: 10, vfx: "rock" },
    hyperbeam:   { name: "HYPER BEAM",  type: "NORMAL",   power: 150, acc: 90,  pp: 5,  vfx: "hyper_beam" },
    skyattack:   { name: "SKY ATTACK",  type: "FLYING",   power: 140, acc: 90,  pp: 5,  vfx: "flying" },
    drillpeck:   { name: "DRILL PECK",  type: "FLYING",   power: 80,  acc: 100, pp: 20, vfx: "flying" },
    hydropump:   { name: "HYDRO PUMP",  type: "WATER",    power: 120, acc: 80,  pp: 5,  vfx: "hydro_pump" },
    blizzard:    { name: "BLIZZARD",    type: "ICE",      power: 120, acc: 90,  pp: 5,  vfx: "blizzard" },
    icebeam:     { name: "ICE BEAM",    type: "ICE",      power: 95,  acc: 100, pp: 10, vfx: "ice" },
    earthquake:  { name: "EARTHQUAKE",  type: "GROUND",   power: 100, acc: 100, pp: 10, vfx: "earthquake" },
    thunder:     { name: "THUNDER",     type: "ELECTRIC", power: 120, acc: 70,  pp: 10, status: { type: "PAR", chance: 0.1 }, vfx: "thunder" },
    psychic:     { name: "PSYCHIC",     type: "PSYCHIC",  power: 90,  acc: 100, pp: 10, vfx: "psychic_sig" },
    dragonrage:  { name: "DRAGON RAGE", type: "DRAGON",   power: 65,  acc: 100, pp: 10, vfx: "dragon" },
    transform:   { name: "TRANSFORM",   type: "NORMAL",   power: 0,   acc: 100, pp: 10, stat: { target: "self", stat: "atk", delta: 1 }, vfx: "normal" },
  };

  // Species base stats (Gen 1 authentic!), catch rate, base EXP, learnsets
  const SPECIES = {
    bulbasaur: {
      num: 1, name: "BULBASAUR", types: ["GRASS", "POISON"],
      hp: 45, atk: 49, def: 49, spd: 45, spc: 65, catchRate: 45, baseExp: 64,
      learnset: [[1, "tackle"], [1, "growl"], [7, "leechseed"], [13, "vinewhip"]],
      evolve: { level: 16, to: "ivysaur" },
      dex: "A strange seed was planted on its back at birth. The plant sprouts and grows with this POKéMON."
    },
    ivysaur: {
      num: 2, name: "IVYSAUR", types: ["GRASS", "POISON"],
      hp: 60, atk: 62, def: 63, spd: 60, spc: 80, catchRate: 45, baseExp: 141,
      learnset: [[1, "tackle"], [1, "growl"], [7, "leechseed"], [13, "vinewhip"]],
      dex: "When the bulb on its back grows large, it appears to lose the ability to stand on its hind legs."
    },
    charmander: {
      num: 4, name: "CHARMANDER", types: ["FIRE"],
      hp: 39, atk: 52, def: 43, spd: 65, spc: 50, catchRate: 45, baseExp: 65,
      learnset: [[1, "scratch"], [1, "growl"], [9, "ember"], [15, "leer"]],
      evolve: { level: 16, to: "charmeleon" },
      dex: "Obviously prefers hot places. When it rains, steam is said to spout from the tip of its tail."
    },
    charmeleon: {
      num: 5, name: "CHARMELEON", types: ["FIRE"],
      hp: 58, atk: 64, def: 58, spd: 80, spc: 65, catchRate: 45, baseExp: 142,
      learnset: [[1, "scratch"], [1, "growl"], [9, "ember"], [15, "leer"]],
      evolve: { level: 36, to: "charizard" },
      dex: "When it swings its burning tail, it elevates the temperature to unbearably high levels."
    },
    squirtle: {
      num: 7, name: "SQUIRTLE", types: ["WATER"],
      hp: 44, atk: 48, def: 65, spd: 43, spc: 50, catchRate: 45, baseExp: 66,
      learnset: [[1, "tackle"], [1, "tailwhip"], [8, "bubble"], [15, "watergun"]],
      evolve: { level: 16, to: "wartortle" },
      dex: "After birth, its back swells and hardens into a shell. Powerfully sprays foam from its mouth."
    },
    wartortle: {
      num: 8, name: "WARTORTLE", types: ["WATER"],
      hp: 59, atk: 63, def: 80, spd: 58, spc: 65, catchRate: 45, baseExp: 143,
      learnset: [[1, "tackle"], [1, "tailwhip"], [8, "bubble"], [15, "watergun"]],
      dex: "Often hides in water to stalk unwary prey. For swimming fast, it moves its ears to maintain balance."
    },
    caterpie: {
      num: 10, name: "CATERPIE", types: ["BUG"],
      hp: 45, atk: 30, def: 35, spd: 45, spc: 20, catchRate: 255, baseExp: 53,
      learnset: [[1, "tackle"], [1, "stringshot"]],
      evolve: { level: 7, to: "metapod" },
      dex: "Its short feet are tipped with suction pads that enable it to tirelessly climb slopes and walls."
    },
    metapod: {
      num: 11, name: "METAPOD", types: ["BUG"],
      hp: 50, atk: 20, def: 55, spd: 30, spc: 25, catchRate: 120, baseExp: 72,
      learnset: [[1, "harden"], [7, "harden"]],
      dex: "This POKéMON is vulnerable to attack while its shell is soft, exposing its weak and tender body."
    },
    weedle: {
      num: 13, name: "WEEDLE", types: ["BUG", "POISON"],
      hp: 40, atk: 35, def: 30, spd: 50, spc: 20, catchRate: 255, baseExp: 52,
      learnset: [[1, "poisonsting"], [1, "stringshot"]],
      evolve: { level: 7, to: "kakuna" },
      dex: "Often found in forests, eating leaves. It has a sharp venomous stinger on its head."
    },
    kakuna: {
      num: 14, name: "KAKUNA", types: ["BUG", "POISON"],
      hp: 45, atk: 25, def: 50, spd: 35, spc: 25, catchRate: 120, baseExp: 71,
      learnset: [[1, "harden"], [7, "harden"]],
      dex: "Almost incapable of moving, this POKéMON can only harden its shell to protect itself from predators."
    },
    pidgey: {
      num: 16, name: "PIDGEY", types: ["NORMAL", "FLYING"],
      hp: 40, atk: 45, def: 40, spd: 56, spc: 35, catchRate: 255, baseExp: 55,
      learnset: [[1, "gust"], [5, "sandattack"], [12, "quickattack"]],
      dex: "A common sight in forests and woods. It flaps its wings at ground level to kick up blinding sand."
    },
    rattata: {
      num: 19, name: "RATTATA", types: ["NORMAL"],
      hp: 30, atk: 56, def: 35, spd: 72, spc: 25, catchRate: 255, baseExp: 57,
      learnset: [[1, "tackle"], [1, "tailwhip"], [7, "quickattack"], [14, "hyperfang"]],
      dex: "Bites anything when it attacks. Small and very quick, it is a common sight in many places."
    },

    spearow: {
      num: 21, name: "SPEAROW", types: ["NORMAL", "FLYING"],
      hp: 40, atk: 60, def: 30, spd: 70, spc: 31, catchRate: 255, baseExp: 58,
      learnset: [[1, "peck"], [1, "growl"], [9, "leer"]],
      dex: "Eats bugs in grassy areas. It has to flap its short wings at high speed to stay airborne."
    },
    nidoranf: {
      num: 29, name: "NIDORAN♀", types: ["POISON"],
      hp: 55, atk: 47, def: 52, spd: 41, spc: 40, catchRate: 235, baseExp: 59,
      learnset: [[1, "growl"], [1, "tackle"], [8, "scratch"], [14, "poisonsting"]],
      dex: "Although small, its venomous barbs render this POKéMON dangerous. The female has smaller horns."
    },
    nidoranm: {
      num: 32, name: "NIDORAN♂", types: ["POISON"],
      hp: 46, atk: 57, def: 40, spd: 50, spc: 40, catchRate: 235, baseExp: 60,
      learnset: [[1, "leer"], [1, "tackle"], [8, "hornattack"], [14, "poisonsting"]],
      dex: "Stiffens its ears to sense danger. The larger its horns, the more powerful its secreted venom."
    },
    pikachu: {
      num: 25, name: "PIKACHU", types: ["ELECTRIC"],
      hp: 35, atk: 55, def: 30, spd: 90, spc: 50, catchRate: 190, baseExp: 82,
      learnset: [[1, "thundershock"], [1, "growl"], [9, "thunderwave"], [16, "quickattack"]],
      dex: "When several of these POKéMON gather, their electricity could build and cause lightning storms."
    },
    sandshrew: {
      num: 27, name: "SANDSHREW", types: ["GROUND"],
      hp: 50, atk: 75, def: 85, spd: 40, spc: 30, catchRate: 255, baseExp: 93,
      learnset: [[1, "scratch"], [10, "sandattack"]],
      dex: "Burrows deep underground in arid locations far from water. It only emerges to hunt for food."
    },
    nidorino: {
      num: 33, name: "NIDORINO", types: ["POISON"],
      hp: 61, atk: 72, def: 57, spd: 65, spc: 55, catchRate: 120, baseExp: 118,
      learnset: [[1, "leer"], [1, "tackle"], [8, "poisonsting"]],
      dex: "An aggressive POKéMON that is quick to attack. The horn on its head secretes a powerful venom."
    },
    diglett: {
      num: 50, name: "DIGLETT", types: ["GROUND"],
      hp: 10, atk: 55, def: 25, spd: 95, spc: 45, catchRate: 255, baseExp: 81,
      learnset: [[1, "scratch"], [15, "growl"]],
      dex: "Lives about one yard underground where it feeds on plant roots. It sometimes appears above ground."
    },
    geodude: {
      num: 74, name: "GEODUDE", types: ["ROCK", "GROUND"],
      hp: 40, atk: 80, def: 100, spd: 20, spc: 30, catchRate: 255, baseExp: 86,
      learnset: [[1, "tackle"], [11, "defensecurl"], [16, "rockthrow"]],
      dex: "Found in fields and mountains. Mistaking them for boulders, people often step or trip on them."
    },

    butterfree: { num: 12, name: "BUTTERFREE", types: ["BUG","FLYING"], hp:60, atk:45, def:50, spd:70, spc:80, catchRate:45, baseExp:160, learnset:[[1,"confusion"],[12,"poisonsting"]], dex:"In battle, it flaps its wings at high speed to release highly toxic dust into the air." },
    beedrill:   { num: 15, name: "BEEDRILL",   types: ["BUG","POISON"], hp:65, atk:80, def:40, spd:75, spc:45, catchRate:45, baseExp:159, learnset:[[1,"poisonsting"],[12,"hornattack"]], dex:"Flies at high speed and attacks using its large venomous stingers on its forelegs and tail." },
    pidgeotto:  { num: 17, name: "PIDGEOTTO",  types: ["NORMAL","FLYING"], hp:63, atk:60, def:55, spd:71, spc:50, catchRate:120, baseExp:113, learnset:[[1,"gust"],[5,"sandattack"],[12,"quickattack"]], dex:"Very protective of its sprawling territorial area, this POKéMON will fiercely peck at any intruder." },
    ekans:      { num: 23, name: "EKANS",      types: ["POISON"], hp:35, atk:60, def:44, spd:55, spc:40, catchRate:255, baseExp:62, learnset:[[1,"wrap"],[1,"leer"],[10,"poisonsting"],[17,"bite"]], dex:"Moves silently and stealthily. Eats the eggs of birds, such as PIDGEY and SPEAROW, whole." },
    clefairy:   { num: 35, name: "CLEFAIRY",   types: ["NORMAL"], hp:70, atk:45, def:48, spd:35, spc:60, catchRate:150, baseExp:68, learnset:[[1,"pound"],[1,"growl"],[13,"sing"]], dex:"Its magical and cute appeal has many admirers. It is rare and found only in certain areas." },
    jigglypuff: { num: 39, name: "JIGGLYPUFF", types: ["NORMAL"], hp:115, atk:45, def:20, spd:20, spc:25, catchRate:170, baseExp:76, learnset:[[1,"sing"],[9,"pound"],[14,"defensecurl"]], dex:"When its huge eyes light up, it sings a mysteriously soothing melody that lulls its enemies to sleep." },
    zubat:      { num: 41, name: "ZUBAT",      types: ["POISON","FLYING"], hp:40, atk:45, def:35, spd:55, spc:40, catchRate:255, baseExp:54, learnset:[[1,"leechlife"],[10,"bite"]], dex:"Forms colonies in perpetually dark places. Uses ultrasonic waves to identify and approach targets." },
    oddish:     { num: 43, name: "ODDISH",     types: ["GRASS","POISON"], hp:45, atk:50, def:55, spd:30, spc:75, catchRate:255, baseExp:78, learnset:[[1,"absorb"],[15,"poisonsting"]], dex:"During the day, it keeps its face buried in the ground. At night, it wanders around sowing its seeds." },
    paras:      { num: 46, name: "PARAS",      types: ["BUG","GRASS"], hp:35, atk:70, def:55, spd:25, spc:55, catchRate:190, baseExp:70, learnset:[[1,"scratch"],[13,"leechlife"]], dex:"Burrows to suck tree roots. The mushrooms on its back grow by drawing nutrients from the bug host." },
    psyduck:    { num: 54, name: "PSYDUCK",    types: ["WATER"], hp:50, atk:52, def:48, spd:55, spc:50, catchRate:190, baseExp:80, learnset:[[1,"scratch"],[10,"tailwhip"],[16,"watergun"]], dex:"While lulling its enemies with its vacant look, this wily POKéMON will use psychokinetic powers." },
    mankey:     { num: 56, name: "MANKEY",     types: ["FIGHTING"], hp:40, atk:80, def:35, spd:70, spc:35, catchRate:190, baseExp:74, learnset:[[1,"scratch"],[1,"leer"],[15,"karatechop"]], dex:"Extremely quick to anger. It could be docile one moment then thrashing away the next instant." },
    abra:       { num: 63, name: "ABRA",       types: ["PSYCHIC"], hp:25, atk:20, def:15, spd:90, spc:105, catchRate:200, baseExp:73, learnset:[[1,"confusion"]], dex:"Using its ability to read minds, it will identify impending danger and TELEPORT to safety." },
    bellsprout: { num: 69, name: "BELLSPROUT", types: ["GRASS","POISON"], hp:50, atk:75, def:35, spd:40, spc:70, catchRate:255, baseExp:84, learnset:[[1,"vinewhip"],[13,"wrap"]], dex:"A carnivorous POKéMON that traps and eats bugs. It uses its root feet to soak up needed moisture." },
    shellder:   { num: 90, name: "SHELLDER",   types: ["WATER"], hp:30, atk:65, def:100, spd:40, spc:45, catchRate:190, baseExp:97, learnset:[[1,"tackle"],[1,"harden"],[14,"watergun"]], dex:"Its hard shell repels any kind of attack. It is vulnerable only when its shell is open." },
    krabby:     { num: 98, name: "KRABBY",     types: ["WATER"], hp:30, atk:105, def:90, spd:50, spc:25, catchRate:225, baseExp:115, learnset:[[1,"bubble"],[1,"leer"],[16,"vicegrip" in {} ? "tackle" : "scratch"]], dex:"Its pincers are not only powerful weapons, they are used for balance when walking sideways." },
    horsea:     { num: 116, name: "HORSEA",    types: ["WATER"], hp:30, atk:40, def:70, spd:60, spc:70, catchRate:225, baseExp:83, learnset:[[1,"bubble"],[14,"watergun"]], dex:"Known to shoot down flying bugs with precision blasts of ink from the surface of the water." },
    goldeen:    { num: 118, name: "GOLDEEN",   types: ["WATER"], hp:45, atk:67, def:60, spd:63, spc:50, catchRate:225, baseExp:111, learnset:[[1,"peck"],[1,"tailwhip"],[15,"watergun"]], dex:"Its tail fin billows like an elegant ballroom dress, giving it the nickname of the Water Queen." },
    staryu:     { num: 120, name: "STARYU",    types: ["WATER"], hp:30, atk:45, def:55, spd:85, spc:70, catchRate:225, baseExp:106, learnset:[[1,"tackle"],[14,"watergun"],[17,"harden"]], dex:"An enigmatic POKéMON that can effortlessly regenerate any appendage it loses in battle." },
    starmie:    { num: 121, name: "STARMIE",   types: ["WATER","PSYCHIC"], hp:60, atk:75, def:85, spd:115, spc:100, catchRate:60, baseExp:207, learnset:[[1,"tackle"],[1,"watergun"],[18,"bubblebeam"],[20,"confusion"]], dex:"Its central core glows with the seven colors of the rainbow. Some people value the core as a gem." },
    magikarp:   { num: 129, name: "MAGIKARP",  types: ["WATER"], hp:20, atk:10, def:55, spd:80, spc:20, catchRate:255, baseExp:20, learnset:[[1,"splash"],[15,"tackle"]], dex:"In the distant past, it was somewhat stronger than the horribly weak descendants that exist today." },
    omanyte:    { num: 138, name: "OMANYTE",   types: ["ROCK","WATER"], hp:35, atk:40, def:100, spd:35, spc:90, catchRate:45, baseExp:120, evolve: { lv: 40, to: "omastar" }, learnset:[[1,"watergun"],[1,"harden"]], dex:"Although long extinct, in rare cases, it can be genetically resurrected from fossils." },
    kabuto:     { num: 140, name: "KABUTO",    types: ["ROCK","WATER"], hp:30, atk:80, def:90, spd:55, spc:45, catchRate:45, baseExp:119, evolve: { lv: 40, to: "kabutops" }, learnset:[[1,"scratch"],[1,"harden"]], dex:"A POKéMON that was resurrected from a fossil found in what was once the ocean floor eons ago." },
    onix: {
      num: 95, name: "ONIX", types: ["ROCK", "GROUND"],
      hp: 35, atk: 45, def: 160, spd: 70, spc: 30, catchRate: 45, baseExp: 108,
      learnset: [[1, "tackle"], [1, "screech"], [12, "bind"], [14, "bide"]],
      dex: "As it grows, the stone portions of its body harden to become similar to a diamond, but colored black."
    },
    raticate: {
      num: 20, name: "RATICATE", types: ["NORMAL"],
      hp: 55, atk: 81, def: 60, spd: 97, spc: 50, catchRate: 90, baseExp: 116,
      learnset: [[1, "tackle"], [1, "tailwhip"], [7, "quickattack"], [14, "hyperfang"]],
      dex: "It uses its whiskers to maintain its balance. It apparently slows down if they are cut off."
    },
    raichu: {
      num: 26, name: "RAICHU", types: ["ELECTRIC"],
      hp: 60, atk: 90, def: 55, spd: 100, spc: 90, catchRate: 75, baseExp: 122,
      learnset: [[1, "thundershock"], [1, "growl"], [1, "thunderwave"], [20, "thunderbolt"], [24, "thunder"]],
      dex: "Its long tail serves as a ground to protect itself from its own high voltage power."
    },
    vulpix: {
      num: 37, name: "VULPIX", types: ["FIRE"],
      hp: 38, atk: 41, def: 40, spd: 65, spc: 65, catchRate: 190, baseExp: 63,
      learnset: [[1, "ember"], [1, "tailwhip"], [16, "quickattack"], [28, "flamethrower"]],
      dex: "At the time of birth, it has just one tail. The tail splits from its tip as it grows older."
    },
    dugtrio: {
      num: 51, name: "DUGTRIO", types: ["GROUND"],
      hp: 35, atk: 80, def: 50, spd: 120, spc: 70, catchRate: 50, baseExp: 153,
      learnset: [[1, "scratch"], [15, "growl"], [19, "dig"], [24, "sandattack"]],
      dex: "A team of DIGLETT triplets. It triggers huge earthquakes by burrowing 60 miles underground."
    },
    growlithe: {
      num: 58, name: "GROWLITHE", types: ["FIRE"],
      hp: 55, atk: 70, def: 45, spd: 60, spc: 50, catchRate: 190, baseExp: 91,
      learnset: [[1, "bite"], [1, "growl"], [18, "ember"], [23, "leer"], [30, "flamethrower"]],
      dex: "Very protective of its territory. It will bark and bite to repel intruders from its space."
    },
    poliwag: {
      num: 60, name: "POLIWAG", types: ["WATER"],
      hp: 40, atk: 50, def: 40, spd: 90, spc: 40, catchRate: 255, baseExp: 77,
      learnset: [[1, "bubble"], [16, "hypnosis"], [19, "watergun"]],
      dex: "Its newly grown legs prevent it from running. It appears to prefer swimming than trying to stand."
    },
    kadabra: {
      num: 64, name: "KADABRA", types: ["PSYCHIC"],
      hp: 40, atk: 35, def: 30, spd: 105, spc: 120, catchRate: 100, baseExp: 145, evolve: { lv: 38, to: "alakazam" },
      learnset: [[1, "confusion"], [16, "confusion"], [20, "psybeam"]],
      dex: "It emits special alpha waves from its body that induce headaches just by being close by."
    },
    machop: {
      num: 66, name: "MACHOP", types: ["FIGHTING"],
      hp: 70, atk: 80, def: 50, spd: 35, spc: 35, catchRate: 180, baseExp: 88,
      learnset: [[1, "karatechop"], [15, "lowkick"], [20, "leer"]],
      dex: "Loves to build its muscles. It trains in all styles of martial arts to become even stronger."
    },
    tentacool: {
      num: 72, name: "TENTACOOL", types: ["WATER", "POISON"],
      hp: 40, atk: 40, def: 35, spd: 70, spc: 100, catchRate: 190, baseExp: 105,
      learnset: [[1, "acid"], [7, "poisonsting"], [13, "wrap"], [18, "watergun"]],
      dex: "Drifts in shallow seas. Anglers who hook them by accident are often punished by its stinging acid."
    },
    ponyta: {
      num: 77, name: "PONYTA", types: ["FIRE"],
      hp: 50, atk: 85, def: 55, spd: 90, spc: 65, catchRate: 190, baseExp: 152,
      learnset: [[1, "ember"], [1, "tailwhip"], [15, "growl"], [17, "stomp"]],
      dex: "Its hooves are 10 times harder than diamonds. It can trample anything completely flat in little time."
    },
    magnemite: {
      num: 81, name: "MAGNEMITE", types: ["ELECTRIC"],
      hp: 25, atk: 35, def: 70, spd: 45, spc: 95, catchRate: 190, baseExp: 89,
      learnset: [[1, "tackle"], [11, "sonicboom"], [16, "thundershock"], [21, "thunderwave"]],
      evolve: { level: 30, to: "magneton" },
      dex: "Uses anti-gravity to stay suspended. Appears without warning and uses THUNDER WAVE and similar moves."
    },
    magneton: {
      num: 82, name: "MAGNETON", types: ["ELECTRIC"],
      hp: 50, atk: 60, def: 95, spd: 70, spc: 120, catchRate: 60, baseExp: 161,
      learnset: [[1, "tackle"], [1, "sonicboom"], [16, "thundershock"], [21, "thunderwave"], [25, "thunderbolt"]],
      dex: "Formed by several MAGNEMITEs linked together. They frequently appear when sunspots flare up."
    },
    grimer: {
      num: 88, name: "GRIMER", types: ["POISON"],
      hp: 80, atk: 80, def: 50, spd: 25, spc: 40, catchRate: 190, baseExp: 90,
      learnset: [[1, "pound"], [10, "poisonsting"], [12, "sludge"]],
      dex: "Appears in filthy areas. Thrives by sucking up polluted sludge that is pumped out of factories."
    },
    drowzee: {
      num: 96, name: "DROWZEE", types: ["PSYCHIC"],
      hp: 60, atk: 48, def: 45, spd: 42, spc: 90, catchRate: 190, baseExp: 102,
      learnset: [[1, "pound"], [1, "hypnosis"], [12, "confusion"]],
      dex: "Puts enemies to sleep then eats their dreams. Occasionally gets sick from eating bad dreams."
    },
    voltorb: {
      num: 100, name: "VOLTORB", types: ["ELECTRIC"],
      hp: 40, atk: 30, def: 50, spd: 100, spc: 55, catchRate: 190, baseExp: 103,
      learnset: [[1, "tackle"], [1, "screech"], [12, "sonicboom"], [17, "thundershock"], [22, "selfdestruct"]],
      dex: "Usually found in power plants. Easily mistaken for a POKé BALL, they have zapped many people."
    },
    koffing: {
      num: 109, name: "KOFFING", types: ["POISON"],
      hp: 40, atk: 65, def: 95, spd: 35, spc: 60, catchRate: 190, baseExp: 114,
      learnset: [[1, "tackle"], [1, "smog"], [12, "sludge"]],
      dex: "Because it stores several kinds of toxic gases in its body, it is prone to exploding without warning."
    },
    arbok: {
      num: 24, name: "ARBOK", types: ["POISON"],
      hp: 60, atk: 85, def: 69, spd: 80, spc: 65, catchRate: 90, baseExp: 147,
      learnset: [[1, "wrap"], [1, "poisonsting"], [17, "bite"], [25, "acid"]],
      dex: "It is rumored that the ferocious warning markings on its belly differ from area to area."
    },
    sandslash: {
      num: 28, name: "SANDSLASH", types: ["GROUND"],
      hp: 75, atk: 100, def: 110, spd: 65, spc: 55, catchRate: 90, baseExp: 163,
      learnset: [[1, "scratch"], [1, "sandattack"], [17, "slash"], [27, "dig"]],
      dex: "Curls up into a spiny ball when threatened. It can roll while curled up to attack or escape."
    },
    nidorina: {
      num: 30, name: "NIDORINA", types: ["POISON"],
      hp: 70, atk: 62, def: 67, spd: 56, spc: 55, catchRate: 120, baseExp: 117,
      learnset: [[1, "growl"], [1, "tackle"], [14, "poisonsting"], [23, "bite"]],
      dex: "The female's horn develops slowly. Prefers physical attacks such as clawing and biting."
    },
    golbat: {
      num: 42, name: "GOLBAT", types: ["POISON", "FLYING"],
      hp: 75, atk: 80, def: 70, spd: 90, spc: 75, catchRate: 90, baseExp: 171,
      learnset: [[1, "leechlife"], [15, "bite"], [21, "confuseray"], [28, "wingattack"]],
      dex: "Once it strikes, it will not stop draining energy from the victim even if it gets too heavy to fly."
    },
    gloom: {
      num: 44, name: "GLOOM", types: ["GRASS", "POISON"],
      hp: 60, atk: 65, def: 70, spd: 40, spc: 85, catchRate: 120, baseExp: 132,
      learnset: [[1, "absorb"], [15, "stunspore"], [19, "sleeppowder"], [24, "acid"]],
      dex: "The fluid that oozes from its mouth isn't drool. It is a nectar that is used to attract prey."
    },
    vileplume: {
      num: 45, name: "VILEPLUME", types: ["GRASS", "POISON"],
      hp: 75, atk: 80, def: 85, spd: 50, spc: 100, catchRate: 45, baseExp: 184,
      learnset: [[1, "stunspore"], [1, "sleeppowder"], [1, "acid"], [1, "petaldance"], [25, "megadrain"]],
      dex: "The larger its petals, the more toxic pollen it contains. Its big head is heavy and hard to hold up."
    },
    venonat: {
      num: 48, name: "VENONAT", types: ["BUG", "POISON"],
      hp: 60, atk: 55, def: 50, spd: 45, spc: 40, catchRate: 190, baseExp: 75,
      learnset: [[1, "tackle"], [15, "poisonsting"], [22, "confusion"], [24, "stunspore"]],
      dex: "Lives in the shadows of tall trees where it eats insects. It is attracted by light at night."
    },
    meowth: {
      num: 52, name: "MEOWTH", types: ["NORMAL"],
      hp: 40, atk: 45, def: 35, spd: 90, spc: 40, catchRate: 255, baseExp: 69,
      learnset: [[1, "scratch"], [1, "growl"], [12, "bite"], [17, "payday"], [24, "slash"]],
      dex: "Adores circular objects. Wanders the streets on a nightly basis to look for dropped loose change."
    },
    poliwhirl: {
      num: 61, name: "POLIWHIRL", types: ["WATER"],
      hp: 65, atk: 65, def: 65, spd: 90, spc: 50, catchRate: 120, baseExp: 131,
      learnset: [[1, "bubble"], [16, "hypnosis"], [19, "watergun"], [26, "bodyslam"]],
      dex: "Capable of living in or out of water. When out of water, it sweats to keep its body slimy."
    },
    weepinbell: {
      num: 70, name: "WEEPINBELL", types: ["GRASS", "POISON"],
      hp: 65, atk: 90, def: 50, spd: 55, spc: 85, catchRate: 120, baseExp: 151,
      learnset: [[1, "vinewhip"], [15, "sleeppowder"], [18, "stunspore"], [23, "acid"], [29, "razorleaf"]],
      dex: "It spits out POISONPOWDER to immobilize the enemy and then finishes it with a spray of ACID."
    },
    victreebel: {
      num: 71, name: "VICTREEBEL", types: ["GRASS", "POISON"],
      hp: 80, atk: 105, def: 65, spd: 70, spc: 100, catchRate: 45, baseExp: 191,
      learnset: [[1, "sleeppowder"], [1, "stunspore"], [1, "acid"], [1, "razorleaf"], [25, "wrap"]],
      dex: "Said to live in huge colonies deep in jungles, although no one has ever returned from there."
    },
    graveler: {
      num: 75, name: "GRAVELER", types: ["ROCK", "GROUND"],
      hp: 55, atk: 95, def: 115, spd: 35, spc: 45, catchRate: 120, baseExp: 134, evolve: { lv: 38, to: "golem" },
      learnset: [[1, "tackle"], [11, "defensecurl"], [16, "rockthrow"], [21, "selfdestruct"], [29, "earthquake"]],
      dex: "Rolls down slopes to move. It rolls over any obstacle without slowing or changing its direction."
    },
    slowpoke: {
      num: 79, name: "SLOWPOKE", types: ["WATER", "PSYCHIC"],
      hp: 90, atk: 65, def: 65, spd: 15, spc: 40, catchRate: 190, baseExp: 99,
      learnset: [[1, "confusion"], [18, "growl"], [22, "watergun"]],
      dex: "Incredibly slow and dopey. It takes 5 seconds for it to feel pain when under attack."
    },
    farfetchd: {
      num: 83, name: "FARFETCH'D", types: ["NORMAL", "FLYING"],
      hp: 52, atk: 65, def: 55, spd: 60, spc: 58, catchRate: 45, baseExp: 94,
      learnset: [[1, "peck"], [1, "sandattack"], [7, "leer"], [15, "slash"]],
      dex: "The sprig of green onions it holds is its weapon. It is used much like a metal sword."
    },
    muk: {
      num: 89, name: "MUK", types: ["POISON"],
      hp: 105, atk: 105, def: 75, spd: 50, spc: 65, catchRate: 75, baseExp: 157,
      learnset: [[1, "pound"], [1, "poisonsting"], [18, "sludge"], [25, "acid"]],
      dex: "Thickly covered with a filthy, vile sludge. It is so toxic, even its footprints contain poison."
    },
    gastly: {
      num: 92, name: "GASTLY", types: ["GHOST", "POISON"],
      hp: 30, atk: 35, def: 30, spd: 80, spc: 100, catchRate: 190, baseExp: 95,
      learnset: [[1, "lick"], [1, "confuseray"], [1, "nightshade"], [27, "hypnosis"]],
      evolve: { level: 25, to: "haunter" },
      dex: "Almost invisible, this gaseous POKéMON cloaks the target and puts it to sleep without notice."
    },
    haunter: {
      num: 93, name: "HAUNTER", types: ["GHOST", "POISON"],
      hp: 45, atk: 50, def: 45, spd: 95, spc: 115, catchRate: 90, baseExp: 126, evolve: { lv: 38, to: "gengar" },
      learnset: [[1, "lick"], [1, "confuseray"], [1, "nightshade"], [29, "hypnosis"]],
      dex: "Because of its ability to slip through block walls, it is said to be from another dimension."
    },
    exeggcute: {
      num: 102, name: "EXEGGCUTE", types: ["GRASS", "PSYCHIC"],
      hp: 60, atk: 40, def: 80, spd: 40, spc: 60, catchRate: 90, baseExp: 98,
      learnset: [[1, "pound"], [1, "hypnosis"], [20, "confusion"], [25, "leechseed"]],
      dex: "Often mistaken for eggs. When disturbed, they quickly gather and attack in swarms."
    },
    cubone: {
      num: 104, name: "CUBONE", types: ["GROUND"],
      hp: 50, atk: 50, def: 95, spd: 35, spc: 40, catchRate: 190, baseExp: 87,
      learnset: [[1, "boneclub"], [1, "growl"], [18, "leer"], [25, "bonemerang"]],
      evolve: { level: 28, to: "marowak" },
      dex: "Because it never removes its skull helmet, no one has ever seen this POKéMON's real face."
    },
    marowak: {
      num: 105, name: "MAROWAK", types: ["GROUND"],
      hp: 60, atk: 80, def: 110, spd: 45, spc: 50, catchRate: 75, baseExp: 124,
      learnset: [[1, "boneclub"], [1, "growl"], [18, "leer"], [25, "bonemerang"]],
      dex: "The bone it holds is its key weapon. It throws the bone skillfully like a boomerang to KO targets."
    },
    lickitung: {
      num: 108, name: "LICKITUNG", types: ["NORMAL"],
      hp: 90, atk: 55, def: 75, spd: 30, spc: 60, catchRate: 45, baseExp: 127,
      learnset: [[1, "wrap"], [1, "lick"], [15, "stomp"], [23, "bodyslam"]],
      dex: "Its tongue can be extended like a chameleon's. It leaves a tingling sensation when it licks enemies."
    },
    rhyhorn: {
      num: 111, name: "RHYHORN", types: ["GROUND", "ROCK"],
      hp: 80, atk: 85, def: 95, spd: 25, spc: 30, catchRate: 120, baseExp: 135,
      learnset: [[1, "hornattack"], [1, "tailwhip"], [20, "stomp"], [28, "earthquake"]],
      dex: "Its massive bones are 1000 times harder than human bones. It can easily knock a trailer flying."
    },
    tangela: {
      num: 114, name: "TANGELA", types: ["GRASS"],
      hp: 65, atk: 55, def: 115, spd: 60, spc: 100, catchRate: 45, baseExp: 166,
      learnset: [[1, "bind"], [1, "absorb"], [24, "vinewhip"], [27, "stunspore"], [29, "megadrain"]],
      dex: "The whole body is swathed with wide vines that are similar to seaweed. Its vines shake as it walks."
    },
    kangaskhan: {
      num: 115, name: "KANGASKHAN", types: ["NORMAL"],
      hp: 105, atk: 95, def: 80, spd: 90, spc: 40, catchRate: 45, baseExp: 175,
      learnset: [[1, "cometpunch"], [1, "bite"], [26, "megapunch"], [29, "bodyslam"]],
      dex: "The infant rarely ventures out of its mother's protective pouch until it is 3 years old."
    },
    gyarados: {
      num: 130, name: "GYARADOS", types: ["WATER", "FLYING"],
      hp: 95, atk: 125, def: 79, spd: 81, spc: 100, catchRate: 45, baseExp: 214,
      learnset: [[1, "bite"], [20, "dragonrage"], [23, "leer"], [25, "watergun"], [32, "hydro_pump"]],
      dex: "Rarely seen in the wild. Huge and vicious, it is capable of destroying entire cities in a rage."
    },
    eevee: {
      num: 133, name: "EEVEE", types: ["NORMAL"],
      hp: 55, atk: 55, def: 50, spd: 55, spc: 65, catchRate: 45, baseExp: 92,
      learnset: [[1, "tackle"], [1, "sandattack"], [16, "quickattack"], [23, "bite"], [25, "swift"]],
      dex: "Its genetic code is irregular. It may mutate if it is exposed to radiation from element STONEs."
    }
,
    alakazam: {
      num: 65, name: "ALAKAZAM", types: ["PSYCHIC"],
      hp: 55, atk: 50, def: 45, spd: 120, spc: 135, catchRate: 50, baseExp: 186,
      learnset: [[1, "teleport"], [1, "confusion"], [1, "disable"], [16, "confusion"], [20, "disable"], [27, "psybeam"], [31, "recover"], [38, "psychic"], [42, "reflect"]],
      dex: "Its brain can outperform a supercomputer. Its intelligence quotient is said to be 5,000."
    },
    electrode: {
      num: 101, name: "ELECTRODE", types: ["ELECTRIC"],
      hp: 60, atk: 50, def: 70, spd: 140, spc: 80, catchRate: 60, baseExp: 150,
      learnset: [[1, "tackle"], [1, "sonicboom"], [17, "sonicboom"], [22, "selfdestruct"], [29, "lightscreen"], [40, "swift"], [50, "explosion"]],
      dex: "It stores electric energy under very high pressure. It often explodes with little or no provocation."
    },
    hitmonchan: {
      num: 107, name: "HITMONCHAN", types: ["FIGHTING"],
      hp: 50, atk: 105, def: 79, spd: 76, spc: 35, catchRate: 45, baseExp: 140,
      learnset: [[1, "cometpunch"], [1, "agility"], [33, "firepunch"], [38, "icepunch"], [43, "thunderpunch"], [48, "megapunch"], [53, "counter"]],
      dex: "While apparently doing nothing, it fires punches in lightning-fast volleys that are impossible to see."
    },
    hitmonlee: {
      num: 106, name: "HITMONLEE", types: ["FIGHTING"],
      hp: 50, atk: 120, def: 53, spd: 87, spc: 35, catchRate: 45, baseExp: 139,
      learnset: [[1, "doublekick"], [1, "meditate"], [33, "rollingkick"], [38, "jumpkick"], [43, "focusenergy"], [48, "hijumpkick"], [53, "megakick"]],
      dex: "When in a hurry, its legs lengthen progressively. It runs smoothly with extra long, loping strides."
    },
    hypno: {
      num: 97, name: "HYPNO", types: ["PSYCHIC"],
      hp: 85, atk: 73, def: 70, spd: 67, spc: 115, catchRate: 75, baseExp: 165,
      learnset: [[1, "pound"], [1, "hypnosis"], [1, "disable"], [1, "confusion"], [12, "disable"], [17, "confusion"], [24, "headbutt"], [33, "poisongas"], [37, "psychic"], [43, "meditate"]],
      dex: "When it locks eyes with an enemy, it will use a mix of PSI moves such as HYPNOSIS and CONFUSION."
    },
    machoke: {
      num: 67, name: "MACHOKE", types: ["FIGHTING"],
      hp: 80, atk: 100, def: 70, spd: 45, spc: 50, catchRate: 90, baseExp: 146, evolve: { lv: 38, to: "machamp" },
      learnset: [[1, "karatechop"], [1, "lowkick"], [1, "leer"], [20, "lowkick"], [25, "leer"], [36, "focusenergy"], [44, "seismictoss"], [52, "submission"]],
      dex: "Its muscular body is so powerful, it must wear a power save belt to be able to regulate its motions."
    },
    mrmime: {
      num: 122, name: "MR.MIME", types: ["PSYCHIC"],
      hp: 40, atk: 45, def: 65, spd: 90, spc: 100, catchRate: 45, baseExp: 136,
      learnset: [[1, "barrier"], [1, "confusion"]],
      dex: "If interrupted while it is miming, it will slap around the offender with its broad hands."
    },
    nidoqueen: {
      num: 31, name: "NIDOQUEEN", types: ["POISON", "GROUND"],
      hp: 90, atk: 82, def: 87, spd: 76, spc: 75, catchRate: 45, baseExp: 194,
      learnset: [[1, "tackle"], [1, "scratch"], [1, "tailwhip"], [1, "bodyslam"], [8, "scratch"], [14, "poisonsting"], [23, "bodyslam"]],
      dex: "Its hard scales provide strong protection. It uses its hefty bulk to execute powerful moves."
    },
    primeape: {
      num: 57, name: "PRIMEAPE", types: ["FIGHTING"],
      hp: 65, atk: 105, def: 60, spd: 95, spc: 60, catchRate: 75, baseExp: 149,
      learnset: [[1, "scratch"], [1, "leer"], [1, "karatechop"], [1, "furyswipes"], [15, "karatechop"], [21, "furyswipes"], [27, "focusenergy"], [37, "seismictoss"], [46, "thrash"]],
      dex: "Always furious and tenacious to boot. It will not abandon chasing its quarry until it is caught."
    },
    slowbro: {
      num: 80, name: "SLOWBRO", types: ["WATER", "PSYCHIC"],
      hp: 95, atk: 75, def: 110, spd: 30, spc: 80, catchRate: 75, baseExp: 164,
      learnset: [[1, "confusion"], [1, "disable"], [1, "headbutt"], [18, "disable"], [22, "headbutt"], [27, "growl"], [33, "watergun"], [37, "withdraw"], [44, "amnesia"], [55, "psychic"]],
      dex: "The SHELLDER that is latched onto SLOWPOKE's tail is said to feed on the host's left-over scraps."
    },
    venomoth: {
      num: 49, name: "VENOMOTH", types: ["BUG", "POISON"],
      hp: 70, atk: 65, def: 60, spd: 90, spc: 90, catchRate: 75, baseExp: 138,
      learnset: [[1, "tackle"], [1, "disable"], [1, "poisonpowder"], [1, "leechlife"], [24, "poisonpowder"], [27, "leechlife"], [30, "stunspore"], [38, "psybeam"], [43, "sleeppowder"], [50, "psychic"]],
      dex: "The dust-like scales covering its wings are color coded to indicate the kinds of poison it has."
    },
    lapras: {
      num: 131, name: "LAPRAS", types: ["WATER", "ICE"],
      hp: 130, atk: 85, def: 80, spd: 60, spc: 95, catchRate: 45, baseExp: 219,
      learnset: [[1, "watergun"], [1, "growl"], [16, "sing"], [20, "mist"], [25, "bodyslam"], [31, "confuseray"], [38, "icebeam"], [46, "hydro_pump"]],
      dex: "A POKéMON that has been overhunted almost to extinction. It can ferry people across the water."
    },
    pidgeot: {
      num: 18, name: "PIDGEOT", types: ["NORMAL", "FLYING"],
      hp: 83, atk: 80, def: 75, spd: 91, spc: 70, catchRate: 45, baseExp: 172,
      learnset: [[1, "gust"], [1, "sandattack"], [1, "quickattack"], [5, "sandattack"], [12, "quickattack"], [21, "whirlwind"], [31, "wingattack"], [44, "agility"], [54, "mirrormove"]],
      dex: "When hunting, it skims the surface of water at high speed to pick off unwary prey such as MAGIKARP."
    },
    charizard: {
      num: 6, name: "CHARIZARD", types: ["FIRE", "FLYING"],
      hp: 78, atk: 84, def: 78, spd: 100, spc: 85, catchRate: 45, baseExp: 209,
      learnset: [[1, "scratch"], [1, "growl"], [1, "ember"], [1, "leer"], [9, "ember"], [15, "leer"], [24, "rage"], [36, "slash"], [46, "flamethrower"], [55, "firespin"]],
      dex: "Spits fire that is hot enough to melt boulders. Known to cause forest fires unintentionally."
    },
    blastoise: {
      num: 9, name: "BLASTOISE", types: ["WATER"],
      hp: 79, atk: 83, def: 100, spd: 78, spc: 85, catchRate: 45, baseExp: 210,
      learnset: [[1, "tackle"], [1, "tailwhip"], [1, "bubble"], [1, "watergun"], [8, "bubble"], [15, "watergun"], [24, "bite"], [31, "withdraw"], [42, "skullbash"], [52, "hydro_pump"]],
      dex: "A brutal POKéMON with pressurized water jets on its shell. They are used for high-speed tackles."
    },
    venusaur: {
      num: 3, name: "VENUSAUR", types: ["GRASS", "POISON"],
      hp: 80, atk: 82, def: 83, spd: 80, spc: 100, catchRate: 45, baseExp: 208,
      learnset: [[1, "tackle"], [1, "growl"], [1, "leechseed"], [1, "vinewhip"], [7, "leechseed"], [13, "vinewhip"], [22, "poisonpowder"], [30, "razorleaf"], [43, "growth"], [55, "sleeppowder"], [65, "solarbeam"]],
      dex: "The plant blooms when it is absorbing solar energy. It stays on the move to seek sunlight."
    },
    exeggutor: {
      num: 103, name: "EXEGGUTOR", types: ["GRASS", "PSYCHIC"],
      hp: 95, atk: 95, def: 85, spd: 55, spc: 125, catchRate: 45, baseExp: 212,
      learnset: [[1, "barrage"], [1, "hypnosis"], [28, "stomp"]],
      dex: "Legend has it that on rare occasions, one of its heads will drop off and continue on as an EXEGGCUTE."
    },
    rhydon: {
      num: 112, name: "RHYDON", types: ["GROUND", "ROCK"],
      hp: 105, atk: 130, def: 120, spd: 40, spc: 45, catchRate: 60, baseExp: 204,
      learnset: [[1, "hornattack"], [1, "stomp"], [1, "tailwhip"], [1, "furyattack"], [30, "stomp"], [35, "tailwhip"], [40, "furyattack"], [48, "horndrill"], [55, "leer"], [64, "takedown"]],
      dex: "Protected by an armor-like hide, it is capable of living in molten lava of 3,600 degrees."
    },
    ninetales: {
      num: 38, name: "NINETALES", types: ["FIRE"],
      hp: 73, atk: 76, def: 75, spd: 100, spc: 100, catchRate: 75, baseExp: 178,
      learnset: [[1, "ember"], [1, "tailwhip"], [1, "quickattack"], [1, "roar"]],
      dex: "Very smart and very vengeful. Grabbing one of its many tails could result in a 1,000-year curse."
    },
    wigglytuff: {
      num: 40, name: "WIGGLYTUFF", types: ["NORMAL"],
      hp: 140, atk: 70, def: 45, spd: 45, spc: 50, catchRate: 50, baseExp: 109,
      learnset: [[1, "sing"], [1, "disable"], [1, "defensecurl"], [1, "doubleslap"]],
      dex: "The body is soft and rubbery. When angered, it will suck in air and inflate itself to an enormous size."
    },
    seaking: {
      num: 119, name: "SEAKING", types: ["WATER"],
      hp: 80, atk: 92, def: 65, spd: 68, spc: 80, catchRate: 60, baseExp: 170,
      learnset: [[1, "peck"], [1, "tailwhip"], [1, "supersonic"], [19, "supersonic"], [24, "hornattack"], [30, "furyattack"], [39, "waterfall"], [48, "horndrill"], [54, "agility"]],
      dex: "In the autumn spawning season, they can be seen swimming powerfully up rivers and creeks."
    },
    seadra: {
      num: 117, name: "SEADRA", types: ["WATER"],
      hp: 55, atk: 65, def: 95, spd: 85, spc: 95, catchRate: 75, baseExp: 155,
      learnset: [[1, "bubble"], [1, "smokescreen"], [19, "smokescreen"], [24, "leer"], [30, "watergun"], [41, "agility"], [52, "hydro_pump"]],
      dex: "Capable of swimming backwards by rapidly flapping its wing-like pectoral fins and stout tail."
    },
    kingler: {
      num: 99, name: "KINGLER", types: ["WATER"],
      hp: 55, atk: 130, def: 115, spd: 75, spc: 50, catchRate: 60, baseExp: 206,
      learnset: [[1, "bubble"], [1, "leer"], [1, "vicegrip"], [20, "vicegrip"], [25, "guillotine"], [34, "stomp"], [42, "crabhammer"], [49, "harden"]],
      dex: "The large pincer has 10,000 hp of crushing power. However, its huge size makes it unwieldy to use."
    },
    dewgong: {
      num: 87, name: "DEWGONG", types: ["WATER", "ICE"],
      hp: 90, atk: 70, def: 80, spd: 70, spc: 95, catchRate: 75, baseExp: 176,
      learnset: [[1, "headbutt"], [1, "growl"], [1, "aurorabeam"], [30, "growl"], [35, "aurorabeam"], [44, "rest"], [50, "takedown"], [56, "icebeam"]],
      dex: "Stores thermal energy in its body. Swims at a steady 8 knots even in intensely cold waters."
    },
    cloyster: {
      num: 91, name: "CLOYSTER", types: ["WATER", "ICE"],
      hp: 50, atk: 95, def: 180, spd: 70, spc: 85, catchRate: 60, baseExp: 203,
      learnset: [[1, "withdraw"], [1, "supersonic"], [1, "clamp"], [1, "aurorabeam"], [50, "spikecannon"]],
      dex: "When attacked, it launches its horns in quick volleys. Its innards have never been seen."
    },
    jynx: {
      num: 124, name: "JYNX", types: ["ICE", "PSYCHIC"],
      hp: 65, atk: 50, def: 35, spd: 95, spc: 95, catchRate: 45, baseExp: 137,
      learnset: [[1, "pound"], [1, "lovelykiss"], [18, "lick"], [23, "doubleslap"], [31, "icepunch"], [39, "bodyslam"], [47, "thrash"], [58, "blizzard"]],
      dex: "It seductively wiggles its hips as it walks. It can cause people to dance in unison with it."
    },
    weezing: {
      num: 110, name: "WEEZING", types: ["POISON"],
      hp: 65, atk: 90, def: 120, spd: 60, spc: 85, catchRate: 60, baseExp: 173,
      learnset: [[1,"tackle"],[1,"poisongas"],[32,"selfdestruct"],[39,"explosion"]],
      dex: "Where two kinds of poison gases meet, 2 KOFFINGs can fuse into a WEEZING over many years."
    },
    dratini: {
      num: 147, name: "DRATINI", types: ["DRAGON"],
      hp: 41, atk: 64, def: 45, spd: 50, spc: 50, catchRate: 45, baseExp: 67, evolve: { lv: 30, to: "dragonair" },
      learnset: [[1,"leer"],[10,"agility"]],
      dex: "Long considered a mythical POKéMON until recently when a small colony was found living underwater."
    },
    scyther: {
      num: 123, name: "SCYTHER", types: ["BUG","FLYING"],
      hp: 70, atk: 110, def: 80, spd: 105, spc: 55, catchRate: 45, baseExp: 187,
      learnset: [[1,"quickattack"],[17,"leer"],[20,"focusenergy"],[29,"slash"]],
      dex: "With ninja-like agility and speed, it can create the illusion that there is more than one."
    },
    porygon: {
      num: 137, name: "PORYGON", types: ["NORMAL"],
      hp: 65, atk: 60, def: 70, spd: 40, spc: 75, catchRate: 45, baseExp: 130,
      learnset: [[1,"tackle"],[23,"psybeam"],[28,"recover"]],
      dex: "A POKéMON that consists entirely of programming code. Capable of moving freely in cyberspace."
    },
    snorlax: {
      num: 143, name: "SNORLAX", types: ["NORMAL"],
      hp: 160, atk: 110, def: 65, spd: 30, spc: 65, catchRate: 25, baseExp: 154,
      learnset: [[1,"headbutt"],[1,"amnesia"],[35,"bodyslam"],[41,"rest"]],
      dex: "Very lazy. Just eats and sleeps. As its rotund bulk builds, it becomes steadily more slothful."
    },

    fearow:     { num: 22,  name: "FEAROW",     types: ["NORMAL","FLYING"],  hp: 65,  atk: 90,  def: 65,  spd: 100, spc: 61,  catchRate: 90,  baseExp: 162, learnset: [[1,"peck"],[1,"growl"],[15,"leer"],[25,"drillpeck"]], dex: "With its huge and magnificent wings, it can keep aloft without ever having to land for rest." },
    nidoking:   { num: 34,  name: "NIDOKING",   types: ["POISON","GROUND"],  hp: 81,  atk: 92,  def: 77,  spd: 85,  spc: 75,  catchRate: 45,  baseExp: 195, learnset: [[1,"tackle"],[1,"hornattack"],[23,"thrash"],[35,"earthquake"]], dex: "It uses its powerful tail in battle to smash, constrict, then break the prey's bones." },
    clefable:   { num: 36,  name: "CLEFABLE",   types: ["NORMAL"],           hp: 95,  atk: 70,  def: 73,  spd: 60,  spc: 85,  catchRate: 25,  baseExp: 129, learnset: [[1,"pound"],[1,"sing"],[18,"bodyslam"],[32,"psychic"]], dex: "A timid fairy POKéMON that is rarely seen. It will run and hide the moment it senses people." },
    parasect:   { num: 47,  name: "PARASECT",   types: ["BUG","GRASS"],      hp: 60,  atk: 95,  def: 80,  spd: 30,  spc: 80,  catchRate: 75,  baseExp: 128, learnset: [[1,"scratch"],[13,"stunspore"],[20,"leechlife"],[30,"slash"]], dex: "A host-parasite pair in which the parasite mushroom has taken over the host bug." },
    persian:    { num: 53,  name: "PERSIAN",    types: ["NORMAL"],           hp: 65,  atk: 70,  def: 60,  spd: 115, spc: 65,  catchRate: 90,  baseExp: 148, learnset: [[1,"scratch"],[1,"growl"],[17,"bite"],[37,"slash"]], dex: "Although its fur has many admirers, it is tough to raise as a pet because of its fickle meanness." },
    golduck:    { num: 55,  name: "GOLDUCK",    types: ["WATER"],            hp: 80,  atk: 82,  def: 78,  spd: 85,  spc: 80,  catchRate: 75,  baseExp: 174, learnset: [[1,"scratch"],[1,"tailwhip"],[28,"confusion"],[39,"surf"],[48,"hydropump"]], dex: "Often seen swimming elegantly by lake shores. It is often mistaken for the Japanese monster, Kappa." },
    arcanine:   { num: 59,  name: "ARCANINE",   types: ["FIRE"],             hp: 90,  atk: 110, def: 80,  spd: 95,  spc: 80,  catchRate: 75,  baseExp: 213, learnset: [[1,"ember"],[1,"leer"],[1,"takedown"],[35,"flamethrower"],[45,"fireblast"]], dex: "A POKéMON that has been admired since the past for its beauty. It runs agilely as if on wings." },
    poliwrath:  { num: 62,  name: "POLIWRATH",  types: ["WATER","FIGHTING"], hp: 90,  atk: 85,  def: 95,  spd: 70,  spc: 70,  catchRate: 45,  baseExp: 185, learnset: [[1,"watergun"],[1,"hypnosis"],[26,"bodyslam"],[38,"surf"]], dex: "An adept swimmer at both the front crawl and breast stroke. Easily overtakes the best human swimmers." },
    machamp:    { num: 68,  name: "MACHAMP",    types: ["FIGHTING"],         hp: 90,  atk: 130, def: 80,  spd: 55,  spc: 65,  catchRate: 45,  baseExp: 193, learnset: [[1,"karatechop"],[1,"leer"],[25,"lowkick"],[36,"submission"],[45,"earthquake"]], dex: "Using its heavy muscles, it throws powerful punches that can send the victim clear over the horizon." },
    tentacruel: { num: 73,  name: "TENTACRUEL", types: ["WATER","POISON"],   hp: 80,  atk: 70,  def: 65,  spd: 100, spc: 120, catchRate: 60,  baseExp: 205, learnset: [[1,"acid"],[1,"supersonic"],[22,"watergun"],[35,"surf"],[45,"hydropump"]], dex: "The tentacles are normally kept short. On hunts, they are extended to ensnare and immobilize prey." },
    golem:      { num: 76,  name: "GOLEM",      types: ["ROCK","GROUND"],    hp: 80,  atk: 110, def: 130, spd: 45,  spc: 55,  catchRate: 45,  baseExp: 177, learnset: [[1,"tackle"],[1,"defensecurl"],[21,"rockthrow"],[35,"rockslide"],[42,"earthquake"]], dex: "Its boulder-like body is extremely hard. It can easily withstand dynamite blasts without damage." },
    rapidash:   { num: 78,  name: "RAPIDASH",   types: ["FIRE"],             hp: 65,  atk: 100, def: 70,  spd: 105, spc: 80,  catchRate: 60,  baseExp: 192, learnset: [[1,"ember"],[1,"tailwhip"],[30,"stomp"],[39,"flamethrower"],[47,"fireblast"]], dex: "Very competitive, this POKéMON will chase anything that moves fast in the hopes of racing it." },
    doduo:      { num: 84,  name: "DODUO",      types: ["NORMAL","FLYING"],  hp: 35,  atk: 85,  def: 45,  spd: 75,  spc: 35,  catchRate: 190, baseExp: 96,  evolve: { lv: 31, to: "dodrio" }, learnset: [[1,"peck"],[20,"growl"],[24,"furyattack"],[30,"drillpeck"]], dex: "A bird that makes up for its poor flying with its fast foot speed. Leaves giant footprints." },
    dodrio:     { num: 85,  name: "DODRIO",     types: ["NORMAL","FLYING"],  hp: 60,  atk: 110, def: 70,  spd: 100, spc: 60,  catchRate: 45,  baseExp: 158, learnset: [[1,"peck"],[1,"growl"],[24,"furyattack"],[31,"drillpeck"],[45,"hyperbeam"]], dex: "Uses its three brains to execute complex plans. While two heads sleep, one head stays awake." },
    seel:       { num: 86,  name: "SEEL",       types: ["WATER"],            hp: 65,  atk: 45,  def: 55,  spd: 45,  spc: 70,  catchRate: 190, baseExp: 100, evolve: { lv: 34, to: "dewgong" }, learnset: [[1,"headbutt"],[30,"growl"],[35,"aurorabeam"],[45,"icebeam"]], dex: "The protruding horn on its head is very hard. It is used for bashing through thick ice." },
    gengar:     { num: 94,  name: "GENGAR",     types: ["GHOST","POISON"],   hp: 60,  atk: 65,  def: 60,  spd: 110, spc: 130, catchRate: 45,  baseExp: 190, learnset: [[1,"lick"],[1,"confuseray"],[1,"nightshade"],[29,"hypnosis"],[38,"psychic"]], dex: "Under a full moon, this POKéMON likes to mimic the shadows of people and laugh at their fright." },
    chansey:    { num: 113, name: "CHANSEY",    types: ["NORMAL"],           hp: 250, atk: 5,   def: 5,   spd: 50,  spc: 105, catchRate: 30,  baseExp: 255, learnset: [[1,"pound"],[1,"tailwhip"],[24,"sing"],[30,"growl"],[38,"bodyslam"]], dex: "A rare and elusive POKéMON that is said to bring happiness to those who manage to get it." },
    electabuzz: { num: 125, name: "ELECTABUZZ", types: ["ELECTRIC"],         hp: 65,  atk: 83,  def: 57,  spd: 105, spc: 85,  catchRate: 45,  baseExp: 156, learnset: [[1,"quickattack"],[1,"leer"],[34,"thundershock"],[42,"thunderbolt"],[50,"thunder"]], dex: "Normally found near power plants, they can wander away and cause major blackouts in cities." },
    magmar:     { num: 126, name: "MAGMAR",     types: ["FIRE"],             hp: 65,  atk: 95,  def: 57,  spd: 93,  spc: 85,  catchRate: 45,  baseExp: 167, learnset: [[1,"ember"],[36,"leer"],[39,"confuseray"],[43,"flamethrower"],[50,"fireblast"]], dex: "Its body always burns with an orange glow that enables it to hide perfectly among flames." },
    pinsir:     { num: 127, name: "PINSIR",     types: ["BUG"],              hp: 65,  atk: 125, def: 100, spd: 85,  spc: 55,  catchRate: 45,  baseExp: 200, learnset: [[1,"visegrip"],[25,"seismictoss"],[36,"slash"],[45,"strength"]], dex: "If it fails to crush the victim in its pincers, it will swing it around and toss it hard." },
    tauros:     { num: 128, name: "TAUROS",     types: ["NORMAL"],           hp: 75,  atk: 100, def: 95,  spd: 110, spc: 70,  catchRate: 45,  baseExp: 211, learnset: [[1,"tackle"],[21,"stomp"],[28,"tailwhip"],[35,"leer"],[44,"takedown"],[51,"hyperbeam"]], dex: "When it targets an enemy, it charges furiously while whipping its body with its long tails." },
    ditto:      { num: 132, name: "DITTO",      types: ["NORMAL"],           hp: 48,  atk: 48,  def: 48,  spd: 48,  spc: 48,  catchRate: 35,  baseExp: 61,  learnset: [[1,"transform"],[1,"tackle"]], dex: "Capable of copying an enemy's genetic code to instantly transform itself into a duplicate of the enemy." },
    vaporeon:   { num: 134, name: "VAPOREON",   types: ["WATER"],            hp: 130, atk: 65,  def: 60,  spd: 65,  spc: 110, catchRate: 45,  baseExp: 196, learnset: [[1,"tackle"],[1,"sandattack"],[31,"watergun"],[42,"surf"],[50,"hydropump"]], dex: "Lives close to water. Its long tail is ridged with a fin which is often mistaken for a mermaid's." },
    jolteon:    { num: 135, name: "JOLTEON",    types: ["ELECTRIC"],         hp: 65,  atk: 65,  def: 60,  spd: 130, spc: 110, catchRate: 45,  baseExp: 197, learnset: [[1,"tackle"],[1,"sandattack"],[31,"thundershock"],[42,"thunderbolt"],[50,"thunder"]], dex: "It accumulates negative ions in the atmosphere to blast out 10000-volt lightning bolts." },
    flareon:    { num: 136, name: "FLAREON",    types: ["FIRE"],             hp: 65,  atk: 130, def: 60,  spd: 65,  spc: 110, catchRate: 45,  baseExp: 198, learnset: [[1,"tackle"],[1,"sandattack"],[31,"ember"],[42,"flamethrower"],[50,"fireblast"]], dex: "When storing thermal energy in its body, its temperature could soar to over 1600 degrees." },
    omastar:    { num: 139, name: "OMASTAR",    types: ["ROCK","WATER"],     hp: 70,  atk: 60,  def: 125, spd: 55,  spc: 115, catchRate: 45,  baseExp: 199, learnset: [[1,"watergun"],[1,"withdraw"],[34,"hornattack"],[44,"surf"],[49,"hydropump"]], dex: "A prehistoric POKéMON that died out when its heavy shell made it impossible to catch prey." },
    kabutops:   { num: 141, name: "KABUTOPS",   types: ["ROCK","WATER"],     hp: 60,  atk: 115, def: 105, spd: 80,  spc: 70,  catchRate: 45,  baseExp: 201, learnset: [[1,"scratch"],[1,"harden"],[34,"absorb"],[39,"slash"],[46,"surf"]], dex: "Its sleek shape is perfect for swimming. It slashes prey with its claws and drains the body fluids." },
    aerodactyl: { num: 142, name: "AERODACTYL", types: ["ROCK","FLYING"],    hp: 80,  atk: 105, def: 65,  spd: 130, spc: 60,  catchRate: 45,  baseExp: 202, learnset: [[1,"wingattack"],[1,"agility"],[33,"supersonic"],[38,"bite"],[45,"takedown"],[54,"hyperbeam"]], dex: "A ferocious, prehistoric POKéMON that goes for the enemy's throat with its serrated saw-like fangs." },
    articuno:   { num: 144, name: "ARTICUNO",   types: ["ICE","FLYING"],     hp: 90,  atk: 85,  def: 100, spd: 85,  spc: 125, catchRate: 3,   baseExp: 215, learnset: [[1,"peck"],[1,"icebeam"],[51,"blizzard"],[55,"agility"],[60,"skyattack"]], dex: "A legendary bird POKéMON that is said to appear to doomed people who are lost in icy mountains." },
    zapdos:     { num: 145, name: "ZAPDOS",     types: ["ELECTRIC","FLYING"],hp: 90,  atk: 90,  def: 85,  spd: 100, spc: 125, catchRate: 3,   baseExp: 216, learnset: [[1,"thundershock"],[1,"drillpeck"],[51,"thunderbolt"],[55,"agility"],[60,"thunder"]], dex: "A legendary bird POKéMON that is said to appear from clouds while dropping enormous lightning bolts." },
    moltres:    { num: 146, name: "MOLTRES",    types: ["FIRE","FLYING"],    hp: 90,  atk: 100, def: 90,  spd: 90,  spc: 125, catchRate: 3,   baseExp: 217, learnset: [[1,"peck"],[1,"flamethrower"],[51,"fireblast"],[55,"agility"],[60,"skyattack"]], dex: "Known as the legendary bird of fire. Every flap of its wings creates a dazzling flash of flames." },
    dragonair:  { num: 148, name: "DRAGONAIR",  types: ["DRAGON"],           hp: 61,  atk: 84,  def: 65,  spd: 70,  spc: 70,  catchRate: 45,  baseExp: 144, evolve: { lv: 55, to: "dragonite" }, learnset: [[1,"wrap"],[1,"leer"],[20,"agility"],[35,"dragonrage"],[45,"hyperbeam"]], dex: "A mystical POKéMON that exudes a gentle aura. Has the ability to change climate conditions." },
    dragonite:  { num: 149, name: "DRAGONITE",  types: ["DRAGON","FLYING"],  hp: 91,  atk: 134, def: 95,  spd: 80,  spc: 100, catchRate: 45,  baseExp: 218, learnset: [[1,"wrap"],[1,"agility"],[35,"dragonrage"],[45,"surf"],[55,"hyperbeam"]], dex: "An extremely rarely seen marine POKéMON. Its intelligence is said to match that of humans." },
    mewtwo:     { num: 150, name: "MEWTWO",     types: ["PSYCHIC"],          hp: 106, atk: 110, def: 90,  spd: 130, spc: 154, catchRate: 3,   baseExp: 220, learnset: [[1,"confusion"],[1,"psychic"],[63,"barrier"],[70,"psychic"],[75,"hyperbeam"]], dex: "It was created by a scientist after years of horrific gene splicing and DNA engineering experiments." },
  };

  function createPokemon(speciesId, level) {
    const sp = SPECIES[speciesId];
    const iv = () => 6 + Math.floor(Math.random() * 10);
    const mon = {
      id: speciesId,
      name: sp.name,
      level,
      ivs: { hp: iv(), atk: iv(), def: iv(), spd: iv(), spc: iv() },
      exp: Math.pow(level, 3),
      status: null, // null | "PSN" | "PAR" | "BRN"
      moves: [],
      hp: 1,
      maxHp: 1, atk: 1, def: 1, spd: 1, spc: 1
    };
    recalcStats(mon, true);
    const learned = sp.learnset.filter(([lv]) => lv <= level).map(([, m]) => m);
    const last4 = learned.slice(-4);
    mon.moves = last4.map(m => ({ id: m, pp: MOVES[m].pp, maxPp: MOVES[m].pp }));
    return mon;
  }

  function recalcStats(mon, healHp = false) {
    const sp = SPECIES[mon.id];
    const lv = mon.level;
    const oldMax = mon.maxHp || 1;
    mon.maxHp = Math.floor(((sp.hp + mon.ivs.hp) * 2 * lv) / 100) + lv + 10;
    mon.atk   = Math.floor(((sp.atk + mon.ivs.atk) * 2 * lv) / 100) + 5;
    mon.def   = Math.floor(((sp.def + mon.ivs.def) * 2 * lv) / 100) + 5;
    mon.spd   = Math.floor(((sp.spd + mon.ivs.spd) * 2 * lv) / 100) + 5;
    mon.spc   = Math.floor(((sp.spc + mon.ivs.spc) * 2 * lv) / 100) + 5;
    if (healHp) mon.hp = mon.maxHp;
    else mon.hp = Math.min(mon.maxHp, mon.hp + Math.max(0, mon.maxHp - oldMax));
  }

  function expForLevel(lv) { return Math.pow(lv, 3); }

  const ITEMS = {
    pokeball:   { name: "POKé BALL",  price: 200, desc: "A device for catching wild POKéMON.", kind: "ball" },
    potion:     { name: "POTION",     price: 300, desc: "Restores a POKéMON's HP by 20 points.", kind: "heal", amount: 20 },
    antidote:   { name: "ANTIDOTE",   price: 100, desc: "Heals a poisoned POKéMON.", kind: "cure", status: "PSN" },
    parlyzheal: { name: "PARLYZ HEAL",price: 200, desc: "Heals a paralyzed POKéMON.", kind: "cure", status: "PAR" },
    burnheal:   { name: "BURN HEAL",  price: 250, desc: "Heals a burned POKéMON.", kind: "cure", status: "BRN" },
    parcel:     { name: "OAK's PARCEL", price: 0, desc: "A parcel for PROF.OAK from VIRIDIAN MART.", kind: "key" },
    moonstone:  { name: "MOON STONE",   price: 0,    desc: "A strange stone from MT.MOON.", kind: "key" },
    helixfossil:{ name: "HELIX FOSSIL", price: 0,    desc: "A fossilized prehistoric shell.", kind: "key" },
    domefossil: { name: "DOME FOSSIL",  price: 0,    desc: "A fossilized prehistoric shell.", kind: "key" },
    nugget:     { name: "NUGGET",       price: 5000, desc: "Made of pure gold. Very valuable!", kind: "key" },
    ssticket:   { name: "S.S. TICKET",  price: 0,    desc: "A ticket for the S.S.ANNE luxury ship.", kind: "key" },
    tm11:       { name: "TM11 BUBBLEBEAM", price: 0, desc: "Teaches BUBBLEBEAM to a POKéMON.", kind: "tm", move: "bubblebeam" },
    tm34:       { name: "TM34 BIDE",  price: 0,   desc: "Teaches BIDE to a POKéMON.", kind: "tm", move: "bide" },
    greatball:   { name: "GREAT BALL", price: 600, desc: "A good BALL with a higher catch rate.", kind: "ball", bonus: 1.5 },
    superpotion: { name: "SUPER POTION", price: 700, desc: "Restores a POKéMON's HP by 50 points.", kind: "heal", amount: 50 },
    awakening:   { name: "AWAKENING",  price: 250, desc: "Awakens a sleeping POKéMON.", kind: "cure", status: "SLP" },
    iceheal:     { name: "ICE HEAL",   price: 250, desc: "Defrosts a frozen POKéMON.", kind: "cure", status: "FRZ" },
    repel:       { name: "REPEL",      price: 350, desc: "Keeps weak wild POKéMON away for 100 steps.", kind: "repel", steps: 100 },
    rarecandy:   { name: "RARE CANDY", price: 0,   desc: "Raises a POKéMON's level by 1.", kind: "candy" },
    bikevoucher: { name: "BIKE VOUCHER", price: 0, desc: "Exchange at CERULEAN BIKE SHOP for a BICYCLE!", kind: "key" },
    bicycle:     { name: "BICYCLE",    price: 0,   desc: "A folding bike for fast travel outdoors.", kind: "bike" },
    hm01:        { name: "HM01 CUT",   price: 0,   desc: "Teaches CUT. Slices thin trees blocking paths.", kind: "hm", move: "cut" },
    tm28:        { name: "TM28 DIG",   price: 0,   desc: "Teaches DIG to a POKéMON.", kind: "tm", move: "dig" },
    tm24:        { name: "TM24 THUNDERBOLT", price: 0, desc: "Teaches THUNDERBOLT to a POKéMON.", kind: "tm", move: "thunderbolt" },
    ultraball:   { name: "ULTRA BALL", price: 1200, desc: "An ultra-high performance BALL.", kind: "ball", bonus: 2.0 },
    hyperpotion: { name: "HYPER POTION", price: 1200, desc: "Restores a POKéMON's HP by 200 points.", kind: "heal", amount: 200 },
    freshwater:  { name: "FRESH WATER", price: 200, desc: "Mineral water that heals 50 HP. Guards love it!", kind: "heal", amount: 50, drink: true },
    sodapop:     { name: "SODA POP",    price: 300, desc: "Fizzy soda that heals 60 HP.", kind: "heal", amount: 60, drink: true },
    lemonade:    { name: "LEMONADE",    price: 350, desc: "Sweet lemonade that heals 80 HP.", kind: "heal", amount: 80, drink: true },
    oldrod:      { name: "OLD ROD",     price: 0,   desc: "Use by water to fish for wild POKéMON!", kind: "rod" },
    hm05:        { name: "HM05 FLASH",  price: 0,   desc: "Teaches FLASH. Lights up pitch-black caves.", kind: "hm", move: "flash" },
    coincase:    { name: "COIN CASE",   price: 0,   desc: "Holds coins for the CELADON GAME CORNER.", kind: "key" },
    liftkey:     { name: "LIFT KEY",    price: 0,   desc: "Operates the elevator in ROCKET HIDEOUT.", kind: "key" },
    silphscope:  { name: "SILPH SCOPE", price: 0,   desc: "Identifies ghosts in POKéMON TOWER!", kind: "key" },
    pokeflute:   { name: "POKé FLUTE",  price: 0,   desc: "A flute whose sweet melody awakens sleeping POKéMON.", kind: "key" },
    tm21:        { name: "TM21 MEGA DRAIN", price: 0, desc: "Teaches MEGA DRAIN to a POKéMON.", kind: "tm", move: "megadrain" },
    goldteeth: { name: "GOLD TEETH", price: 0, desc: "Gold dentures of the SAFARI ZONE WARDEN.", kind: "key" },
    hm03: { name: "HM03 SURF", price: 0, desc: "Teaches SURF.", kind: "tm", move: "surf" },
    hm04: { name: "HM04 STRENGTH", price: 0, desc: "Teaches STRENGTH.", kind: "tm", move: "strength" },
    safariball: { name: "SAFARI BALL", price: 0, desc: "A special BALL used in the SAFARI ZONE.", kind: "ball" },
    iron: { name: "IRON", price: 9800, desc: "Raises DEFENSE.", kind: "vitamin" },
    tm16: { name: "TM16 PAY DAY", price: 3000, desc: "Teaches PAY DAY.", kind: "tm", move: "payday" },
    cardkey: { name: "CARD KEY", price: 0, desc: "Opens doors in SILPH CO.", kind: "key" },
    masterball: { name: "MASTER BALL", price: 0, desc: "The best BALL. It never fails.", kind: "ball" },
    fullheal: { name: "FULL HEAL", price: 600, desc: "Heals all status problems.", kind: "heal" },
    maxrevive: { name: "MAX REVIVE", price: 4000, desc: "Revives a fainted POKéMON.", kind: "heal" },
    escaperope: { name: "ESCAPE ROPE", price: 550, desc: "Escapes from caves.", kind: "key" },
    protein: { name: "PROTEIN", price: 9800, desc: "Raises ATTACK.", kind: "vitamin" },
    calcium: { name: "CALCIUM", price: 9800, desc: "Raises SPECIAL.", kind: "vitamin" },
    carbos: { name: "CARBOS", price: 9800, desc: "Raises SPEED.", kind: "vitamin" },
    hpup: { name: "HP UP", price: 9800, desc: "Raises HP.", kind: "vitamin" },
    xaccuracy: { name: "X ACCURACY", price: 950, desc: "Raises accuracy.", kind: "battle" },
    tm09: { name: "TM09 TAKE DOWN", price: 3000, desc: "Teaches TAKE DOWN.", kind: "tm", move: "takedown" },
    tm03: { name: "TM03 SWORDS DANCE", price: 4000, desc: "Teaches SWORDS DANCE.", kind: "tm", move: "swordsdance" },
    tm26: { name: "TM26 EARTHQUAKE", price: 3000, desc: "Teaches EARTHQUAKE.", kind: "tm", move: "earthquake" },
    tm36: { name: "TM36 SELFDESTRUCT", price: 2000, desc: "Teaches SELFDESTRUCT.", kind: "tm", move: "selfdestruct" },
    tm18: { name: "TM18 COUNTER", price: 2000, desc: "Teaches COUNTER.", kind: "tm", move: "counter" },
    tm46: { name: "TM46 PSYWAVE", price: 3000, desc: "Teaches PSYWAVE.", kind: "tm", move: "psywave" },
    tm23: { name: "TM23 DRAGON RAGE", price: 3300, desc: "Teaches DRAGON RAGE.", kind: "tm", move: "dragonrage" },
    tm15: { name: "TM15 HYPER BEAM", price: 5500, desc: "Teaches HYPER BEAM.", kind: "tm", move: "hyperbeam" },
    tm50: { name: "TM50 SUBSTITUTE", price: 7700, desc: "Teaches SUBSTITUTE.", kind: "tm", move: "substitute" },

    secretkey:   { name: "SECRET KEY",  price: 0,    desc: "Opens the locked door to CINNABAR GYM.", kind: "key" },
    oldamber:    { name: "OLD AMBER",   price: 0,    desc: "A fossilized resin containing ancient POKéMON DNA.", kind: "key" },
    tm38:        { name: "TM38 FIRE BLAST", price: 0, desc: "Teaches FIRE BLAST to a POKéMON.", kind: "tm", move: "fireblast" },
    tm27:        { name: "TM27 FISSURE", price: 0,   desc: "Teaches FISSURE to a POKéMON.", kind: "tm", move: "fissure" },
    hyperpotion: { name: "HYPER POTION", price: 1200, desc: "Restores 200 HP to a POKéMON.", kind: "heal", heal: 200 },
    maxpotion:   { name: "MAX POTION",  price: 2500, desc: "Fully restores a POKéMON's HP.", kind: "heal", heal: 999 },
    fullrestore: { name: "FULL RESTORE", price: 3000, desc: "Fully restores HP and status.", kind: "heal", heal: 999, cure: true },
    revive:      { name: "REVIVE",      price: 1500, desc: "Revives a fainted POKéMON with half HP.", kind: "revive" },
  };

  // Authentic Pokémon Red Wild Encounter tables
  const ENCOUNTERS = {
    route_1: [
      [3, "pidgey"], [3, "rattata"], [3, "rattata"], [2, "rattata"], [2, "pidgey"],
      [3, "pidgey"], [3, "pidgey"], [4, "rattata"], [4, "pidgey"], [5, "pidgey"]
    ],
    route_2: [
      [3, "rattata"], [3, "pidgey"], [4, "pidgey"], [4, "rattata"], [5, "pidgey"],
      [3, "weedle"], [2, "rattata"], [5, "rattata"], [4, "weedle"], [5, "weedle"]
    ],
    route_22: [
      [3, "rattata"], [3, "nidoranm"], [4, "rattata"], [4, "nidoranm"], [2, "rattata"],
      [2, "nidoranm"], [3, "spearow"], [5, "spearow"], [3, "nidoranf"], [4, "nidoranf"]
    ],
    route_2_south: [
      [3, "rattata"], [3, "pidgey"], [4, "pidgey"], [4, "rattata"], [5, "pidgey"],
      [3, "weedle"], [2, "rattata"], [5, "rattata"], [4, "weedle"], [5, "weedle"]
    ],
    route_2_north: [
      [3, "rattata"], [3, "pidgey"], [4, "pidgey"], [4, "rattata"], [5, "pidgey"],
      [3, "weedle"], [4, "weedle"], [5, "weedle"]
    ],

    route_3: [
      [6,"pidgey"],[5,"spearow"],[7,"pidgey"],[6,"spearow"],[7,"spearow"],
      [8,"pidgey"],[8,"spearow"],[3,"jigglypuff"],[5,"jigglypuff"],[7,"jigglypuff"]
    ],
    mt_moon_1f: [
      [8,"zubat"],[7,"zubat"],[9,"zubat"],[8,"geodude"],[6,"zubat"],
      [10,"zubat"],[10,"geodude"],[8,"paras"],[11,"zubat"],[8,"clefairy"]
    ],
    mt_moon_b1f: [
      [8,"zubat"],[7,"zubat"],[7,"geodude"],[8,"geodude"],[9,"zubat"],
      [10,"paras"],[10,"zubat"],[11,"zubat"],[9,"clefairy"],[9,"geodude"]
    ],
    mt_moon_b2f: [
      [9,"zubat"],[9,"geodude"],[10,"zubat"],[10,"geodude"],[11,"zubat"],
      [10,"paras"],[12,"paras"],[10,"clefairy"],[12,"zubat"],[12,"clefairy"]
    ],
    route_4: [
      [10,"rattata"],[10,"spearow"],[8,"rattata"],[6,"ekans"],[8,"spearow"],
      [10,"ekans"],[12,"rattata"],[12,"spearow"],[8,"ekans"],[12,"ekans"]
    ],
    route_24: [
      [7,"weedle"],[8,"kakuna"],[12,"pidgey"],[12,"oddish"],[13,"oddish"],
      [10,"abra"],[14,"oddish"],[7,"caterpie"],[8,"metapod"],[12,"pidgey"]
    ],
    route_25: [
      [8,"weedle"],[9,"kakuna"],[13,"pidgey"],[12,"oddish"],[13,"oddish"],
      [12,"abra"],[14,"oddish"],[10,"abra"],[7,"metapod"],[8,"caterpie"]
    ],
    viridian_forest: [
      [4, "weedle"], [5, "kakuna"], [3, "weedle"], [5, "weedle"], [4, "kakuna"],
      [6, "kakuna"], [4, "metapod"], [3, "caterpie"], [3, "pikachu"], [5, "pikachu"]
    ],
    route_5: [
      [13,"oddish"],[13,"pidgey"],[15,"pidgey"],[10,"mankey"],[12,"mankey"],
      [15,"oddish"],[16,"oddish"],[16,"pidgey"],[14,"mankey"],[16,"mankey"]
    ],
    route_6: [
      [13,"oddish"],[13,"pidgey"],[15,"pidgey"],[10,"mankey"],[12,"mankey"],
      [15,"oddish"],[16,"oddish"],[16,"pidgey"],[14,"mankey"],[16,"mankey"]
    ],
    route_11: [
      [14,"ekans"],[15,"spearow"],[12,"ekans"],[9,"drowzee"],[13,"spearow"],
      [13,"drowzee"],[15,"ekans"],[17,"spearow"],[11,"drowzee"],[15,"drowzee"]
    ],
    digletts_cave: [
      [18,"diglett"],[19,"diglett"],[17,"diglett"],[20,"diglett"],[16,"diglett"],
      [15,"diglett"],[21,"diglett"],[22,"diglett"],[29,"dugtrio"],[31,"dugtrio"]
    ],
    route_9: [
      [16,"rattata"],[16,"spearow"],[14,"rattata"],[11,"ekans"],[13,"spearow"],
      [15,"ekans"],[17,"rattata"],[17,"spearow"],[13,"ekans"],[17,"ekans"]
    ],
    route_10: [
      [16,"voltorb"],[16,"spearow"],[14,"voltorb"],[11,"ekans"],[13,"spearow"],
      [15,"ekans"],[17,"voltorb"],[17,"spearow"],[13,"ekans"],[17,"ekans"]
    ],
    rock_tunnel_1f: [
      [16,"zubat"],[17,"zubat"],[17,"geodude"],[15,"machop"],[16,"geodude"],
      [18,"zubat"],[15,"zubat"],[17,"machop"],[13,"onix"],[15,"onix"]
    ],
    rock_tunnel_b1f: [
      [16,"zubat"],[17,"zubat"],[17,"geodude"],[15,"machop"],[16,"geodude"],
      [18,"zubat"],[17,"machop"],[17,"onix"],[13,"onix"],[18,"geodude"]
    ],
    route_8: [
      [18,"pidgey"],[18,"mankey"],[17,"ekans"],[16,"growlithe"],[20,"pidgey"],
      [20,"mankey"],[19,"ekans"],[17,"growlithe"],[15,"growlithe"],[18,"growlithe"]
    ],
    route_7: [
      [19,"pidgey"],[19,"oddish"],[17,"mankey"],[22,"oddish"],[22,"pidgey"],
      [18,"mankey"],[18,"growlithe"],[20,"growlithe"],[19,"mankey"],[20,"mankey"]
    ],
    pokemon_tower_3f: [
      [20,"gastly"],[21,"gastly"],[22,"gastly"],[23,"gastly"],[19,"gastly"],
      [18,"gastly"],[24,"gastly"],[20,"cubone"],[22,"cubone"],[25,"haunter"]
    ],
    pokemon_tower_4f: [
      [20,"gastly"],[21,"gastly"],[22,"gastly"],[23,"gastly"],[19,"gastly"],
      [18,"gastly"],[25,"haunter"],[20,"cubone"],[22,"cubone"],[24,"gastly"]
    ],
    pokemon_tower_5f: [
      [20,"gastly"],[21,"gastly"],[22,"gastly"],[23,"gastly"],[19,"gastly"],
      [18,"gastly"],[25,"haunter"],[20,"cubone"],[22,"cubone"],[24,"gastly"]
    ],
    pokemon_tower_6f: [
      [21,"gastly"],[22,"gastly"],[23,"gastly"],[24,"gastly"],[20,"gastly"],
      [19,"gastly"],[26,"haunter"],[22,"cubone"],[24,"cubone"],[28,"haunter"]
    ],
    pokemon_tower_7f: [
      [21,"gastly"],[22,"gastly"],[23,"gastly"],[24,"gastly"],[20,"gastly"],
      [28,"haunter"],[22,"cubone"],[24,"cubone"],[28,"haunter"],[30,"haunter"]
    ]
,
    route_12: [[24,"oddish"],[25,"pidgey"],[23,"oddish"],[24,"venonat"],[25,"bellsprout"],[26,"gloom"]],
    route_13: [[24,"oddish"],[25,"pidgey"],[27,"pidgeotto"],[24,"venonat"],[26,"gloom"],[25,"pidgey"]],
    route_14: [[24,"oddish"],[26,"pidgeotto"],[23,"venonat"],[24,"bellsprout"],[26,"gloom"]],
    route_15: [[24,"oddish"],[26,"pidgeotto"],[23,"venonat"],[26,"gloom"],[28,"venomoth"]],
    route_16: [[20,"spearow"],[22,"spearow"],[18,"rattata"],[20,"spearow"],[22,"rattata"]],
    route_17: [[20,"spearow"],[22,"spearow"],[25,"spearow"],[24,"spearow"],[27,"ponyta"]],
    route_18: [[20,"spearow"],[22,"spearow"],[25,"spearow"],[24,"spearow"]],
    safari_zone_center: [[22,"nidoranm"],[25,"rhyhorn"],[22,"venonat"],[24,"exeggcute"],[31,"nidorino"],[31,"nidorina"],[23,"scyther"],[23,"kangaskhan"]],
    safari_zone_east: [[24,"nidoranm"],[26,"rhyhorn"],[23,"venonat"],[25,"exeggcute"],[33,"nidorino"],[23,"scyther"]],
    safari_zone_west: [[25,"nidoranm"],[26,"rhyhorn"],[23,"venonat"],[24,"exeggcute"],[33,"nidorino"],[23,"scyther"]],
    safari_zone_north: [[22,"nidoranm"],[26,"rhyhorn"],[23,"venonat"],[25,"exeggcute"],[30,"nidorino"],[23,"scyther"]],

    route_19: [[20,"tentacool"],[25,"tentacool"],[30,"tentacool"],[35,"tentacruel"]],
    route_20: [[20,"tentacool"],[25,"tentacool"],[30,"tentacool"],[35,"tentacruel"]],
    route_21: [[21,"tangela"],[28,"tangela"],[30,"tentacool"],[32,"pidgeotto"],[35,"tentacruel"]],
    seafoam_islands_1f: [[30,"seel"],[30,"slowpoke"],[30,"shellder"],[30,"horsea"],[28,"krabby"],[30,"psyduck"],[32,"golduck"]],
    seafoam_islands_b4f: [[32,"seel"],[37,"dewgong"],[32,"slowpoke"],[37,"slowbro"],[34,"kingler"],[34,"seadra"],[36,"golduck"]],
    pokemon_mansion_1f: [[32,"koffing"],[30,"vulpix"],[34,"growlithe"],[34,"ponyta"],[32,"grimer"],[37,"weezing"]],
    pokemon_mansion_b1f: [[33,"koffing"],[34,"ponyta"],[35,"grimer"],[38,"magmar"],[39,"weezing"],[39,"muk"],[35,"ditto"]],
    route_23: [[36,"fearow"],[38,"arbok"],[38,"sandslash"],[41,"ditto"],[43,"fearow"]],
    victory_road_1f: [[36,"machoke"],[38,"graveler"],[39,"onix"],[40,"golbat"],[41,"marowak"],[42,"venomoth"]],
    victory_road_2f: [[38,"machoke"],[40,"graveler"],[41,"onix"],[42,"golbat"],[43,"marowak"],[44,"rhyhorn"]],
    power_plant: [[24,"pikachu"],[30,"magnemite"],[32,"voltorb"],[35,"magneton"],[36,"electabuzz"],[36,"raichu"]],
    cerulean_cave_1f: [[49,"golbat"],[52,"hypno"],[52,"magneton"],[53,"dodrio"],[54,"venomoth"],[55,"kadabra"],[55,"rhydon"],[55,"ditto"],[56,"chansey"]],
    cerulean_cave_b1f: [[55,"rhydon"],[55,"marowak"],[55,"electrode"],[56,"chansey"],[57,"parasect"],[58,"raichu"],[60,"ditto"],[64,"lickitung"]],
  };


  const MOVE_DESCS = {
    tackle: "A full-body charge attack.",
    scratch: "Scratches the foe with sharp claws.",
    pound: "Pounds the foe with forelegs or tail.",
    quickattack: "Strikes first with blinding speed.",
    ember: "Weak fire attack; may inflict a burn.",
    flamethrower: "Scorches the foe with intense flames.",
    fireblast: "All-consuming star of intense fire.",
    watergun: "Squirts water to attack the foe.",
    bubblebeam: "Sprays bubbles that may lower SPEED.",
    surf: "Creates a huge wave to crash on foes.",
    hydro_pump: "Blasts water at tremendous pressure.",
    vinewhip: "Strikes the foe with slender vines.",
    razorleaf: "Cuts the foe with sharp-edged leaves.",
    solarbeam: "Absorbs sunlight to unleash a beam.",
    thundershock: "Jolts the foe; may cause paralysis.",
    thunderbolt: "Strong electric blast; may paralyze.",
    thunder: "Massive lightning bolt; may paralyze.",
    psychic: "Powerful telekinetic blast on the foe.",
    psybeam: "Fires a peculiar ray at the target.",
    confusion: "Weak telekinetic attack on the foe.",
    icebeam: "Fires an icy beam that may freeze.",
    blizzard: "Howling snowstorm that hits hard.",
    earthquake: "Shakes the ground with massive force.",
    dig: "Burrows underground, then strikes.",
    bodyslam: "Full-body slam that may paralyze.",
    hyperbeam: "Devastating beam of immense power.",
    slash: "Slashes viciously with sharp claws.",
    fly: "Flies up high, then dives on the foe.",
    cut: "Slices the foe with sharp blades.",
    strength: "Hurls a mighty punch at the foe.",
    thunderwave: "Weak jolt that paralyzes the foe.",
    hypnosis: "Lulls the foe into a deep sleep.",
    recover: "Restores up to half of max HP.",
    swordsdance: "Frenzied dance that sharply ups ATK.",
    agility: "Relaxes body to sharply boost SPEED.",
    growl: "Cute growl that lowers foe's ATTACK.",
    tailwhip: "Wags tail to lower foe's DEFENSE.",
    leer: "Intimidating glare lowers DEFENSE.",
    stringshot: "Binds foe in silk to lower SPEED.",
    poisonsting: "Toxic barb that may poison the foe.",
    sludge: "Hurls toxic sludge; may poison foe.",
    rockthrow: "Drops small rocks onto the target.",
    rockslide: "Hurls large boulders at the target.",
    karatechop: "Sharp chopping blow to the foe.",
    submission: "Reckless body slam that also recoils.",
    seismictoss: "Hurls the foe using gravity's force.",
    wingattack: "Strikes the foe with spread wings.",
    drillpeck: "Corkscrewing beak jab at the foe.",
    shadowball: "Hurls a shadowy blob at the target.",
    nightshade: "Inflicts eerie damage on the foe.",
    dragonrage: "Shock wave of pure draconic fury.",
    megadrain: "Steals HP from the foe to heal self.",
    sleeppowder: "Scatters sleep-inducing dust.",
    stunspore: "Scatters powder to paralyze the foe.",
    toxic: "Badly poisons the foe with toxin.",
    firepunch: "A fiery punch that may cause a burn.",
    icepunch: "An icy punch that may freeze the foe.",
    thunderpunch: "Electrified punch; may paralyze.",
  };

  function getMoveDescription(moveId) {
    if (MOVE_DESCS[moveId]) return MOVE_DESCS[moveId];
    const mv = MOVES[moveId];
    if (!mv) return "A mysterious POKéMON technique.";
    if (mv.power > 0) {
      let s = "A " + mv.type + "-type attack";
      if (mv.status) s += " that may inflict " + mv.status;
      else if (mv.stat) s += " with a stat effect";
      else if (mv.power >= 90) s += " of tremendous force";
      else if (mv.power >= 65) s += " with solid power";
      return s + ".";
    }
    if (mv.status) return "Inflicts " + mv.status + " status on the foe.";
    if (mv.stat) {
      const who = mv.stat.target === "self" ? "user's" : "foe's";
      const dir = mv.stat.delta > 0 ? "Raises" : "Lowers";
      return dir + " the " + who + " " + mv.stat.stat.toUpperCase() + ".";
    }
    return "A tactical " + mv.type + "-type status move.";
  }

  const TMHM_COMPAT = {
    abra: "megapunch megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage psychicm teleport mimic doubleteam reflect bide metronome skullbash rest thunderwave psywave triattack substitute flash",
    aerodactyl: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage dragonrage mimic doubleteam reflect bide fireblast swift skyattack rest substitute fly",
    alakazam: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage dig psychicm teleport mimic doubleteam reflect bide metronome skullbash rest thunderwave psywave triattack substitute flash",
    arbok: "toxic bodyslam takedown doubleedge hyperbeam rage megadrain earthquake fissure dig mimic doubleteam bide skullbash rest rockslide substitute strength",
    arcanine: "toxic bodyslam takedown doubleedge hyperbeam rage dragonrage dig teleport mimic doubleteam reflect bide fireblast swift skullbash rest substitute",
    articuno: "razorwind whirlwind toxic takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage mimic doubleteam reflect bide swift skyattack rest substitute fly",
    beedrill: "swordsdance toxic takedown doubleedge hyperbeam rage megadrain mimic doubleteam reflect bide swift skullbash rest substitute cut",
    bellsprout: "swordsdance toxic takedown doubleedge rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    blastoise: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage earthquake fissure dig mimic doubleteam reflect bide skullbash rest substitute surf strength",
    bulbasaur: "swordsdance toxic bodyslam takedown doubleedge rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    butterfree: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage megadrain solarbeam psychicm teleport mimic doubleteam reflect bide swift rest psywave substitute",
    caterpie: "",
    chansey: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage solarbeam thunderbolt thunder psychicm teleport mimic doubleteam reflect bide metronome eggbomb fireblast skullbash softboiled rest thunderwave psywave triattack substitute strength flash",
    charizard: "megapunch swordsdance megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage dragonrage earthquake fissure dig mimic doubleteam reflect bide fireblast swift skullbash rest substitute cut strength",
    charmander: "megapunch swordsdance megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage dragonrage dig mimic doubleteam reflect bide fireblast swift skullbash rest substitute cut strength",
    charmeleon: "megapunch swordsdance megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage dragonrage dig mimic doubleteam reflect bide fireblast swift skullbash rest substitute cut strength",
    clefable: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage solarbeam thunderbolt thunder psychicm teleport mimic doubleteam reflect bide metronome fireblast skullbash rest thunderwave psywave triattack substitute strength flash",
    clefairy: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard submission counter seismictoss rage solarbeam thunderbolt thunder psychicm teleport mimic doubleteam reflect bide metronome fireblast skullbash rest thunderwave psywave triattack substitute strength flash",
    cloyster: "toxic takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage teleport mimic doubleteam reflect bide selfdestruct swift rest explosion triattack substitute surf",
    cubone: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide fireblast skullbash rest substitute strength",
    dewgong: "toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday rage mimic doubleteam bide skullbash rest substitute surf strength",
    diglett: "toxic bodyslam takedown doubleedge rage earthquake fissure dig mimic doubleteam bide rest rockslide substitute",
    ditto: "",
    dodrio: "whirlwind toxic bodyslam takedown doubleedge hyperbeam rage mimic doubleteam reflect bide skullbash skyattack rest triattack substitute fly",
    doduo: "whirlwind toxic bodyslam takedown doubleedge rage mimic doubleteam reflect bide skullbash skyattack rest triattack substitute fly",
    dragonair: "toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage dragonrage thunderbolt thunder mimic doubleteam reflect bide fireblast swift skullbash rest thunderwave substitute surf",
    dragonite: "razorwind toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage dragonrage thunderbolt thunder mimic doubleteam reflect bide fireblast swift skullbash rest thunderwave substitute surf strength",
    dratini: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage dragonrage thunderbolt thunder mimic doubleteam reflect bide fireblast swift skullbash rest thunderwave substitute surf",
    drowzee: "megapunch megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage psychicm teleport mimic doubleteam reflect bide metronome skullbash dreameater rest thunderwave psywave triattack substitute flash",
    dugtrio: "toxic bodyslam takedown doubleedge hyperbeam rage earthquake fissure dig mimic doubleteam bide rest rockslide substitute",
    eevee: "toxic bodyslam takedown doubleedge rage mimic doubleteam reflect bide swift skullbash rest substitute",
    ekans: "toxic bodyslam takedown doubleedge rage megadrain earthquake fissure dig mimic doubleteam bide skullbash rest rockslide substitute strength",
    electabuzz: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage thunderbolt thunder psychicm teleport mimic doubleteam reflect bide metronome swift skullbash rest thunderwave psywave substitute strength flash",
    electrode: "toxic takedown hyperbeam rage thunderbolt thunder teleport mimic doubleteam reflect bide selfdestruct swift skullbash rest thunderwave explosion substitute flash",
    exeggcute: "toxic takedown doubleedge rage psychicm teleport mimic doubleteam reflect bide selfdestruct eggbomb rest psywave explosion substitute",
    exeggutor: "toxic takedown doubleedge hyperbeam rage megadrain solarbeam psychicm teleport mimic doubleteam reflect bide selfdestruct eggbomb rest psywave explosion substitute strength",
    farfetchd: "razorwind swordsdance whirlwind toxic bodyslam takedown doubleedge rage mimic doubleteam reflect bide swift skullbash rest substitute cut fly",
    fearow: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage mimic doubleteam bide swift skyattack rest substitute fly",
    flareon: "toxic bodyslam takedown doubleedge hyperbeam rage mimic doubleteam reflect bide fireblast swift skullbash rest substitute",
    gastly: "toxic rage megadrain thunderbolt thunder psychicm mimic doubleteam bide selfdestruct dreameater rest psywave explosion substitute",
    gengar: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage megadrain thunderbolt thunder psychicm mimic doubleteam bide metronome selfdestruct skullbash dreameater rest psywave explosion substitute strength",
    geodude: "megapunch toxic bodyslam takedown doubleedge submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide metronome selfdestruct fireblast rest explosion rockslide substitute strength",
    gloom: "swordsdance toxic takedown doubleedge rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    golbat: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage megadrain mimic doubleteam bide swift rest substitute",
    goldeen: "toxic horndrill takedown doubleedge bubblebeam watergun icebeam blizzard rage mimic doubleteam bide swift skullbash rest substitute surf",
    golduck: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday submission counter seismictoss rage dig mimic doubleteam bide swift skullbash rest substitute surf strength",
    golem: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide metronome selfdestruct fireblast rest explosion rockslide substitute strength",
    graveler: "megapunch toxic bodyslam takedown doubleedge submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide metronome selfdestruct fireblast rest explosion rockslide substitute strength",
    grimer: "toxic bodyslam rage megadrain thunderbolt thunder mimic doubleteam bide selfdestruct fireblast rest explosion substitute",
    growlithe: "toxic bodyslam takedown doubleedge rage dragonrage dig mimic doubleteam reflect bide fireblast swift skullbash rest substitute",
    gyarados: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage dragonrage thunderbolt thunder mimic doubleteam reflect bide fireblast skullbash rest substitute surf strength",
    haunter: "toxic rage megadrain thunderbolt thunder psychicm mimic doubleteam bide selfdestruct dreameater rest psywave explosion substitute",
    hitmonchan: "megapunch megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage mimic doubleteam bide metronome swift skullbash rest substitute strength",
    hitmonlee: "megapunch megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage mimic doubleteam bide metronome swift skullbash rest substitute strength",
    horsea: "toxic takedown doubleedge bubblebeam watergun icebeam blizzard rage mimic doubleteam bide swift skullbash rest substitute surf",
    hypno: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage psychicm teleport mimic doubleteam reflect bide metronome skullbash dreameater rest thunderwave psywave triattack substitute flash",
    ivysaur: "swordsdance toxic bodyslam takedown doubleedge rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    jigglypuff: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard submission counter seismictoss rage solarbeam thunderbolt thunder psychicm teleport mimic doubleteam reflect bide fireblast skullbash rest thunderwave psywave triattack substitute strength flash",
    jolteon: "toxic bodyslam takedown doubleedge hyperbeam rage thunderbolt thunder mimic doubleteam reflect bide swift skullbash rest thunderwave substitute flash",
    jynx: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage psychicm teleport mimic doubleteam reflect bide metronome skullbash rest psywave substitute",
    kabuto: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage mimic doubleteam reflect bide rest substitute surf",
    kabutops: "razorwind swordsdance megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission seismictoss rage mimic doubleteam reflect bide skullbash rest substitute surf",
    kadabra: "megapunch megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage dig psychicm teleport mimic doubleteam reflect bide metronome skullbash rest thunderwave psywave triattack substitute flash",
    kakuna: "",
    kangaskhan: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage thunderbolt thunder earthquake fissure mimic doubleteam bide fireblast skullbash rest rockslide substitute surf strength",
    kingler: "swordsdance toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage mimic doubleteam bide rest substitute cut surf strength",
    koffing: "toxic rage thunderbolt thunder mimic doubleteam bide selfdestruct fireblast rest explosion substitute",
    krabby: "swordsdance toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage mimic doubleteam bide rest substitute cut surf strength",
    lapras: "toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage solarbeam dragonrage thunderbolt thunder psychicm mimic doubleteam reflect bide skullbash rest psywave substitute surf strength",
    lickitung: "megapunch swordsdance megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage thunderbolt thunder earthquake fissure mimic doubleteam bide fireblast skullbash rest substitute cut surf strength",
    machamp: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide metronome fireblast skullbash rest rockslide substitute strength",
    machoke: "megapunch megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide metronome fireblast skullbash rest rockslide substitute strength",
    machop: "megapunch megakick toxic bodyslam takedown doubleedge submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide metronome fireblast skullbash rest rockslide substitute strength",
    magikarp: "",
    magmar: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage psychicm teleport mimic doubleteam bide metronome fireblast skullbash rest psywave substitute strength",
    magnemite: "toxic takedown doubleedge rage thunderbolt thunder teleport mimic doubleteam reflect bide swift rest thunderwave substitute flash",
    magneton: "toxic takedown doubleedge hyperbeam rage thunderbolt thunder teleport mimic doubleteam reflect bide swift rest thunderwave substitute flash",
    mankey: "megapunch megakick toxic bodyslam takedown doubleedge payday submission counter seismictoss rage thunderbolt thunder dig mimic doubleteam bide metronome swift skullbash rest rockslide substitute strength",
    marowak: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage earthquake fissure dig mimic doubleteam bide fireblast skullbash rest substitute strength",
    meowth: "toxic bodyslam takedown doubleedge bubblebeam watergun payday rage thunderbolt thunder mimic doubleteam bide swift skullbash rest substitute",
    metapod: "",
    mewtwo: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday submission counter seismictoss rage solarbeam thunderbolt thunder psychicm teleport mimic doubleteam reflect bide metronome selfdestruct fireblast skullbash rest thunderwave psywave triattack substitute strength flash",
    moltres: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage mimic doubleteam reflect bide fireblast swift skyattack rest substitute fly",
    mrmime: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam submission counter seismictoss rage solarbeam thunderbolt thunder psychicm teleport mimic doubleteam reflect bide metronome skullbash rest thunderwave psywave substitute flash",
    muk: "toxic bodyslam hyperbeam rage megadrain thunderbolt thunder mimic doubleteam bide selfdestruct fireblast rest explosion substitute",
    nidoking: "megapunch megakick toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday submission counter seismictoss rage thunderbolt thunder earthquake fissure mimic doubleteam reflect bide fireblast skullbash rest rockslide substitute surf strength",
    nidoqueen: "megapunch megakick toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday submission counter seismictoss rage thunderbolt thunder earthquake fissure mimic doubleteam reflect bide fireblast skullbash rest rockslide substitute surf strength",
    nidoranf: "toxic bodyslam takedown doubleedge blizzard rage thunderbolt thunder mimic doubleteam reflect bide skullbash rest substitute",
    nidoranm: "toxic horndrill bodyslam takedown doubleedge blizzard rage thunderbolt thunder mimic doubleteam reflect bide skullbash rest substitute",
    nidorina: "toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage thunderbolt thunder mimic doubleteam reflect bide skullbash rest substitute",
    nidorino: "toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage thunderbolt thunder mimic doubleteam reflect bide skullbash rest substitute",
    ninetales: "toxic bodyslam takedown doubleedge hyperbeam rage dig mimic doubleteam reflect bide fireblast swift skullbash rest substitute",
    oddish: "swordsdance toxic takedown doubleedge rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    omanyte: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage mimic doubleteam reflect bide rest substitute surf",
    omastar: "toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission seismictoss rage mimic doubleteam reflect bide skullbash rest substitute surf",
    onix: "toxic bodyslam takedown doubleedge rage earthquake fissure dig mimic doubleteam bide selfdestruct skullbash rest explosion rockslide substitute strength",
    paras: "swordsdance toxic bodyslam takedown doubleedge rage megadrain solarbeam dig mimic doubleteam reflect bide skullbash rest substitute cut",
    parasect: "swordsdance toxic bodyslam takedown doubleedge hyperbeam rage megadrain solarbeam dig mimic doubleteam reflect bide skullbash rest substitute cut",
    persian: "toxic bodyslam takedown doubleedge bubblebeam watergun hyperbeam payday rage thunderbolt thunder mimic doubleteam bide swift skullbash rest substitute",
    pidgeot: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage mimic doubleteam reflect bide swift skyattack rest substitute fly",
    pidgeotto: "razorwind whirlwind toxic takedown doubleedge rage mimic doubleteam reflect bide swift skyattack rest substitute fly",
    pidgey: "razorwind whirlwind toxic takedown doubleedge rage mimic doubleteam reflect bide swift skyattack rest substitute fly",
    pikachu: "megapunch megakick toxic bodyslam takedown doubleedge payday submission seismictoss rage thunderbolt thunder mimic doubleteam reflect bide swift skullbash rest thunderwave substitute flash",
    pinsir: "swordsdance toxic bodyslam takedown doubleedge hyperbeam submission seismictoss rage mimic doubleteam bide rest substitute cut strength",
    poliwag: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard rage psychicm mimic doubleteam bide skullbash rest psywave substitute surf",
    poliwhirl: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard submission counter seismictoss rage earthquake fissure psychicm mimic doubleteam bide metronome skullbash rest psywave substitute surf strength",
    poliwrath: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage earthquake fissure psychicm mimic doubleteam bide metronome skullbash rest psywave substitute surf strength",
    ponyta: "toxic horndrill bodyslam takedown doubleedge rage mimic doubleteam reflect bide fireblast swift skullbash rest substitute",
    porygon: "toxic takedown doubleedge icebeam blizzard hyperbeam rage thunderbolt thunder psychicm teleport mimic doubleteam reflect bide swift skullbash rest thunderwave psywave triattack substitute flash",
    primeape: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam payday submission counter seismictoss rage thunderbolt thunder dig mimic doubleteam bide metronome swift skullbash rest rockslide substitute strength",
    psyduck: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard payday submission counter seismictoss rage dig mimic doubleteam bide swift skullbash rest substitute surf strength",
    raichu: "megapunch megakick toxic bodyslam takedown doubleedge hyperbeam payday submission seismictoss rage thunderbolt thunder mimic doubleteam reflect bide swift skullbash rest thunderwave substitute flash",
    rapidash: "toxic horndrill bodyslam takedown doubleedge hyperbeam rage mimic doubleteam reflect bide fireblast swift skullbash rest substitute",
    raticate: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage thunderbolt thunder dig mimic doubleteam bide swift skullbash rest substitute",
    rattata: "toxic bodyslam takedown doubleedge bubblebeam watergun blizzard rage thunderbolt thunder dig mimic doubleteam bide swift skullbash rest substitute",
    rhydon: "megapunch megakick toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday submission counter seismictoss rage thunderbolt thunder earthquake fissure dig mimic doubleteam bide fireblast skullbash rest rockslide substitute surf strength",
    rhyhorn: "toxic horndrill bodyslam takedown doubleedge rage thunderbolt thunder earthquake fissure dig mimic doubleteam bide fireblast skullbash rest rockslide substitute strength",
    sandshrew: "swordsdance toxic bodyslam takedown doubleedge submission seismictoss rage earthquake fissure dig mimic doubleteam bide swift skullbash rest rockslide substitute cut strength",
    sandslash: "swordsdance toxic bodyslam takedown doubleedge hyperbeam submission seismictoss rage earthquake fissure dig mimic doubleteam bide swift skullbash rest rockslide substitute cut strength",
    scyther: "swordsdance toxic takedown doubleedge hyperbeam rage mimic doubleteam bide swift skullbash rest substitute cut",
    seadra: "toxic takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage mimic doubleteam bide swift skullbash rest substitute surf",
    seaking: "toxic horndrill takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage mimic doubleteam bide swift skullbash rest substitute surf",
    seel: "toxic horndrill bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard payday rage mimic doubleteam bide skullbash rest substitute surf strength",
    shellder: "toxic takedown doubleedge bubblebeam watergun icebeam blizzard rage teleport mimic doubleteam reflect bide selfdestruct swift rest explosion triattack substitute surf",
    slowbro: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday submission counter seismictoss rage earthquake fissure dig psychicm teleport mimic doubleteam reflect bide fireblast swift skullbash rest thunderwave psywave triattack substitute surf strength flash",
    slowpoke: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard payday rage earthquake fissure dig psychicm teleport mimic doubleteam reflect bide fireblast swift skullbash rest thunderwave psywave triattack substitute surf strength flash",
    snorlax: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam payday submission counter seismictoss rage solarbeam thunderbolt thunder earthquake fissure psychicm mimic doubleteam reflect bide metronome selfdestruct fireblast skullbash rest psywave rockslide substitute surf strength",
    spearow: "razorwind whirlwind toxic takedown doubleedge rage mimic doubleteam bide swift skyattack rest substitute fly",
    squirtle: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard submission counter seismictoss rage dig mimic doubleteam reflect bide skullbash rest substitute surf strength",
    starmie: "toxic takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage thunderbolt thunder psychicm teleport mimic doubleteam reflect bide swift skullbash rest thunderwave psywave triattack substitute surf flash",
    staryu: "toxic takedown doubleedge bubblebeam watergun icebeam blizzard rage thunderbolt thunder psychicm teleport mimic doubleteam reflect bide swift skullbash rest thunderwave psywave triattack substitute surf flash",
    tangela: "swordsdance toxic bodyslam takedown doubleedge hyperbeam rage megadrain solarbeam mimic doubleteam bide skullbash rest substitute cut",
    tauros: "toxic horndrill bodyslam takedown doubleedge icebeam blizzard hyperbeam rage thunderbolt thunder earthquake fissure mimic doubleteam bide fireblast skullbash rest substitute strength",
    tentacool: "swordsdance toxic takedown doubleedge bubblebeam watergun icebeam blizzard rage megadrain mimic doubleteam reflect bide skullbash rest substitute cut surf",
    tentacruel: "swordsdance toxic takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage megadrain mimic doubleteam reflect bide skullbash rest substitute cut surf",
    vaporeon: "toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam rage mimic doubleteam reflect bide swift skullbash rest substitute surf",
    venomoth: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage megadrain solarbeam psychicm teleport mimic doubleteam reflect bide swift rest psywave substitute",
    venonat: "toxic takedown doubleedge rage megadrain solarbeam psychicm mimic doubleteam reflect bide rest psywave substitute",
    venusaur: "swordsdance toxic bodyslam takedown doubleedge hyperbeam rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    victreebel: "swordsdance toxic bodyslam takedown doubleedge hyperbeam rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    vileplume: "swordsdance toxic bodyslam takedown doubleedge hyperbeam rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    voltorb: "toxic takedown rage thunderbolt thunder teleport mimic doubleteam reflect bide selfdestruct swift rest thunderwave explosion substitute flash",
    vulpix: "toxic bodyslam takedown doubleedge rage dig mimic doubleteam reflect bide fireblast swift skullbash rest substitute",
    wartortle: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard submission counter seismictoss rage dig mimic doubleteam reflect bide skullbash rest substitute surf strength",
    weedle: "",
    weepinbell: "swordsdance toxic takedown doubleedge rage megadrain solarbeam mimic doubleteam reflect bide rest substitute cut",
    weezing: "toxic hyperbeam rage thunderbolt thunder mimic doubleteam bide selfdestruct fireblast rest explosion substitute",
    wigglytuff: "megapunch megakick toxic bodyslam takedown doubleedge bubblebeam watergun icebeam blizzard hyperbeam submission counter seismictoss rage solarbeam thunderbolt thunder psychicm teleport mimic doubleteam reflect bide fireblast skullbash rest thunderwave psywave triattack substitute strength flash",
    zapdos: "razorwind whirlwind toxic takedown doubleedge hyperbeam rage thunderbolt thunder mimic doubleteam reflect bide swift skyattack rest thunderwave substitute fly flash",
    zubat: "razorwind whirlwind toxic takedown doubleedge rage megadrain mimic doubleteam bide swift rest substitute",
  };

  function canLearnTMHM(speciesId, moveId) {
    const list = TMHM_COMPAT[speciesId];
    return !!list && list.split(" ").includes(moveId);
  }

  return {
    TMHM_COMPAT, canLearnTMHM,
    TYPE_COLORS, TYPE_CHART, SPECIAL_TYPES, MOVES, SPECIES, ITEMS, ENCOUNTERS,
    getEffectiveness, createPokemon, recalcStats, expForLevel, getMoveDescription
  };
})();
