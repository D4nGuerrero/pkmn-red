// Which drawings the game can use instead of its own.
//
// Each pack is a folder in here. To put a drawing in the game for everyone, add the PNG to
// the pack's folder and its name to "files". Anything not listed keeps the original art.
// For another style, copy the block in { }, and give it its own folder and name.
// Keep the part between [ and ] plain JSON ("double quotes", no comma after the last one):
// sw.js reads it too, to save the drawings for offline play.
window.ART_PACKS = [
  {
    "folder": "mine",
    "name": "MINE",
    "files": []
  }
];
