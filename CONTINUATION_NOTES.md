# Pokémon Red Pixel Remake — Complete Edition (Chapters 1–8 + Post-Game)

## Status: COMPLETE (Through Elite Four, Champion, Hall of Fame, Credits & Post-Game)
- **Delivered to:** `D:\Games\Pokemon Red Remake\` on Danny's PC (SHA256 verified, never auto-launched).
- **Save compatibility:** Preserved (`localStorage` key `pokemon_red_pixel_remake_v1`).
- **Totals:** **169 connected maps**, **all 150 obtainable Gen 1 Pokémon species** with dedicated hand-crafted pixel-art sprites & Pokédex entries, **137 moves**, **68 items**, **52 wild encounter tables**.
- **Rules upheld:** Local-only (never published or pushed), 100% raw pixel art in code, original WebAudio chiptune/SFX, headless Playwright with full cleanup, no AI commit trailers.

## What Was Completed in This Run
### Quality Pass (Step 1)
1. **Distinct Gen 1 City Landmarks:** Red-roofed Poké Centers with Poké Ball emblem signs, blue-roofed Poké Marts with MART signs, distinct Gyms with golden GYM crests, Celadon Department Store (red-and-white awnings & warm display windows), Celadon Mansion, Neon Purple/Gold Rocket Game Corner, Saffron's 11-story steel-and-glass Silph Co. skyscraper, traditional dark-jade/timber Fighting Dojo, and Fuchsia's thatched-roof Safari Zone lodge & Warden's House.
2. **32×32 Sleeping Snorlax Overworld Sprite** covering 2×2 tiles on Routes 12 & 16 with animated sleep `Z`s + **80×80 Snorlax** (and upgraded Ch5–6 species) battle sprites.
3. **Exact `pret/pokered` Dialogue** restored for Chapters 5–6 NPCs, signs, and trainers (including Fuchsia City signs & town NPCs).
4. **Authentic Gen 1 Safari Zone Mechanics:** Looping `BALL / BAIT / ROCK / RUN` encounter where BAIT halves catch & escape rates (1–5 turns), ROCK doubles catch & escape rates (1–5 turns), and wild Pokémon roll Gen 1 flee checks each turn.
5. **All 8 Distinct Kanto Badge Icons:** Boulder, Cascade, Thunder, Rainbow, Soul (magenta heart), Marsh (golden psychic rings), Volcano (crimson flame), and Earth (emerald feathered leaf) rendered in the HUD, Start Menu (`BADGES: X/8`), and Victory screen.

### Chapter 7
- **Routes 19–21** playable with **HM03 Surf** (press Z facing water `~`, automatic dismount on land, sea wild encounters).
- **Seafoam Islands 1F & B4F** with pushable **HM04 Strength** boulders to calm the raging water current + **Articuno (Lv. 50)** with animated legendary overworld sprite.
- **Cinnabar Island**: **Pokémon Mansion 1F & B1F** (Mew/Mewtwo diary journals, statue switches, **Secret Key**), **Cinnabar Lab** (Helix Fossil → Omanyte, Dome Fossil → Kabuto, Old Amber → Aerodactyl), and **Blaine's Cinnabar Gym** (Gen 1 Pokémon Trivia quiz machines → **Volcano Badge** + **TM38 Fire Blast**).
- **Viridian Gym** (unlocks at 7 badges): spinner tiles, gym trainers, and **Gym Leader Giovanni** → **Earth Badge** + **TM27 Fissure**.

### Chapter 8 (Pokémon League)
- **Route 22** Final Rival battle (counter-starter team) & 8-badge gate to **Route 23** (badge checkpoints).
- **Victory Road 1F & 2F** with pushable Strength boulders, Ace Trainers, and **Moltres (Lv. 50)**.
- **Indigo Plateau Lobby** (Nurse Joy, Full Mart, PC) → **Elite Four**: **Lorelei**, **Bruno**, **Agatha**, **Lance** → **Champion Rival** (authentic Gen 1 counter-starter team) → **Prof. Oak's Hall of Fame Ceremony** → **Hall of Fame Showcase** → **Scrolling Credits Roll** → Post-game return to Pallet Town.

### Post-Game & Full 150 Pokédex
- **Power Plant** (accessible from Route 10) with **Zapdos (Lv. 50)**.
- **Cerulean Cave 1F & B1F** (unlocks after becoming Champion) with high-level wild Pokémon and **Mewtwo (Lv. 70)**.
- **All 150 obtainable Gen 1 Pokémon** in `GameData.SPECIES` with dedicated pixel-art sprites in `PokemonArt` (including 80×80 high-resolution sprites for all Legendaries, late-game evolutions, and upgraded species), plus level-up solo evolution paths (Lv. 38) for trade evolutions (Alakazam, Machamp, Golem, Gengar).

## Sprite Update: Charizard and Alakazam
- Charizard and Alakazam have new 80x80 front and back pixel-art sprites in js/pokemon_art.js.
- Charizard now uses the 80x80 set; its tail flame flickers and Alakazam's psychic glints animate in both front and back battle views.
- Charmeleon, Abra and Kadabra retain their simpler, color-consistent pre-evolution sprites.
- Save format and localStorage key are unchanged. Local-only project.

## Polish Log (Full Visual Polish, Subtle Animations & Easter Eggs)
### What Was Upgraded
1. **19 Distinct Pixel-Art Battle Backgrounds (`js/battle.js`)**:
   - Auto-detected by map/trainer: Kanto Meadow (`grass` with dithered sky, drifting clouds, mountains, tree line & wildflowers), Viridian Forest (`forest` with layered canopy, tree trunks & swaying sunbeams), Caves (`cave` with ceiling stalactites, crags, glowing mineral crystals & water drips), Ocean/Surf (`water` with horizon islands & animated waves), Pokémon Tower (`tower` with eerie drifting mist & wisps), Interiors/Labs (`building`/`lab` with windows & tiled floors), all 8 themed Kanto Gyms (`gym_rock`, `gym_water`, `gym_electric`, `gym_grass`, `gym_poison`, `gym_psychic`, `gym_fire`, `gym_ground`), all 4 Elite Four chambers (`e4_ice`, `e4_fight`, `e4_ghost`, `e4_dragon`), and the Indigo Plateau Champion Chamber (`champion`).
2. **21+ Expressive Multi-Tone Shaded Trainer & Gym Leader Portraits (`js/sprites.js`, `js/battle.js`)**:
   - Redrawn at 48×56 with distinct hair, faces, outfits, and shading for Oak, Blue, Red, all 8 Gym Leaders (Brock, Misty, Lt. Surge, Erika, Koga, Sabrina, Blaine, Giovanni), all 4 Elite Four (Lorelei, Bruno, Agatha, Lance), Team Rocket, Bug Catcher, Scientist, Lass/Beauty, Youngster, and Channeler.
   - Added smooth battle-intro portrait slide-in on the enemy platform before trainers send out their first Pokémon, plus a spotlight studio backdrop for Oak's intro.
3. **Menus, Badges, Type/Status Pills & Full Item Icon Set (`js/pixel.js`, `js/pokemon_art.js`, `js/engine.js`, `js/battle.js`)**:
   - Added 16×16 crisp pixel Item Icons (`PokemonArt.getItemIcon`) for every item category across Bag, Mart, and Battle Bag.
   - Added bordered Type Badges (`Pixel.drawTypeBadge`), Status Pills (`Pixel.drawStatusPill`), mini Poké Ball party/caught indicators (`Pixel.drawMiniPokeball`), and beveled EXP bars (`Pixel.drawExpBar`).
   - Upgraded Start Menu (displays all 8 Kanto Badge icons in the Trainer Card), Pokédex (caught Poké Balls, Type Badges, base-stat bars), Party (Type Badges, Status Pills, EXP bars, highlighted lead), and Hall of Fame (fixed 8-char name truncation).
4. **Animated Evolution Sequence (`js/battle.js`)**:
   - Full starry-sky evolution overlay with rising light motes, accelerating white-flash crossfade between pre-evolution and evolved sprites, climax starburst flash, and celebration sparkles.
5. **20 Redrawn 80×80 Pokémon Sprites, Front & Back (`js/pokemon_art.js`)**:
   - All 3 Kanto starter lines: Bulbasaur, Ivysaur, Venusaur, Charmander, Charmeleon, Squirtle, Wartortle, Blastoise (alongside existing 80×80 Charizard).
   - Fan favorites & Legendaries: Pikachu, Gengar, Mewtwo, Dragonite, Gyarados, Lapras, Onix, Articuno, Zapdos, Moltres, Pidgeot, and Persian.
6. **Subtle Overworld & Battle Animations (`js/engine.js`, `js/battle.js`)**:
   - Idle breathing bob on battle sprites, smoother HP bar drain, animated bouncing menu cursors, blinking NPCs, item-ball sparkles, rippling water highlights, walking/biking dust puffs, drifting outdoor cloud shadows & butterflies, Pokémon Tower drifting fog, cave water drips, and warm indoor lamp flicker.
7. **Classic Gen 1 & Custom Easter Eggs (`js/engine.js`)**:
   - S.S. Anne mysterious white Mew Truck on Vermilion Dock (pushable with HM04 Strength for a hidden Rare Candy), harmless Cinnabar East Coast MissingNo. glitch shimmer nod, Mt. Moon Clefairy dance at night (19:00–05:59), Pewter PokéCenter Jigglypuff lullaby (heals party), Prof. Oak's rotating hidden lab field notes, Celadon Mansion Secret Developer Room (with 150-Dex Pixel Master Diploma), and a Texas Rangers 2023 pennant in Red's bedroom.

### Polish Pass 2 (All 150 Sprites 80×80, Themed Interiors, Full Summary Screen & Pokédex Entries)
1. **All 150 Gen 1 Pokémon Upgraded to 80×80 Front & Back (`js/pokemon_art.js`, `js/pokemon_art_hd2.js`, `index.html`)**:
   - Redrew all 125 remaining non-Pass-1 species (front and back) at 80×80 with 5-tone directional shading, distinct Gen 1 anatomy, and crisp 1px dark outlines, bringing the full 150-species roster (150/150) to the 80×80 quality bar.
   - Verified on full 150 before/after contact sheets (`screenshots/polish_p2/before_all150_sheet.png` and `after_all150_sheet.png`).
2. **Distinct Themed Indoor Tilesets & Shaded Furniture (`js/tiles.js`, `js/engine.js`)**:
   - Added map-theme detection (`house`, `center`, `mart`, `lab`, `gym_rock`, `gym_water`, `gym_electric`, `gym_grass`, `gym_poison`, `gym_psychic`, `gym_fire`, `gym_ground`, `dojo`, `mansion`).
   - Houses feature warm wallpaper, oak baseboards, hardwood planks cleanly under all furniture, rabbit-ear TVs, glowing retro PCs, quilted beds, tasseled rugs, and shaded tables with props; Poké Centers have rose-white walls with crimson stripe and blush-ivory tiles; Poké Marts have blue-trimmed walls, terrazzo floors, and stocked Poké Ball/Potion shelves; Labs have slate-blue wainscoting and scientific tiles; every Gym has element-themed floors, walls, and gilded statues.
3. **Full-Screen Pokémon Summary Screen (`js/engine.js`, `js/data.js`)**:
   - Pressing **Z** in the Party menu opens a dedicated full-screen Summary screen (with **Shift** to quick-set Lead) displaying the 80×80 animated sprite, Dex #, dual Type badges, Status pill, HP & EXP-to-next-level bars, exact Attack/Defense/Speed/Special numbers with colored stat bars, and all 4 moves with Type badges, PP, Power, Accuracy, and full move descriptions (`U/D` to inspect moves, `L/R` to cycle party Pokémon, `Z` to set Lead, `X` to return).
4. **Authentic Gen 1 Pokédex Entries (`js/data.js`)**:
   - Replaced all 29 remaining placeholder Pokédex entries (Charizard, Blastoise, Venusaur, Alakazam, Snorlax, Lapras, Pidgeot, Ninetales, Scyther, Porygon, etc.) with authentic Gen 1 descriptions.

### Polish Pass 3 (Gyarados Redraw, 32 Sharpened Sprites, Overworld NPCs, Regional Routes, Cycling Title Screen & Bill's PC)
1. **Gyarados (#130) Full 80×80 Redraw (`js/pokemon_art_hd2.js`)**:
   - Redrawn front and back at 80×80 with an imposing S-curve sea-dragon pose, segmented cream belly scales, wide-open fanged crimson mouth, flowing whiskers, 3-pronged crown, flaring cheek fins, dorsal spines, golden flank ridges, menacing eyes, and fanned caudal tail fin.
2. **32 Sharpened 80×80 Sprites (`js/pokemon_art_hd2.js`)**:
   - Upgraded silhouettes, anatomy, and poses (front & back) for Nidoking, Nidoqueen, Golem, Graveler, Geodude, Machop, Machoke, Machamp, Rhyhorn, Rhydon, Kangaskhan, Tauros, Primeape, Mankey, Hitmonlee, Hitmonchan, Poliwrath, Golduck, Slowbro, Kingler, Krabby, Tentacruel, Dodrio, Doduo, Cubone, Marowak, Electabuzz, Magmar, Jynx, Muk, Rattata, and Raticate.
3. **Distinct 4-Direction Animated Overworld Sprites (`js/sprites.js`)**:
   - Gave all 8 Gym Leaders, Rival Blue, Prof. Oak, Team Rocket grunts (with chest 'R'), Nurse Joy (nurse cap + hair loops), Mart Clerks, Elite Four (Lance's cape, Bruno, Agatha, Lorelei), and major trainer classes distinct hairstyles, hats, outfits, accessories, and 4-direction walk cycles.
4. **Regional Route Accents (`js/tiles.js`, `js/engine.js`)**:
   - Added distinct regional route themes: Routes 12–13 wooden fishing piers & dock railings, Routes 14–15 coastal cliffs & wildflowers, Routes 16–18 Cycling Road asphalt, lane stripes, red/white safety guardrails & glowing streetlamps, Routes 19–21 sandy shoals & seaside rocks, plus mid-route meadow variety.
5. **Cycling 80×80 Title Screen Showcase (`js/engine.js`)**:
   - Cycles through 12 iconic 80×80 Kanto Pokémon (Charizard, Gyarados, Blastoise, Venusaur, Pikachu, Gengar, Alakazam, Dragonite, Nidoking, Arcanine, Lapras, Mewtwo) with smooth slide-in transitions and spotlight framing.
6. **Bill's PC Storage UI (`js/engine.js`)**:
   - Interacting with any Poké Center PC opens a full-screen two-column **BILL's PC STORAGE** view to deposit from Party and withdraw from `game.pcBox` with 64×64 sprite preview, Type badges, and HP bar (fully save-compatible).

7. **Atomic Purple Mobile Frame (`index.html`, `js/mobile_frame.js`)**:
   - Translucent GBC Atomic Purple device shell with faint internal PCB/circuit traces, dark screen bezel with glowing red POWER LED, big multi-touch D-pad (supports finger-drag across directions), angled purple-tinted A/B buttons, angled SELECT/START pills, diagonal bottom-right speaker grille, `navigator.vibrate` haptics, portrait + landscape layouts, mobile viewport/no-zoom/no-scroll lock, and optional desktop toggle (`Frame: AUTO/ON/OFF`). No hits counter.
8. **Faithful Intro Sequence & Original Chiptune (`js/audio.js`, `js/engine.js`)**:
   - Two-part original pixel-art intro: Game Freak–style Shooting Star & Pixel Studio crest followed by a widescreen animated **Gengar vs Nidorino** battle clash, scored with original synthesized WebAudio chiptune music (`intro` & `title` tracks) and skippable anytime with A or START.
9. **Framed Main Menu & OPTION Screen (`js/engine.js`, `js/battle.js`)**:
   - Title screen now features Red alongside the 12-Pokémon cycling 80×80 showcase and `PRESS START`, opening a framed Main Menu (`CONTINUE` with Trainer Card preview when a save exists, `NEW GAME`, `OPTION`).
   - `OPTION` screen controls **TEXT SPEED** (`SLOW`/`NORMAL`/`FAST`), **BATTLE SCENE** (`ON`/`OFF`), **SOUND** (`ON`/`MUTE`), and **GB FRAME** (`AUTO`/`ON`/`OFF`), persisted in `localStorage`.
### Polish Pass 4 (Signature Move Multi-Stage VFX, Interactive Kanto Town Map + Fly Picker, Distinct Chiptune Themes & Mobile Frame Polish)
1. **Bespoke Multi-Stage Pixel VFX for 12 Signature Moves & Per-Type Upgrades (`js/vfx.js`, `js/data.js`, `js/battle.js`)**:
   - Added dedicated multi-stage pixel VFX for **Hyper Beam** (charge orb -> pulsing cyan-gold beam), **Hydro Pump** (spiraling twin water jets + foam burst), **Solar Beam** (sun halo charge -> emerald-gold beam), **Psychic** (concentric magenta psycho-rings + tint), **Blizzard** (frost squall + spinning ice crystals), **Fire Blast** (fireball -> 5-pointed '大' flame sigil), **Thunder** (storm flash + jagged sky lightning bolt), **Earthquake** (tectonic rock fissures + heavy shake), **Surf** (sweeping turquoise tidal wave with curling foam), **Fly** (sky dive streaks + impact ring), **Dig** (subterranean rumble -> earth eruption), and **Explosion** (core flash + shockwave ring).
   - Upgraded 41 moves in `js/data.js` to type-matched VFX (`ice`, `psychic`, `fighting`, `ghost`, `dragon`, `flying`, `poison`, `bug`, `rock`, `fire`, `water`, `electric`, `grass`).
2. **Interactive Kanto Town Map & HM02 Fly Destination Picker (`js/engine.js`)**:
   - Added full-screen pixel-art **KANTO TOWN MAP** with accurate Kanto coastline, islands, mountains, route lines, all 11 Kanto city nodes, visited tracking, pulsing player marker, and landmark info.
   - Accessible from the Pause Menu (`TOWN MAP`) and Mobile Quick Menu; when HM02 Fly is unlocked (or a party Pokémon knows Fly), selecting any visited city triggers an animated swooping-bird Fly warp.
3. **Distinct Original Chiptune Themes (`js/audio.js`, `js/engine.js`, `js/battle.js`)**:
   - Composed original WebAudio chiptune tracks for `city`, `cave`, `lavender` (eerie music-box triangle), `surf` (ocean waltz), `bike` (fast energetic groove), `e4_battle`, and `champion_battle` alongside `intro`, `title`, `town`, `route`, `forest`, `gym`, and `battle`, plus 7 bespoke signature-move SFX.
   - Dynamic overworld music router switches tracks seamlessly when changing regions, surfing, or toggling the Bicycle.
4. **Mobile Frame Polish (`index.html`, `js/mobile_frame.js`)**:
   - Sharpened button press glow states on D-pad/A/B/SELECT/START, audited safe-area insets for portrait and landscape notches/home bars, and added **Long-Press on START (~540ms)** to open a frosted **Atomic Purple Quick Menu** (`QUICK SAVE`, `KANTO TOWN MAP`, `AUDIO`, `TEXT SPEED`, `FRAME`, `CLOSE`).
5. **Ambient Overworld Polish (`js/vfx.js`)**:
   - Added theme-specific ambient particles: drifting cave dust motes and eerie Lavender Town wisps.

### Polish Pass 5 (Faithful Pixel-Art Kanto Town Map, Battle VFX Target/Fire-Blast Polish, Trainer Card & Badge Case, Pokédex Detail View & Battle Status Particles)
1. **Faithful Pixel-Art Kanto Town Map (`js/engine.js`)**:
   - Rebuilt the Kanto Town Map modeled on the authentic Gen 1 / FRLG Kanto geography: irregular organic peninsula coastline with deep-to-shallow ocean shading and coastal surf foam, Vermilion Bay indentation, western Indigo Plateau highlands, textured grassy plains, volcanic Cinnabar Island, icy Seafoam Islands, all 11 Kanto cities in authentic relative positions, land routes + dotted sea routes, and crisp pixel landmark icons (Mt. Moon, Rock Tunnel, Power Plant, Pokémon Tower, Viridian Forest, Cycling Road, Safari Zone, Seafoam Islands).
2. **Battle VFX Target Alignment, Trainer-Intro HUD Fix & Crisp Fire Blast (`js/vfx.js`, `js/battle.js`)**:
   - Aligned move VFX origins/targets to exact 80×80 back-sprite `(84, 122)` and enemy front-sprite `(230, 56)` centers.
   - Upgraded **Fire Blast** so the iconic 5-pointed `大` kanji flame sigil reads crisply with top spire, wide horizontal crossbar, and two sweeping diagonal legs.
   - Fixed trainer battle intros so the enemy Pokémon's HP HUD box stays hidden until the opposing trainer portrait slides off-screen and sends out their Pokémon.
3. **Trainer Card & 8-Badge Case (`js/engine.js`)**:
   - Added `CARD` to the Pause Menu opening a full **KANTO TRAINER CARD** with Trainer Name, ID `#00151`, Money, live-tracked & save-persisted Play Time (`HH:MM`), Pokédex `OWN / SEEN`, Hall of Fame clears, Red portrait, and an 8-slot **Kanto Gym Badge Case** with custom pixel badge icons and animated metallic shine sweeps.
