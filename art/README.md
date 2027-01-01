`game/` holds finished drawings that every player sees. `mine/` and any other folder are packs for
trying things out, and only show in dev mode (open the game with `?dev`).

Use the exact file names that the sprite browser gives, such as `character_red.png`, and list each
new file in `packs.js`. Replacing a PNG that is already listed needs no other change.

`drawn/` holds hand-drawn Pokémon, shown smooth at full detail. Draw at 640x640 on white with a closed
dark outline (the white around it is cut out), and name the file by Pokédex number: `004.png` for the
front, `004_back.png` for the back. List it in `packs.js` too. Any that are missing keep their pixel art.
