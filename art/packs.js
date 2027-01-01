// The drawings that replace the art the game draws in code.
//
// "game" is finished art, and every player sees it. To change a piece for good, put its PNG in
// art/game/ and its name in "files" below. To change it again, just replace the PNG.
// "drawn" is hand-drawn Pokémon, 640x640 on white paper, named by Pokédex number: 004.png, and
// 004_back.png from behind. Players can switch back to the pixel ones on the OPTION screen.
// The other folders are packs to try things out: they only show in dev mode (see js/art.js).
// For another one, copy a block in { } and give it its own folder and name.
// Anything not listed keeps the original art. The sprite browser gives every piece its file name.
// Keep the part between [ and ] plain JSON ("double quotes", no comma after the last one):
// sw.js reads it too, to save the drawings for offline play.
window.ART_PACKS = [
  {
    "folder": "game",
    "name": "GAME",
    "files": ["character_red.png"]
  },
  {
    "folder": "drawn",
    "name": "DRAWN",
    "files": ["004.png", "004_back.png"]
  },
  {
    "folder": "mine",
    "name": "MINE",
    "files": []
  }
];