4. **Pokédex Detail View (`js/engine.js`, `js/data.js`)**:
   - Pressing `A` on any seen Pokédex entry opens a rich **POKéDEX DETAIL** page showing the 80×80 sprite, Type badges, all 5 true Gen 1 **Base-Stat Bars** (`HP`, `ATK`, `DEF`, `SPD`, `SPC`), wild **Habitat Areas** scanned from `GameData.ENCOUNTERS`, and the full **Evolution Chain** with mini sprites and evolution levels.
5. **Battle Status Particles (`js/vfx.js`, `js/battle.js`)**:
   - Added ongoing animated battle status particles: rising orange **Burn** embers, rising purple **Poison** toxic bubbles, crackling yellow **Paralysis** sparks, and drifting emerald **Leech Seed** drain orbs.

### Polish Pass 6 (Thunder / Surf / Hyper Beam fixes, tighter Kanto Town Map, Jukebox, TM/HM compatibility view, Day Tint)
1. **Thunder**: jagged bolt now drops from the top of the screen into the center of the target Pokémon, with side forks, an impact burst, and full-screen strobe flashes.
2. **Surf**: replaced the flat cyan block with a curling pixel wave (shaded water bands, foam crest, curling lip, spray, foam wash) that rises on the user's side and sweeps across to the target, drawn behind the HP boxes.
3. **Hyper Beam**: replaced the outlined squares with a solid tapered beam (narrow at the user, wide at the target) with a white core, traveling energy bands, and a hit flash on the target.
4. **Kanto Town Map**: retightened geography against the Gen 1 Town Map reference: Pallet peninsula, southern bay, Fuchsia peninsula, Route 1 straight north, Viridian Forest between Viridian and Pewter, Pewter-Mt. Moon-Cerulean along the top, Route 24/25 north of Cerulean, Rock Tunnel north of Lavender, Routes 12-15 down the east coast to Fuchsia, Cycling Road west of Celadon and south to Fuchsia, Route 22/23 west then north to Indigo, dotted Sea Routes 19-21. Added small city labels.
5. **Jukebox**: OPTION now has a JUKEBOX sound test that plays any of the 14 original synthesized tracks.
6. **TM/HM bag UX**: selecting a TM/HM shows its move type and power, then opens a party view marking each Pokémon ABLE, NOT ABLE, or KNOWS IT before teaching.
7. **Day Tint**: OPTION toggle OFF / SUBTLE (default) / FULL applies a dawn, dusk, or night tint outdoors based on the local clock.

### Polish Pass 7 (Town Map label plates, Fire Blast sigil, Surf direction check, move-forget picker, real TM/HM tables, secret key fix, grid guard)
1. **Town Map labels**: every city label and SEAFOAM now sits on a small dark backing plate, offset clear of markers and other labels. CINNABAR is below its island, VERMILION is below-left of its marker, and SAFFRON is below its marker.
2. **Fire Blast**: the '大' sigil is drawn as thin flame strokes (orange edge, yellow body, white-hot core) with open gaps so the target stays visible, plus licking flame tips and rising embers.
3. **Surf direction**: checked with early and late frames. Player Surf travels left to right toward the enemy; enemy Surf starts on the right and travels left toward the player. No direction bug remained.
4. **Move-forget picker**: TMs, HMs, battle level-up moves, and Rare Candy level-up moves now use the classic flow when 4 moves are known: trying to learn, delete an older move (YES/NO), pick a move or cancel, Abandon learning?, then "1, 2 and... Poof!". Cancelling a TM does not consume it. HM moves cannot be deleted.
5. **TM/HM compatibility**: ABLE / NOT ABLE now uses the real Gen 1 lists from pret/pokered data/pokemon/base_stats.
6. **Invalid map guard**: an unknown map id no longer crashes drawing or ambient particles; the game falls back to Pallet Town.

### Remaining Weak Spots (Ranked)
1. **Forget picker side panel**: POW/PP describe the highlighted old move, while the header says NEW, which can be misread.
2. **Battle YES/NO box** overlaps the right edge of the player HP box slightly.
3. **A few TM moves** (for example SWORDS DANCE, PSYWAVE, SUBSTITUTE) are listed in compatibility data but are not defined as usable moves/items in this remake.
