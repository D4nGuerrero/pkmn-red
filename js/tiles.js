// Raw Pixel Art Tileset (16x16 tiles, HD-2D / GBA-inspired rich palette)
window.Tiles = (function() {
  const cache = new Map();

  function make(key, drawFn) {
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(16, 16);
    drawFn(b);
    b.canvas.artKey = key; // art.js names the tile's PNG after this
    cache.set(key, b.canvas);
    return b.canvas;
  }

  // Deterministic pseudo-random helper for crisp organic pixel texture
  function hash(x, y, seed = 0) {
    let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967296;
  }

  // ---- GRASS & TERRAIN ----
  function drawGrassBase(b, variant = 0) {
    b.rect(0, 0, 16, 16, "#6ec256");
    // Subtle sunlit blades & depth
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const r = hash(x, y, 10 + variant * 31);
        if (r < 0.08) b.px(x, y, "#82d466");
        else if (r > 0.91) b.px(x, y, "#58ab44");
      }
    }
    // Small grass tufts
    if (variant === 0) {
      b.px(3, 5, "#52a13e"); b.px(4, 4, "#8ee070"); b.px(5, 5, "#52a13e");
      b.px(11, 11, "#52a13e"); b.px(12, 10, "#8ee070");
    } else if (variant === 1) {
      b.px(7, 3, "#8ee070"); b.px(8, 4, "#52a13e");
      b.px(2, 12, "#8ee070"); b.px(3, 13, "#52a13e"); b.px(4, 12, "#8ee070");
    } else {
      // Tiny white/yellow clover speck
      b.px(10, 6, "#fff7b2"); b.px(10, 7, "#4b943a");
      b.px(4, 11, "#8ee070");
    }
  }

  function drawForestFloor(b, variant = 0) {
    b.rect(0, 0, 16, 16, "#3c7a44");
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const r = hash(x, y, 99 + variant * 17);
        if (r < 0.12) b.px(x, y, "#4c9152");
        else if (r > 0.88) b.px(x, y, "#2d6135");
      }
    }
    if (variant === 1) {
      b.px(5, 6, "#66ab5e"); b.px(6, 7, "#2d6135");
      b.px(11, 12, "#a67c52"); // fallen leaf
    }
  }

  function drawTallGrass(b, frame = 0, dark = false) {
    const bg = dark ? "#2f6638" : "#5bb047";
    const c1 = dark ? "#1f4d28" : "#2f7a32"; // deep shadow
    const c2 = dark ? "#31733b" : "#3f963d"; // mid blade
    const c3 = dark ? "#4fa34f" : "#64c454"; // bright blade
    const c4 = dark ? "#7acc68" : "#9ae878"; // sunlit tip
    b.rect(0, 0, 16, 16, bg);
    const sway = frame === 1 ? 1 : 0;
    // Layered rows of tall swaying grass blades
    const rows = [
      [1, 3], [5, 2], [9, 3], [13, 2],
      [0, 8], [4, 7], [8, 8], [12, 7],
      [2, 13], [6, 12], [10, 13], [14, 12]
    ];
    for (const [bx, by] of rows) {
      // Base shadow
      b.rect(bx, by, 3, 3, c1);
      // Mid blades
      b.px(bx, by - 1, c2); b.px(bx + 1, by - 1, c3); b.px(bx + 2, by - 1, c2);
      b.px(bx + sway, by - 2, c3); b.px(bx + 1 + sway, by - 2, c4);
      b.px(bx + 1 + sway, by - 3, c4);
    }
  }

  function drawPath(b, variant = 0) {
    b.rect(0, 0, 16, 16, "#e3cca1");
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const r = hash(x, y, 200 + variant * 13);
        if (r < 0.09) b.px(x, y, "#f0dfb9");
        else if (r > 0.90) b.px(x, y, "#cfa978");
      }
    }
    // Warm pebbles
    if (variant === 0) {
      b.rect(3, 4, 2, 1, "#bfa071"); b.px(3, 3, "#f5e8c8");
      b.rect(11, 11, 2, 1, "#bfa071");
    } else {
      b.rect(9, 5, 2, 1, "#bfa071"); b.px(9, 4, "#f5e8c8");
      b.px(4, 12, "#b59160");
    }
  }

  function drawStonePlaza(b) {
    b.rect(0, 0, 16, 16, "#e3e1ea");
    // small offset brick courses
    for (let y = 0; y < 16; y += 4) {
      b.rect(0, y + 3, 16, 1, "#b9b7c6");
      const off = ((y / 4) & 1) ? 0 : 4;
      for (let x = off; x < 16; x += 8) b.rect(x, y, 1, 3, "#c6c4d2");
      for (let x = off + 2; x < 16; x += 8) b.px(x, y + 1, "#f4f3f8");
    }
  }

  // City buildings (Celadon, centers, marts, dept. store): diamond-lattice roof
  function drawCityRoof(b) {
    b.rect(0, 0, 16, 16, "#d5d9e2");
    for (let y = 0; y < 14; y++) {
      for (let x = 0; x < 16; x++) {
        if ((x + y) % 4 === 0) b.px(x, y, "#7c869c");
        if ((x - y + 64) % 4 === 0) b.px(x, y, "#9aa3b6");
        if ((x + y) % 4 === 1 && (x - y + 64) % 4 === 1) b.px(x, y, "#eef0f5");
      }
    }
    b.rect(0, 0, 16, 1, "#f6f7fa");
    b.rect(0, 13, 16, 1, "#8a93a8");
    b.rect(0, 14, 16, 2, "#5d6678"); // eave shadow
  }

  // Pokemon Tower crown: stone parapet with round tower windows
  function drawTowerCrown(b) {
    b.rect(0, 0, 16, 16, "#c9c6d1");
    b.rect(0, 0, 16, 2, "#eceaf1");
    b.rect(0, 2, 16, 1, "#8f8b9c");
    for (let y = 4; y < 16; y += 4) b.rect(0, y, 16, 1, "#a9a5b5");
    for (let y = 4; y < 16; y += 4) for (let x = (y % 8 === 0 ? 0 : 4); x < 16; x += 8) b.rect(x, y, 1, 3, "#a9a5b5");
    // round window
    b.rect(5, 5, 6, 7, "#3b3a4a");
    b.rect(4, 6, 8, 5, "#3b3a4a");
    b.rect(6, 6, 4, 5, "#6d7a99");
    b.rect(5, 7, 6, 3, "#6d7a99");
    b.px(6, 7, "#c8d4ee");
    b.rect(4, 12, 8, 1, "#eceaf1");
  }

  // Trimmed hedge column (Route 7 / Celadon hedges)
  function drawHedge(b) {
    b.rect(0, 0, 16, 16, "#2f7d3a");
    b.rect(1, 0, 14, 16, "#3f9a48");
    b.rect(2, 0, 3, 16, "#62bd62");
    for (let y = 1; y < 16; y += 3) {
      b.px(7 + (y % 2) * 3, y, "#8ad98a");
      b.px(11, y + 1, "#256a30");
      b.px(5, y + 2, "#2a7434");
    }
    b.rect(14, 0, 2, 16, "#1f5a2a");
    b.rect(0, 0, 1, 16, "#256a30");
  }

  function drawWater(b, frame = 0) {
    b.rect(0, 0, 16, 16, "#2c7fd4");
    // Depth wave bands
    for (let y = 0; y < 16; y++) {
      const wave = ((y + frame * 2) % 8);
      if (wave === 0 || wave === 1) {
        b.rect(0, y, 16, 1, "#3891e8");
      } else if (wave === 4) {
        b.rect(0, y, 16, 1, "#246db8");
      }
    }
    // Animated shimmering crests
    const ox = (frame * 4) % 16;
    b.rect((2 + ox) % 14, 3, 4, 1, "#8cd5ff");
    b.px((3 + ox) % 14, 2, "#d4f2ff");
    b.rect((9 + ox) % 13, 10, 4, 1, "#8cd5ff");
    b.px((10 + ox) % 13, 9, "#d4f2ff");
  }

  function drawFlower(b, frame = 0, color = "red") {
    drawGrassBase(b, 0);
    const petal = color === "red" ? "#f24957" : "#ffd644";
    const hi = color === "red" ? "#ff8c96" : "#fff4a8";
    const center = color === "red" ? "#ffe45e" : "#ff8a33";
    const sx = frame === 1 ? 1 : 0;
    const spots = [[4, 5], [11, 4], [7, 11]];
    for (const [fx, fy] of spots) {
      b.px(fx, fy + 2, "#397a33");
      b.px(fx + sx, fy - 1, hi);
      b.px(fx + sx, fy + 1, petal);
      b.px(fx - 1 + sx, fy, petal);
      b.px(fx + 1 + sx, fy, petal);
      b.px(fx + sx, fy, center);
    }
  }

  function drawTree(b, dark = false) {
    // Rich layered single-tile lush tree with ground cast shadow
    if (dark) drawForestFloor(b, 0);
    else drawGrassBase(b, 0);
    // Ground shadow
    b.ellipse(8, 14, 6, 2, "rgba(15,28,20,0.45)");
    // Trunk
    b.rect(6, 10, 4, 5, "#6b442a");
    b.rect(7, 10, 1, 5, "#875938");
    b.rect(9, 10, 1, 5, "#4a2d1b");
    // Deep canopy base
    b.ellipse(8, 8, 7, 6, dark ? "#184228" : "#225c2f");
    // Mid canopy
    b.ellipse(8, 6, 6, 5, dark ? "#246338" : "#348a3f");
    // Sunlit upper-left foliage clusters
    b.ellipse(6, 4, 4, 3, dark ? "#38874b" : "#52b84d");
    b.ellipse(10, 5, 3, 2, dark ? "#307842" : "#46a345");
    // Bright pixel highlights
    b.px(4, 2, dark ? "#5eb368" : "#8ee371");
    b.px(5, 2, dark ? "#5eb368" : "#8ee371");
    b.px(6, 3, dark ? "#5eb368" : "#8ee371");
    b.px(9, 3, dark ? "#4ea15a" : "#7ad461");
    // Subtle dark leaf stipple
    b.px(11, 8, "#163b21"); b.px(5, 9, "#163b21"); b.px(8, 10, "#163b21");
  }

  function drawLedge(b) {
    drawGrassBase(b, 0);
    // Raised dirt cliff edge (jumpable downward)
    b.rect(0, 7, 16, 2, "#8fd669"); // top lip grass
    b.rect(0, 9, 16, 5, "#9c6d41"); // brown rock face
    b.rect(0, 9, 16, 1, "#b88756"); // top bevel
    b.rect(0, 13, 16, 2, "#593b21"); // deep bottom shadow
    b.rect(0, 15, 16, 1, "rgba(15,24,18,0.45)");
    // Cracks
    b.px(4, 10, "#754f2d"); b.px(4, 11, "#754f2d");
    b.px(11, 10, "#754f2d"); b.px(12, 11, "#754f2d");
  }

  function drawFence(b) {
    drawGrassBase(b, 0);
    b.rect(0, 12, 16, 2, "rgba(15,28,20,0.35)");
    // White-painted wooden fence
    b.rect(1, 3, 3, 10, "#e8e3d5");
    b.rect(1, 3, 3, 1, "#ffffff");
    b.rect(3, 4, 1, 9, "#b8b09c");
    b.rect(12, 3, 3, 10, "#e8e3d5");
    b.rect(12, 3, 3, 1, "#ffffff");
    b.rect(14, 4, 1, 9, "#b8b09c");
    // Rails
    b.rect(0, 5, 16, 2, "#f0ece0");
    b.rect(0, 7, 16, 1, "#b8b09c");
    b.rect(0, 9, 16, 2, "#f0ece0");
    b.rect(0, 11, 16, 1, "#b8b09c");
  }

  function drawSign(b, dark = false) {
    if (dark) drawForestFloor(b, 0);
    else drawGrassBase(b, 0);
    b.ellipse(8, 14, 4, 1, "rgba(15,24,18,0.45)");
    b.rect(7, 9, 2, 5, "#6b442a");
    b.rect(2, 2, 12, 8, "#472c1b");
    b.rect(3, 3, 10, 6, "#c9965b");
    b.rect(3, 3, 10, 1, "#e3b57d");
    // Text lines
    b.rect(4, 5, 8, 1, "#5c3b22");
    b.rect(4, 7, 6, 1, "#5c3b22");
  }

  // ---- BUILDINGS ----
  function drawRoof(b, color = "red") {
    const pal = {
      red:   ["#8f242c", "#c93842", "#e8545e", "#ff8a92"],
      blue:  ["#1f427a", "#3064b0", "#4b86db", "#8bb8f5"],
      gray:  ["#454b5c", "#626a80", "#828ca6", "#a8b3cf"],
      green: ["#23593a", "#348254", "#4ea871", "#7fd49e"]
    }[color] || ["#8f242c", "#c93842", "#e8545e", "#ff8a92"];
    b.rect(0, 0, 16, 16, pal[1]);
    // Shingle rows
    for (let y = 0; y < 16; y += 4) {
      b.rect(0, y, 16, 1, pal[2]);
      b.rect(0, y + 3, 16, 1, pal[0]);
      for (let x = (y % 8 === 0 ? 0 : 4); x < 16; x += 8) {
        b.rect(x, y, 1, 4, pal[0]);
      }
    }
    b.rect(0, 0, 16, 1, pal[3]);
  }

  function drawWall(b, kind = "house") {
    const main = kind === "stone" ? "#b8bec9" : kind === "lab" ? "#dde3ed" : "#f2ead8";
    const shad = kind === "stone" ? "#8c93a3" : kind === "lab" ? "#b4bfd1" : "#cfc2a9";
    const hi   = kind === "stone" ? "#d9dfe8" : "#ffffff";
    b.rect(0, 0, 16, 16, main);
    b.rect(0, 0, 16, 2, shad); // roof overhang shadow
    b.rect(0, 14, 16, 2, shad); // foundation
    if (kind === "stone") {
      b.rect(0, 7, 16, 1, shad);
      b.rect(8, 2, 1, 5, shad);
      b.rect(4, 8, 1, 6, shad);
      b.rect(12, 8, 1, 6, shad);
    } else {
      b.rect(0, 6, 16, 1, hi);
      b.rect(0, 11, 16, 1, hi);
    }
  }

  function drawWindow(b, kind = "house") {
    drawWall(b, kind);
    b.rect(3, 3, 10, 9, "#364059");
    b.rect(4, 4, 8, 7, "#64b5f6");
    b.rect(4, 4, 3, 3, "#b3e5fc"); // glass reflection
    b.px(5, 5, "#ffffff");
    // Cross muntins
    b.rect(7, 4, 2, 7, "#f0ece0");
    b.rect(4, 7, 8, 1, "#f0ece0");
    // Sill
    b.rect(2, 12, 12, 2, "#8f6340");
  }

  function drawDoor(b, kind = "house") {
    drawWall(b, kind);
    b.rect(3, 2, 10, 14, "#3b2517");
    const fill = kind === "center" ? "#e05353" : kind === "mart" ? "#3b7dd8" : "#8c5734";
    const hi   = kind === "center" ? "#ff8a8a" : kind === "mart" ? "#7bb3ff" : "#ad7047";
    b.rect(4, 3, 8, 13, fill);
    b.rect(5, 4, 6, 5, kind === "center" || kind === "mart" ? "#9ee3ff" : hi);
    b.px(10, 10, "#ffd95c"); // brass doorknob
  }


  function drawPokeballSign(b) {
    drawWall(b, "lab");
    b.rect(1, 2, 14, 12, "#1c2233");
    b.rect(2, 3, 12, 10, "#d9323b");
    b.rect(2, 3, 12, 1, "#ff7880");
    // Crisp centered Poké Ball emblem
    b.circle(8, 8, 4, "#141622");
    b.rect(5, 5, 6, 3, "#ff4d57");
    b.px(6, 5, "#ffa6ac");
    b.rect(5, 9, 6, 3, "#f4f6fa");
    b.rect(4, 8, 8, 1, "#141622");
    b.rect(7, 7, 2, 2, "#ffffff");
  }

  function drawMartSign(b) {
    drawWall(b, "lab");
    b.rect(1, 2, 14, 12, "#1c2233");
    b.rect(2, 3, 12, 10, "#2b67c4");
    b.rect(2, 3, 12, 1, "#6ea8ff");
    b.rect(2, 11, 12, 2, "#1a4282");
    Pixel.drawText(b.ctx, "MT", 3, 5, "#ffffff", 1);
  }

  function drawGymSign(b) {
    drawWall(b, "stone");
    b.rect(1, 2, 14, 12, "#1c2233");
    b.rect(2, 3, 12, 10, "#464d63");
    b.rect(2, 3, 12, 1, "#ffd95c");
    b.rect(2, 12, 12, 1, "#b88a1e");
    Pixel.drawText(b.ctx, "GM", 3, 5, "#ffe46b", 1);
  }

  // Silph Co. Skyscraper: sleek corporate steel-blue roof, reflective glass curtain-wall, lobby facade
  function drawSilphRoof(b) {
    b.rect(0, 0, 16, 16, "#2c3c59");
    b.rect(0, 0, 16, 2, "#7c95bd");
    b.rect(0, 2, 16, 1, "#1c273d");
    for (let x = 2; x < 16; x += 6) {
      b.rect(x, 5, 4, 6, "#455c85");
      b.rect(x + 1, 6, 2, 3, "#89b2eb");
    }
    b.rect(0, 13, 16, 1, "#5c759e");
    b.rect(0, 14, 16, 2, "#192336");
  }

  function drawSilphGlass(b) {
    b.rect(0, 0, 16, 16, "#2a3b57");
    b.rect(1, 1, 14, 12, "#4676b8");
    b.rect(2, 2, 5, 10, "#6fa5e8");
    b.rect(9, 2, 5, 10, "#5c92db");
    // Diagonal sky sheen
    b.line(2, 4, 5, 1, "#bfe2ff");
    b.line(9, 6, 13, 2, "#a3d2ff");
    b.px(3, 3, "#ffffff");
    // Horizontal steel spandrel
    b.rect(0, 13, 16, 3, "#8a9bb5");
    b.rect(0, 13, 16, 1, "#c2d0e6");
  }

  function drawSilphWall(b) {
    b.rect(0, 0, 16, 16, "#c7d2e3");
    b.rect(0, 0, 16, 2, "#5b6d8a");
    b.rect(0, 14, 16, 2, "#6d7d96");
    // Sleek steel-blue corporate trim band
    b.rect(0, 5, 16, 4, "#2d5ca8");
    b.rect(0, 5, 16, 1, "#6ea8ff");
    b.rect(0, 9, 16, 1, "#1b396b");
    b.rect(7, 2, 2, 12, "#a6b5cc");
  }

  // Celadon Department Store: grand terracotta/crimson retail roof & warm display windows
  function drawDeptRoof(b) {
    b.rect(0, 0, 16, 16, "#a6323c");
    for (let y = 0; y < 14; y += 4) {
      b.rect(0, y, 16, 1, "#d95763");
      b.rect(0, y + 3, 16, 1, "#701d25");
      for (let x = (y % 8 === 0 ? 0 : 4); x < 16; x += 8) b.rect(x, y, 1, 4, "#701d25");
    }
    b.rect(0, 0, 16, 1, "#f7c85c"); // gold cornice
    b.rect(0, 14, 16, 2, "#4f151b");
  }

  function drawDeptWindow(b) {
    b.rect(0, 0, 16, 16, "#f5e9d3");
    b.rect(0, 0, 16, 3, "#c93842"); // red-and-white awning
    for (let x = 0; x < 16; x += 4) b.rect(x, 0, 2, 3, "#ffffff");
    b.rect(1, 4, 14, 9, "#333d54");
    b.rect(2, 5, 12, 7, "#ffe49e"); // warm lit retail display
    b.rect(2, 5, 4, 4, "#fff6d6");
    b.rect(7, 5, 2, 7, "#a6323c");
    b.rect(1, 13, 14, 2, "#a88f70");
  }

  // Rocket Game Corner: neon purple/gold arcade roof & glowing marquee windows
  function drawGameRoof(b) {
    b.rect(0, 0, 16, 16, "#4d2773");
    for (let y = 0; y < 12; y += 4) {
      b.rect(0, y, 16, 1, "#7a42b0");
      b.rect(0, y + 3, 16, 1, "#2f154a");
    }
    // Glowing neon gold/magenta marquee strip along eave
    b.rect(0, 12, 16, 2, "#ffd94a");
    for (let x = 1; x < 16; x += 4) b.rect(x, 12, 2, 2, "#ff4da6");
    b.rect(0, 14, 16, 2, "#221036");
  }

  function drawGameWindow(b) {
    b.rect(0, 0, 16, 16, "#2c2242");
    b.rect(0, 0, 16, 2, "#191229");
    b.rect(2, 3, 12, 9, "#141024");
    b.rect(3, 4, 10, 7, "#ff57a8");
    b.rect(4, 5, 8, 5, "#ffe46b");
    b.rect(5, 6, 2, 3, "#4ae8ff");
    b.rect(9, 6, 2, 3, "#4ae8ff");
    b.rect(0, 13, 16, 3, "#4d3c70");
  }

  // Fighting Dojo & Fuchsia Ninja Gym: traditional curved dark-indigo/jade pagoda roof
  function drawDojoRoof(b) {
    b.rect(0, 0, 16, 16, "#264653");
    for (let y = 0; y < 14; y += 3) {
      b.rect(0, y, 16, 1, "#3d6e80");
      b.rect(0, y + 2, 16, 1, "#162b33");
      for (let x = (y % 6 === 0 ? 1 : 5); x < 16; x += 4) b.px(x, y + 1, "#629cb0");
    }
    b.rect(0, 0, 16, 1, "#e9c46a"); // gold ridge trim
    b.rect(0, 14, 16, 2, "#122126");
  }

  // Safari Zone Gate & Warden Cottage: warm amber-olive thatched/lodge roof
  function drawSafariRoof(b) {
    b.rect(0, 0, 16, 16, "#9e7338");
    for (let y = 0; y < 14; y += 3) {
      b.rect(0, y, 16, 1, "#c49652");
      b.rect(0, y + 2, 16, 1, "#6b4b20");
      for (let x = (y % 6 === 0 ? 2 : 0); x < 16; x += 4) b.px(x, y + 1, "#dfc07c");
    }
    b.rect(0, 0, 16, 1, "#4e8a48"); // mossy safari trim
    b.rect(0, 14, 16, 2, "#4a3315");
  }

  // Warm timber / shoji wall for Dojo & Safari Lodge
  function drawTimberWall(b) {
    b.rect(0, 0, 16, 16, "#e8d6b3");
    b.rect(0, 0, 16, 2, "#6b4426");
    b.rect(0, 14, 16, 2, "#52321b");
    b.rect(0, 2, 2, 12, "#875732");
    b.rect(14, 2, 2, 12, "#875732");
    b.rect(7, 2, 2, 12, "#875732");
    b.rect(2, 7, 12, 1, "#875732");
    // Warm shoji pane highlights
    b.rect(3, 3, 3, 3, "#fff6e0");
    b.rect(10, 3, 3, 3, "#fff6e0");
  }

  function drawSignPlate(b, label, bg, fg) {
    drawWall(b, "lab");
    b.rect(1, 3, 14, 10, "#1c2233");
    b.rect(2, 4, 12, 8, bg);
    Pixel.drawText(b.ctx, label, 3, 5, fg, 1);
  }

  // ---- INTERIORS (Themed Floors, Walls & Shaded Furniture) ----
  function drawWoodFloor(b, theme = "house") {
    const pal = theme === "dojo"
      ? { base: "#b88a56", hi: "#cca06b", sh: "#8a6035", seam: "#6b4723" }
      : { base: "#c99663", hi: "#deb07e", sh: "#a37345", seam: "#875a31" };
    b.rect(0, 0, 16, 16, pal.base);
    for (let y = 0; y < 16; y += 4) {
      b.rect(0, y, 16, 1, pal.hi);
      b.rect(0, y + 3, 16, 1, pal.sh);
    }
    // Wood grain & staggered board joints
    b.px(3, 1, pal.sh); b.px(11, 2, pal.hi); b.px(6, 9, pal.sh); b.px(14, 13, pal.hi);
    b.rect(7, 0, 1, 4, pal.seam);
    b.rect(13, 4, 1, 4, pal.seam);
    b.rect(4, 8, 1, 4, pal.seam);
    b.rect(11, 12, 1, 4, pal.seam);
  }

  function drawTileFloor(b, theme = "default") {
    const P = {
      center:      { c1: "#fcf4f4", c2: "#f5e3e5", grout: "#dbb8be", hi: "#ffffff" },
      mart:        { c1: "#f0f7ff", c2: "#dcebfa", grout: "#b0cce8", hi: "#ffffff" },
      lab:         { c1: "#eef4f2", c2: "#dde8e4", grout: "#b4c7c0", hi: "#f8fcfa" },
      gym_water:   { c1: "#dff7fc", c2: "#c2ebf5", grout: "#84c7db", hi: "#f5fdff" },
      gym_psychic: { c1: "#f0e8fc", c2: "#dfd0f5", grout: "#b39cd9", hi: "#faf5ff" },
      mansion:     { c1: "#e6dcd4", c2: "#d4c5ba", grout: "#a39184", hi: "#f2eae4" },
      default:     { c1: "#e8edf5", c2: "#d2dbe8", grout: "#b8c4d6", hi: "#f5f8fc" },
    }[theme] || { c1: "#e8edf5", c2: "#d2dbe8", grout: "#b8c4d6", hi: "#f5f8fc" };
    b.rect(0, 0, 16, 16, P.c1);
    b.rect(0, 0, 8, 8, P.c2);
    b.rect(8, 8, 8, 8, P.c2);
    b.px(1, 1, P.hi); b.px(9, 9, P.hi);
    b.rect(0, 15, 16, 1, P.grout);
    b.rect(15, 0, 1, 16, P.grout);
  }

  function drawGymFloor(b, theme = "gym_rock") {
    const P = {
      gym_rock:     { bg: "#a69c8e", hi: "#c4bab0", sh: "#7a7064", dot: "#8c8275" },
      gym_electric: { bg: "#7d8594", hi: "#a3acc0", sh: "#535a69", dot: "#e8c43c" },
      gym_grass:    { bg: "#9ac288", hi: "#b8de9f", sh: "#6c915c", dot: "#557846" },
      gym_poison:   { bg: "#877a9e", hi: "#a699bd", sh: "#5e5273", dot: "#493e5c" },
      gym_psychic:  { bg: "#b59cd4", hi: "#d2bdf0", sh: "#866ca8", dot: "#e8d9ff" },
      gym_fire:     { bg: "#6e5450", hi: "#91706b", sh: "#4a3633", dot: "#d95b2b" },
      gym_ground:   { bg: "#bfa07a", hi: "#d9bd98", sh: "#8f714e", dot: "#4d915c" },
    }[theme] || { bg: "#9e9689", hi: "#bab2a4", sh: "#787065", dot: "#877f73" };
    b.rect(0, 0, 16, 16, P.bg);
    b.rect(0, 0, 16, 1, P.hi);
    b.rect(0, 15, 16, 1, P.sh);
    b.rect(8, 0, 1, 16, P.sh);
    b.px(3, 5, P.dot); b.px(12, 10, P.dot);
    if (theme === "gym_electric") { b.px(1, 2, P.dot); b.px(14, 13, P.dot); }
  }

  function drawRoomFloor(b, theme) {
    if (theme === "house" || theme === "dojo") drawWoodFloor(b, theme);
    else if (theme && theme.startsWith("gym_") && theme !== "gym_water") drawGymFloor(b, theme);
    else drawTileFloor(b, theme);
  }

  function drawInteriorWall(b, theme = "default", isGym = false) {
    const P = isGym ? ({
      gym_rock:     { col: "#857d70", trim: "#524b42", base: "#3d3730", stripe: "#9c9385" },
      gym_water:    { col: "#a8dceb", trim: "#2d7ca8", base: "#5ca6bf", stripe: "#c4ebf7" },
      gym_electric: { col: "#5b6478", trim: "#e6b830", base: "#363c4a", stripe: "#717c94" },
      gym_grass:    { col: "#b5d4a3", trim: "#3c7d36", base: "#739962", stripe: "#cce6bc" },
      gym_poison:   { col: "#7a6691", trim: "#4a2c6b", base: "#4f3e63", stripe: "#917ca8" },
      gym_psychic:  { col: "#c4b0e0", trim: "#784ba8", base: "#8c75ad", stripe: "#d8c7f0" },
      gym_fire:     { col: "#8a4b44", trim: "#d9462b", base: "#572a25", stripe: "#a65e56" },
      gym_ground:   { col: "#b3906b", trim: "#3c7d4b", base: "#785a3d", stripe: "#cca882" },
    }[theme] || { col: "#7a7368", trim: "#4d473f", base: "#3b3630", stripe: "#8c8579" }) : ({
      house:   { col: "#f2ead8", trim: "#8c5c36", base: "#a67549", stripe: "#e6dbc5" },
      center:  { col: "#faedf0", trim: "#d93b48", base: "#c9b3b8", stripe: "#f0dce0" },
      mart:    { col: "#edf5fc", trim: "#2b6ed6", base: "#a3bdd9", stripe: "#dce9f5" },
      lab:     { col: "#dde6ed", trim: "#486585", base: "#8a9eb3", stripe: "#ccd8e3" },
      dojo:    { col: "#e8dec8", trim: "#3d5e45", base: "#7a5838", stripe: "#d9ceb6" },
      mansion: { col: "#b8a99e", trim: "#594842", base: "#73635b", stripe: "#a39388" },
      default: { col: "#d6deeb", trim: "#596a8a", base: "#8a96ad", stripe: "#c8d2e0" },
    }[theme] || { col: "#d6deeb", trim: "#596a8a", base: "#8a96ad", stripe: "#c8d2e0" });
    b.rect(0, 0, 16, 16, P.col);
    // Subtle wainscoting/wallpaper panel seams
    b.rect(3, 3, 1, 10, P.stripe); b.rect(11, 3, 1, 10, P.stripe);
    b.rect(0, 0, 16, 3, P.trim);
    b.rect(0, 3, 16, 1, "rgba(0,0,0,0.14)");
    b.rect(0, 12, 16, 1, P.stripe);
    b.rect(0, 13, 16, 3, P.base);
  }

  function drawCarpetMat(b, theme = "default") {
    drawRoomFloor(b, theme);
    const P = theme === "mart"
      ? { out: "#1e52a3", mid: "#3b7dd8", inr: "#a8d4ff" }
      : theme === "lab"
      ? { out: "#2d4c73", mid: "#4c729e", inr: "#c9dced" }
      : { out: "#a82832", mid: "#d94550", inr: "#f7d060" };
    b.rect(1, 3, 14, 11, "rgba(20,20,30,0.22)"); // subtle drop shadow
    b.rect(1, 2, 14, 11, P.out);
    b.rect(2, 3, 12, 9, P.mid);
    b.rect(3, 4, 10, 7, P.inr);
    b.rect(4, 5, 8, 5, P.mid);
    // Tassels
    b.px(0, 4, P.inr); b.px(0, 7, P.inr); b.px(0, 10, P.inr);
    b.px(15, 4, P.inr); b.px(15, 7, P.inr); b.px(15, 10, P.inr);
  }

  function drawTable(b, theme = "default") {
    drawRoomFloor(b, theme);
    b.rect(2, 13, 12, 2, "rgba(20,20,30,0.26)"); // floor shadow
    const isLab = theme === "lab";
    const rim = isLab ? "#4a586b" : "#593b24";
    const top = isLab ? "#d4e0eb" : "#c99259";
    const hi  = isLab ? "#eef5fc" : "#e3b078";
    b.rect(1, 2, 14, 11, rim);
    b.rect(2, 3, 12, 8, top);
    b.rect(2, 3, 12, 2, hi);
    b.rect(2, 12, 2, 3, rim);
    b.rect(12, 12, 2, 3, rim);
    // Subtle tabletop prop
    if (isLab) { b.rect(4, 5, 4, 3, "#ffffff"); b.px(10, 6, "#48d1a8"); }
    else if (theme === "house") { b.rect(10, 5, 2, 2, "#ffffff"); b.px(11, 5, "#d94848"); }
    else if (theme === "center") { b.rect(4, 5, 3, 4, "#e8545e"); b.px(5, 6, "#ffffff"); }
  }

  function drawCounter(b, accent = "#e05353") {
    b.rect(0, 0, 16, 16, "#eef2f7");
    b.rect(0, 0, 16, 4, accent);
    b.rect(0, 1, 16, 1, "rgba(255,255,255,0.28)");
    b.rect(0, 4, 16, 2, "#ffffff");
    b.rect(0, 6, 16, 8, "#c7d1de");
    b.rect(0, 10, 16, 1, "#aeb9c9");
    b.rect(0, 14, 16, 2, "#6d7a8f");
  }

  function drawHealMachine(b, lit = false) {
    drawCounter(b, "#e05353");
    b.rect(2, 1, 12, 10, "#2f3747");
    b.rect(3, 2, 10, 8, "#dce6f5");
    b.rect(3, 2, 10, 1, "#ffffff");
    const ballCol = lit ? "#ffeb57" : "#e84848";
    const hiCol   = lit ? "#ffffff" : "#ff9ea3";
    const spots = [[5,4],[8,4],[11,4],[5,7],[8,7],[11,7]];
    for (const [sx, sy] of spots) {
      b.rect(sx - 1, sy - 1, 2, 2, ballCol);
      b.px(sx - 1, sy - 1, hiCol);
    }
  }

  function drawBookshelf(b, theme = "default") {
    if (theme === "mart") {
      // Stocked Poké Mart merchandise shelf!
      b.rect(0, 0, 16, 16, "#3b5678");
      b.rect(1, 1, 14, 14, "#dbe8f5");
      b.rect(1, 1, 14, 1, "#ffffff");
      // Shelf 1: Poké Balls & Great Balls
      b.rect(2, 3, 3, 3, "#e84848"); b.px(3, 3, "#ffffff");
      b.rect(6, 3, 3, 3, "#3b7dd8"); b.px(7, 3, "#ffffff");
      b.rect(10, 3, 4, 3, "#ffd644"); b.px(11, 3, "#ffffff");
      b.rect(1, 6, 14, 2, "#6d88ab");
      // Shelf 2: Potions & Status Heals
      b.rect(2, 9, 2, 4, "#9c4fc4"); b.px(2, 9, "#e6b8ff");
      b.rect(5, 9, 2, 4, "#42a858"); b.px(5, 9, "#b8ffc8");
      b.rect(8, 9, 3, 4, "#e87a30"); b.px(8, 9, "#ffd6a8");
      b.rect(12, 9, 2, 4, "#3b9ad8"); b.px(12, 9, "#b8e6ff");
      b.rect(1, 13, 14, 2, "#4a6587");
      return;
    }
    b.rect(0, 0, 16, 16, "#4f321c");
    b.rect(1, 1, 14, 14, "#855733");
    b.rect(1, 1, 14, 1, "#a67146");
    // Books row 1 with spine highlights
    b.rect(2, 2, 2, 5, "#d94848"); b.px(2, 3, "#ff9999");
    b.rect(4, 2, 2, 5, "#3b7dd8"); b.px(4, 3, "#99c4ff");
    b.rect(6, 2, 3, 5, "#42a858"); b.px(6, 3, "#99f0a8");
    b.rect(9, 2, 2, 5, "#e6b83c"); b.px(9, 3, "#fff0a8");
    b.rect(11, 2, 3, 5, "#9c4fc4"); b.px(11, 3, "#e0b3ff");
    b.rect(1, 7, 14, 1, "#4f321c");
    // Books row 2
    b.rect(2, 8, 3, 5, "#3b7dd8"); b.px(2, 9, "#99c4ff");
    b.rect(5, 8, 2, 5, "#e6b83c"); b.px(5, 9, "#fff0a8");
    b.rect(7, 8, 3, 5, "#d94848"); b.px(7, 9, "#ff9999");
    b.rect(10, 8, 4, 5, "#42a858"); b.px(10, 9, "#99f0a8");
    b.rect(1, 13, 14, 2, "#3b2413");
  }

  function drawPC(b, theme = "default", anim = 0) {
    drawRoomFloor(b, theme);
    b.rect(2, 13, 12, 2, "rgba(20,20,30,0.28)");
    b.rect(2, 1, 12, 13, "#4e586b");
    b.rect(3, 1, 10, 1, "#828fa6");
    b.rect(3, 2, 10, 7, "#1e2536");
    b.rect(4, 3, 8, 5, anim ? "#56e3b8" : "#42c79f"); // subtle terminal glow
    b.rect(5, 4, 4, 1, "#c8ffef"); b.rect(5, 6, 6, 1, "#8cf5d6");
    b.rect(3, 10, 10, 4, "#aeb8c9");
    b.rect(4, 11, 6, 2, "#dce3f0"); // keys
    b.px(11, 11, anim ? "#ff5c5c" : "#b82c2c"); // blinking LED
  }

  function drawTV(b, theme = "house", anim = 0) {
    drawRoomFloor(b, theme);
    b.rect(2, 13, 12, 2, "rgba(20,20,30,0.28)");
    // Rabbit-ear antennae
    b.line(5, 2, 3, 0, "#5c667a"); b.line(10, 2, 12, 0, "#5c667a");
    b.rect(2, 2, 12, 11, "#2b3140");
    b.rect(3, 2, 10, 1, "#4e576e");
    b.rect(3, 3, 10, 7, anim ? "#6db8ff" : "#58a4f0");
    b.rect(4, 4, 8, 5, anim ? "#9cd4ff" : "#82c5ff");
    b.px(5, 6, "#2c3545"); b.px(7, 6, "#2c3545"); b.px(9, 6, "#2c3545");
    b.rect(4, 11, 6, 1, "#1a1e29"); b.px(11, 11, "#e84848");
    b.rect(5, 13, 6, 2, "#1c202b");
  }

  function drawBed(b, theme = "house") {
    drawRoomFloor(b, theme);
    b.rect(2, 14, 12, 2, "rgba(20,20,30,0.25)");
    b.rect(2, 1, 12, 14, "#5c3922");
    b.rect(3, 1, 10, 1, "#8c5c36");
    b.rect(3, 2, 10, 4, "#f5f7fc");
    b.rect(4, 3, 8, 2, "#ffffff"); // plump pillow highlight
    b.rect(3, 6, 10, 1, "#dce3f0"); // folded sheet edge
    b.rect(3, 7, 10, 7, "#cc3942"); // crimson blanket
    b.rect(3, 7, 10, 2, "#e85d66");
    b.rect(3, 12, 10, 2, "#9e252e");
  }

  function drawStairs(b, down = true, theme = "house") {
    drawRoomFloor(b, theme);
    b.rect(1, 1, 14, 14, "#593b24");
    for (let i = 0; i < 4; i++) {
      const shade = down ? ["#d6a672", "#ba8854", "#996a3c", "#754d28"][i] : ["#754d28", "#996a3c", "#ba8854", "#d6a672"][i];
      b.rect(2, 2 + i * 3, 12, 3, shade);
      b.rect(2, 2 + i * 3, 12, 1, "rgba(255,255,255,0.18)");
    }
  }

  function drawRockBoulder(b, theme = "gym_rock") {
    drawRoomFloor(b, theme);
    b.ellipse(8, 13, 6, 2, "rgba(20,20,28,0.45)");
    b.ellipse(8, 8, 6, 5, "#6b655c");
    b.ellipse(7, 7, 5, 4, "#8a8378");
    b.ellipse(6, 5, 3, 2, "#b0a99c");
    b.px(5, 4, "#d4cec3");
  }

  function drawGymStatue(b, theme = "gym_rock") {
    drawRoomFloor(b, theme);
    b.rect(2, 13, 12, 2, "rgba(20,20,30,0.32)");
    b.rect(3, 10, 10, 5, "#4c5363");
    b.rect(4, 10, 8, 2, "#8c95a8");
    b.rect(5, 12, 6, 1, "#d9b043"); // gold plaque
    b.ellipse(8, 6, 4, 4, "#6b7385");
    b.ellipse(7, 5, 3, 3, "#a8b3c7");
    b.px(6, 5, "#ffe066"); b.px(9, 5, "#ffe066");
  }

  function drawPokeballItem(b, bgType = "grass", theme = "default") {
    if (bgType === "forest") drawForestFloor(b, 0);
    else if (bgType === "table") drawTable(b, theme);
    else drawGrassBase(b, 0);
    b.ellipse(8, 9, 4, 4, "#141622");
    b.rect(5, 6, 6, 3, "#e83b44");
    b.px(6, 6, "#ff8a92");
    b.rect(5, 10, 6, 2, "#f5f5f5");
    b.rect(4, 9, 8, 1, "#141622");
    b.rect(7, 8, 2, 2, "#ffffff");
  }

  function drawCaveFloor(b, v = 0) {
    b.rect(0, 0, 16, 16, "#5c4d42");
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const r = hash(x, y, 400 + v * 19);
      if (r < 0.1) b.px(x, y, "#6e5d50");
      else if (r > 0.9) b.px(x, y, "#473b32");
    }
    if (v === 1) { b.rect(4, 9, 2, 1, "#7d6b5c"); b.px(11, 4, "#40342c"); }
  }
  function drawCaveWall(b) {
    b.rect(0, 0, 16, 16, "#2c2422");
    b.ellipse(8, 7, 7, 6, "#3f3430");
    b.ellipse(6, 5, 4, 3, "#544640");
    b.px(5, 4, "#736159");
    // Subtle glowing Mt. Moon crystal speck
    b.px(11, 5, "#8fd9ff"); b.px(12, 6, "#4fa8e8");
  }
  function drawLadder(b, down = true) {
    drawCaveFloor(b, 0);
    if (down) { b.rect(2, 2, 12, 12, "#141112"); }
    b.rect(4, 1, 2, 14, "#b8844c");
    b.rect(10, 1, 2, 14, "#b8844c");
    for (let y = 3; y <= 12; y += 3) b.rect(5, y, 6, 2, "#dfa86e");
  }
  function drawFossilTile(b) {
    drawCaveFloor(b, 0);
    b.ellipse(8, 9, 5, 4, "#c9bfa8");
    b.ellipse(8, 8, 4, 3, "#ebe3cf");
    b.line(6, 7, 10, 10, "#8c816d");
    b.line(10, 7, 6, 10, "#8c816d");
  }
  function drawTeleporter(b) {
    drawTileFloor(b);
    b.rect(2, 2, 12, 12, "#2d3b59");
    b.rect(4, 4, 8, 8, "#48d1f5");
    b.rect(6, 6, 4, 4, "#d4f7ff");
  }


  function drawCutTree(b) {
    drawGrassBase(b, 0);
    // Small trimmable shrub tree (distinct from forest canopy)
    b.ellipse(8, 13, 5, 2, "rgba(18,32,20,0.4)");
    b.rect(6, 10, 4, 4, "#6e472b"); b.rect(7, 10, 2, 4, "#8c5c38");
    b.circle(8, 7, 5, "#235c2a");
    b.circle(8, 6, 4, "#388c38");
    b.circle(7, 5, 3, "#5ac449");
    b.rect(5, 4, 2, 1, "#9af073"); b.px(9, 4, "#9af073");
    // Tiny cross-cut mark hint
    b.px(7, 7, "#235c2a"); b.px(8, 8, "#235c2a");
  }

  function drawTrashCan(b) {
    drawGymFloor(b);
    b.ellipse(8, 14, 5, 2, "rgba(12,16,24,0.35)");
    b.rect(4, 5, 8, 9, "#6d7687");
    b.rect(5, 5, 6, 8, "#94a0b5");
    b.rect(6, 6, 1, 6, "#545d6e"); b.rect(9, 6, 1, 6, "#545d6e");
    // Lid
    b.rect(3, 3, 10, 2, "#b5c1d6"); b.rect(4, 3, 8, 1, "#dce5f5");
    b.rect(6, 2, 4, 1, "#6d7687");
  }

  function drawElectricBarrier(b, frame = 0) {
    drawGymFloor(b);
    // Two dark coil posts on left & right
    b.rect(0, 3, 3, 10, "#3b4254"); b.rect(1, 4, 1, 8, "#7e8ca6");
    b.rect(13, 3, 3, 10, "#3b4254"); b.rect(14, 4, 1, 8, "#7e8ca6");
    // Crackling yellow/cyan lightning arcs
    const yOff = frame === 1 ? 1 : -1;
    b.line(2, 6, 6, 6 + yOff, "#ffe84d"); b.line(6, 6 + yOff, 10, 6 - yOff, "#ffffff"); b.line(10, 6 - yOff, 13, 6, "#ffe84d");
    b.line(2, 10, 7, 10 - yOff, "#66e0ff"); b.line(7, 10 - yOff, 13, 10, "#ffe84d");
  }

  function drawShipDeck(b) {
    b.rect(0, 0, 16, 16, "#b88a56");
    for (let y = 0; y < 16; y += 4) {
      b.rect(0, y, 16, 1, "#cfa36e");
      b.rect(0, y + 3, 16, 1, "#8c6339");
    }
    b.rect(7, 0, 1, 4, "#8c6339"); b.rect(13, 4, 1, 4, "#8c6339");
    b.rect(4, 8, 1, 4, "#8c6339"); b.rect(11, 12, 1, 4, "#8c6339");
  }

  function drawShipCarpet(b) {
    b.rect(0, 0, 16, 16, "#8c2d3e");
    b.rect(1, 1, 14, 14, "#a6384b");
    b.rect(2, 2, 12, 12, "#8c2d3e");
    b.px(4, 4, "#d9a648"); b.px(11, 4, "#d9a648");
    b.px(4, 11, "#d9a648"); b.px(11, 11, "#d9a648");
    b.rect(7, 7, 2, 2, "#c24a5e");
  }

  function drawShipWall(b, porthole = false) {
    b.rect(0, 0, 16, 16, "#364b6e");
    b.rect(0, 0, 16, 3, "#526f9c");
    b.rect(0, 3, 16, 1, "#d9b44a"); // brass trim rail
    b.rect(0, 14, 16, 2, "#24334d");
    if (porthole) {
      b.circle(8, 9, 4, "#d9b44a");
      b.circle(8, 9, 3, "#2c7fd4");
      b.px(7, 8, "#8ce0ff"); b.px(8, 7, "#ffffff");
    } else {
      b.px(3, 7, "#6c89b8"); b.px(12, 7, "#6c89b8");
      b.px(3, 12, "#24334d"); b.px(12, 12, "#24334d");
    }
  }

  function drawUndergroundFloor(b) {
    b.rect(0, 0, 16, 16, "#9aa8ba");
    b.rect(0, 0, 16, 1, "#b8c5d6"); b.rect(0, 8, 16, 1, "#b8c5d6");
    b.rect(0, 7, 16, 1, "#7b8899"); b.rect(0, 15, 16, 1, "#7b8899");
    b.rect(7, 0, 1, 16, "#7b8899"); b.rect(15, 0, 1, 16, "#7b8899");
  }

  function drawBikeDisplay(b) {
    drawWoodFloor(b);
    // Crisp red racing bicycle on shop stand!
    b.circle(4, 11, 3, "#242938"); b.circle(4, 11, 2, "#dce5f5");
    b.circle(12, 11, 3, "#242938"); b.circle(12, 11, 2, "#dce5f5");
    b.line(4, 11, 8, 6, "#e03846"); b.line(8, 6, 12, 11, "#e03846");
    b.line(5, 8, 11, 8, "#ff666e");
    b.rect(6, 5, 3, 1, "#242938"); // saddle
    b.rect(11, 5, 3, 1, "#8c96a8"); // handlebars
  }

  function drawHoleExit(b) {
    b.rect(0, 0, 16, 16, "#2c2420");
    b.rect(2, 2, 12, 12, "#141114");
    b.rect(0, 0, 16, 2, "#7a7368");
    b.px(2, 2, "#9c9386"); b.px(13, 3, "#9c9386"); b.px(3, 13, "#9c9386");
  }


  function drawHideoutFloor(b) {
    b.rect(0, 0, 16, 16, "#464d5e");
    b.rect(0, 0, 16, 1, "#5c657a"); b.rect(0, 15, 16, 1, "#323847");
    b.rect(0, 0, 1, 16, "#5c657a"); b.rect(15, 0, 1, 16, "#323847");
    b.px(3, 3, "#6b758c"); b.px(12, 12, "#323847");
  }

  function drawHideoutWall(b) {
    b.rect(0, 0, 16, 16, "#2c3140");
    b.rect(0, 0, 16, 3, "#434b61");
    b.rect(0, 6, 16, 2, "#c9323b"); // Team Rocket crimson stripe!
    b.rect(0, 14, 16, 2, "#1c202b");
    b.px(3, 10, "#5c657a"); b.px(12, 10, "#5c657a");
  }

  function drawSpinner(b, dir) {
    drawHideoutFloor(b);
    b.rect(2, 2, 12, 12, "#24304a");
    b.rect(3, 3, 10, 10, "#314670");
    const c = "#ffe047", hi = "#ffffff";
    if (dir === "up") {
      b.line(8, 4, 4, 9, c); b.line(8, 4, 12, 9, c); b.line(8, 6, 8, 12, hi);
    } else if (dir === "down") {
      b.line(8, 12, 4, 7, c); b.line(8, 12, 12, 7, c); b.line(8, 4, 8, 10, hi);
    } else if (dir === "left") {
      b.line(4, 8, 9, 4, c); b.line(4, 8, 9, 12, c); b.line(6, 8, 12, 8, hi);
    } else if (dir === "right") {
      b.line(12, 8, 7, 4, c); b.line(12, 8, 7, 12, c); b.line(4, 8, 10, 8, hi);
    } else {
      // Stop pad
      b.circle(8, 8, 4, "#e84848"); b.circle(8, 8, 2, "#ffe047");
    }
  }

  function drawSlotMachine(b) {
    drawTileFloor(b);
    b.rect(2, 1, 12, 14, "#b82832"); b.rect(3, 2, 10, 12, "#e03846");
    b.rect(3, 1, 10, 2, "#ffd93b"); // gold crown
    // 3 spinning reels window
    b.rect(4, 5, 8, 4, "#ffffff");
    b.rect(5, 6, 1, 2, "#e03846"); b.rect(7, 6, 2, 2, "#2d64b3"); b.rect(10, 6, 1, 2, "#e6b83c");
    b.rect(4, 11, 8, 2, "#ffd93b"); // coin tray
  }

  function drawRocketPoster(b) {
    drawInteriorWall(b);
    b.rect(3, 2, 10, 12, "#f5f2e6");
    b.rect(4, 3, 8, 10, "#242836");
    // Bold red 'R'
    b.rect(6, 4, 2, 8, "#e83b44"); b.rect(8, 4, 2, 3, "#e83b44"); b.line(8, 7, 10, 11, "#e83b44");
  }

  function drawVendingMachine(b) {
    drawTileFloor(b);
    b.rect(2, 1, 12, 14, "#2d64b3"); b.rect(3, 2, 10, 12, "#4a8ce8");
    b.rect(4, 3, 8, 6, "#d9f0ff");
    b.rect(5, 4, 2, 2, "#5cb8ff"); b.rect(8, 4, 2, 2, "#e84848"); b.rect(5, 7, 2, 2, "#ffe047");
    b.rect(4, 11, 8, 2, "#1c2233");
  }

  function drawTombstone(b) {
    drawTileFloor(b);
    b.ellipse(8, 14, 5, 2, "rgba(12,16,24,0.35)");
    b.rect(4, 4, 8, 10, "#757e8f"); b.rect(5, 3, 6, 10, "#9aa4b8");
    b.rect(6, 5, 4, 1, "#555d6e"); b.rect(6, 7, 4, 1, "#555d6e");
    b.rect(3, 12, 10, 2, "#555d6e");
  }

  function drawHealPad(b, frame = 0) {
    drawTileFloor(b);
    const col = frame === 1 ? "#fff5a8" : "#ffe066";
    b.rect(2, 2, 12, 12, "#d9b44a");
    b.rect(3, 3, 10, 10, col);
    b.rect(7, 4, 2, 8, "#ffffff"); b.rect(4, 7, 8, 2, "#ffffff");
  }


  // ---- SILPH CO. / SAFFRON GYM (facility) ----
  function drawFacilityFloor(b) {
    b.rect(0, 0, 16, 16, "#e9edf3");
    for (let i = -16; i < 32; i += 4) {
      for (let k = 0; k < 16; k++) {
        const x = i + k, y = k;
        if (x >= 0 && x < 16) b.px(x, y, "#c9d2e0");
        const x2 = i + k, y2 = 15 - k;
        if (x2 >= 0 && x2 < 16) b.px(x2, y2, "#d3dbe7");
      }
    }
  }
  function drawFacilityWall(b) {
    b.rect(0, 0, 16, 16, "#1d2230");
    b.rect(1, 1, 14, 14, "#2b3244");
    b.rect(0, 0, 16, 2, "#59627a");
    b.rect(0, 13, 16, 3, "#12151e");
    b.rect(2, 4, 12, 1, "#3c455c");
    b.rect(2, 9, 12, 1, "#3c455c");
  }
  function drawFacilityDesk(b) {
    drawFacilityFloor(b);
    b.rect(0, 2, 16, 11, "#4a5368");
    b.rect(1, 3, 14, 7, "#8d99b0");
    b.rect(1, 3, 14, 2, "#b9c3d6");
    b.rect(3, 6, 4, 3, "#2d6fb8"); b.px(4, 7, "#bfe6ff");
    b.rect(9, 6, 4, 3, "#c9d2e0");
    b.rect(0, 12, 16, 2, "#2c3344");
  }
  function drawFacilityPlant(b) {
    drawFacilityFloor(b);
    b.ellipse(8, 6, 6, 5, "#1f5e2c");
    b.ellipse(6, 5, 4, 3, "#3f9a48");
    b.ellipse(10, 6, 3, 3, "#62bd62");
    b.px(5, 3, "#8ad98a");
    b.rect(5, 10, 6, 5, "#b5652f");
    b.rect(5, 10, 6, 1, "#d98a4e");
    b.rect(6, 14, 4, 1, "#7a3f1c");
  }
  function drawCardDoor(b) {
    drawFacilityFloor(b);
    b.rect(0, 1, 16, 14, "#6d768c");
    b.rect(1, 2, 14, 12, "#a7b1c6");
    b.rect(7, 2, 2, 12, "#4c5468");
    b.rect(11, 6, 3, 4, "#2b3244");
    b.px(12, 7, "#ff4d4d");
    b.rect(1, 2, 14, 1, "#d6ddea");
  }
  function drawElevatorDoor(b) {
    b.rect(0, 0, 16, 16, "#3a4154");
    b.rect(1, 2, 14, 14, "#9aa5bb");
    b.rect(2, 3, 5, 13, "#c5cede");
    b.rect(9, 3, 5, 13, "#c5cede");
    b.rect(7, 3, 2, 13, "#4c5468");
    b.rect(5, 0, 6, 2, "#ffd95c");
  }


  // ---- REGIONAL ROUTE ACCENTS (Routes 1-21) ----
  function drawThemedGrass(b, variant = 0, theme = "default") {
    if (theme === "route_cycling") {
      // Sun-baked dry verge grass beside Cycling Road
      b.rect(0, 0, 16, 16, "#7ab858");
      if (variant === 0) { b.px(3, 5, "#5e9940"); b.px(4, 4, "#96d46c"); }
      else { b.px(10, 9, "#e6c97a"); b.px(11, 10, "#5e9940"); }
      return;
    }
    if (theme === "route_coast" || theme === "route_pier") {
      // Coastal sea-breeze teal-green grass with white sea-thrift specks
      b.rect(0, 0, 16, 16, "#63bd6e");
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
        const r = hash(x, y, 210 + variant * 29);
        if (r < 0.09) b.px(x, y, "#7ed482");
        else if (r > 0.91) b.px(x, y, "#4ca15a");
      }
      if (variant === 2) { b.px(5, 6, "#fff5cc"); b.px(11, 10, "#ffd4e8"); }
      return;
    }
    if (theme === "route_sea") {
      // Warm sandy island shoal!
      b.rect(0, 0, 16, 16, "#ebd59b");
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
        const r = hash(x, y, 310 + variant * 17);
        if (r < 0.08) b.px(x, y, "#fff0c2");
        else if (r > 0.92) b.px(x, y, "#cfb374");
      }
      if (variant === 1) { b.px(6, 7, "#f7a8b8"); b.px(7, 7, "#ffffff"); } // tiny seashell!
      return;
    }
    if (theme === "route_mid") {
      // Warm golden-meadow grass (Routes 5-11)
      b.rect(0, 0, 16, 16, "#7ac454");
      if (variant === 0) { b.px(4, 5, "#9ee06e"); b.px(5, 6, "#5ba33b"); }
      else if (variant === 2) { b.px(9, 5, "#ffe878"); b.px(9, 6, "#5ba33b"); }
      return;
    }
    drawGrassBase(b, variant);
  }

  function drawThemedPath(b, variant = 0, theme = "default") {
    if (theme === "route_pier") {
      // Wooden fishing pier boardwalk planks (Routes 12-13)!
      b.rect(0, 0, 16, 16, "#b8824c");
      for (let y = 0; y < 16; y += 4) {
        b.rect(0, y, 16, 1, "#d49f66");
        b.rect(0, y + 3, 16, 1, "#7a4f28");
      }
      b.px(2, 1, "#4d3118"); b.px(13, 1, "#4d3118"); // pier nails
      b.px(2, 9, "#4d3118"); b.px(13, 9, "#4d3118");
      return;
    }
    if (theme === "route_cycling") {
      // Cycling Road dark asphalt with crisp dashed yellow center stripe!
      b.rect(0, 0, 16, 16, "#454c5c");
      b.rect(0, 0, 16, 1, "#5c657a");
      b.rect(0, 15, 16, 1, "#2f3440");
      if (variant === 0) b.rect(7, 3, 2, 9, "#ffd94a"); // dashed lane line
      b.px(3, 5, "#596275"); b.px(12, 11, "#383e4c");
      return;
    }
    if (theme === "route_sea") {
      // Sunlit sandy beach path
      b.rect(0, 0, 16, 16, "#f2dfa8");
      b.px(4, 5, "#d4ba7d"); b.px(11, 10, "#fff5d1");
      return;
    }
    drawPath(b, variant);
  }

  function drawThemedFence(b, theme = "default") {
    if (theme === "route_cycling") {
      // Cycling Road red-and-white metal safety guardrail!
      drawThemedGrass(b, 0, theme);
      b.rect(0, 5, 16, 6, "#2b3140");
      b.rect(0, 6, 4, 4, "#e84848"); b.rect(4, 6, 4, 4, "#f5f7fc");
      b.rect(8, 6, 4, 4, "#e84848"); b.rect(12, 6, 4, 4, "#f5f7fc");
      b.rect(2, 11, 2, 4, "#5c657a"); b.rect(12, 11, 2, 4, "#5c657a");
      return;
    }
    if (theme === "route_pier") {
      // Pier wooden railing with rope posts!
      drawWater(b, 0);
      b.rect(0, 4, 16, 3, "#a6703c"); b.rect(0, 4, 16, 1, "#cfa06b");
      b.rect(2, 2, 3, 12, "#7a4e26"); b.rect(11, 2, 3, 12, "#7a4e26");
      b.rect(2, 2, 3, 1, "#d9b07e"); b.rect(11, 2, 3, 1, "#d9b07e");
      return;
    }
    drawFence(b);
  }

  function drawThemedTree(b, dark = false, theme = "default") {
    if (theme === "route_sea" || theme === "route_coast") {
      // Craggy coastal sea-rock / cliff outcrop!
      drawThemedGrass(b, 0, theme);
      b.ellipse(8, 13, 7, 3, "rgba(20,28,40,0.35)");
      b.ellipse(8, 9, 7, 6, "#66707d");
      b.ellipse(7, 8, 6, 5, "#8792a1");
      b.ellipse(6, 6, 4, 3, "#aeb8c7");
      b.px(5, 5, "#dce3f0");
      return;
    }
    drawTree(b, dark);
  }

  function drawThemedSign(b, dark = false, theme = "default", anim = 0) {
    if (theme === "route_cycling") {
      // Cycling Road glowing amber streetlamp post!
      drawThemedGrass(b, 0, theme);
      b.rect(7, 6, 2, 9, "#3a4152"); b.rect(5, 14, 6, 2, "#242936");
      b.rect(5, 2, 6, 5, "#2b3140");
      b.rect(6, 3, 4, 3, anim ? "#fff08a" : "#ffd24a");
      b.px(7, 3, "#ffffff");
      return;
    }
    drawSign(b, dark);
  }

  // Tile code lookup used by maps.js
  function get(code, animFrame = 0, x = 0, y = 0, theme = "default") {
    const v = ((x * 7 + y * 13) & 3) % 3;
    switch (code) {
      case ".": return make("grass_" + theme + "_" + v, b => drawThemedGrass(b, v, theme));
      case "f": return make("ffloor_" + (v & 1), b => drawForestFloor(b, v & 1));
      case "g": return make("tgrass_" + (animFrame & 1), b => drawTallGrass(b, animFrame & 1, false));
      case "G": return make("ftgrass_" + (animFrame & 1), b => drawTallGrass(b, animFrame & 1, true));
      case "p": return make("path_" + theme + "_" + (v & 1), b => drawThemedPath(b, v & 1, theme));
      case "s": return make("plaza", drawStonePlaza);
      case "&": return make("roof_city", drawCityRoof);
      case "(": return make("tower_crown", drawTowerCrown);
      case ",": return make("tfloor_" + theme, b => drawTileFloor(b, theme));
      case "[": return make("fac_wall", drawFacilityWall);
      case "]": return make("fac_desk", drawFacilityDesk);
      case "{": return make("fac_plant", drawFacilityPlant);
      case "}": return make("card_door", drawCardDoor);
      case ";": return make("elev_door", drawElevatorDoor);
      case "^": return make("hedge", drawHedge);
      case "~": return make("water_" + (animFrame & 3), b => drawWater(b, animFrame & 3));
      case "*": return make("flw_r_" + (animFrame & 1), b => drawFlower(b, animFrame & 1, "red"));
      case "+": return make("flw_y_" + (animFrame & 1), b => drawFlower(b, animFrame & 1, "yellow"));
      case "T": return make("tree_l_" + theme, b => drawThemedTree(b, false, theme));
      case "F": return make("tree_d", b => drawTree(b, true));
      case "L": return make("ledge", drawLedge);
      case "=": return make("fence_" + theme, b => drawThemedFence(b, theme));
      case "!": return make("sign_l_" + theme + "_" + (animFrame & 1), b => drawThemedSign(b, false, theme, animFrame & 1));
      case "?": return make("sign_d", b => drawSign(b, true));
      case "R": return make("roof_r", b => drawRoof(b, "red"));
      case "B": return make("roof_b", b => drawRoof(b, "blue"));
      case "M": return make("roof_g", b => drawRoof(b, "gray"));
      case "H": return make("roof_grn", b => drawRoof(b, "green"));
      case "W": return make("wall_h", b => drawWall(b, "house"));
      case "S": return make("wall_s", b => drawWall(b, "stone"));
      case "w": return make("win_h", b => drawWindow(b, "house"));
      case "D": return make("door_h", b => drawDoor(b, "house"));
      case "C": return make("door_c", b => drawDoor(b, "center"));
      case "K": return make("door_m", b => drawDoor(b, "mart"));
      case "c": return make("plate_c", drawPokeballSign);
      case "k": return make("plate_m", drawMartSign);
      case "Y": return make("plate_g", drawGymSign);
      case "\"": return make("silph_roof", drawSilphRoof);
      case ")": return make("silph_glass", drawSilphGlass);
      case "|": return make("silph_wall", drawSilphWall);
      case "<": return make("dept_roof", drawDeptRoof);
      case ">": return make("dept_win", drawDeptWindow);
      case "-": return make("game_roof", drawGameRoof);
      case "/": return make("game_win", drawGameWindow);
      case "'": return make("dojo_roof", drawDojoRoof);
      case "\\": return make("safari_roof", drawSafariRoof);
      case "`": return make("timber_wall", drawTimberWall);
      // Interiors
      case "_": return make("wood_" + theme, b => drawWoodFloor(b, theme));
      case ",": return make("tfloor_" + theme, b => drawTileFloor(b, theme));
      case ":": return make("gfloor_" + theme, b => drawGymFloor(b, theme));
      case "#": return make("iwall_" + theme, b => drawInteriorWall(b, theme, false));
      case "%": return make("gwall_" + theme, b => drawInteriorWall(b, theme, true));
      case "m": return make("mat_" + theme, b => drawCarpetMat(b, theme));
      case "t": return make("table_" + theme, b => drawTable(b, theme));
      case "u": return make("cnt_r", b => drawCounter(b, "#e05353"));
      case "v": return make("cnt_b", b => drawCounter(b, "#3b7dd8"));
      case "h": return make("heal_" + (animFrame & 1), b => drawHealMachine(b, (animFrame & 1) === 1));
      case "b": return make("books_" + theme, b => drawBookshelf(b, theme));
      case "P": return make("pc_" + theme + "_" + (animFrame & 1), b => drawPC(b, theme, animFrame & 1));
      case "V": return make("tv_" + theme + "_" + (animFrame & 1), b => drawTV(b, theme, animFrame & 1));
      case "E": return make("bed_" + theme, b => drawBed(b, theme));
      case "d": return make("st_d_" + theme, b => drawStairs(b, true, theme));
      case "U": return make("st_u_" + theme, b => drawStairs(b, false, theme));
      case "O": return make("rock_" + theme, b => drawRockBoulder(b, theme));
      case "A": return make("statue_" + theme, b => drawGymStatue(b, theme));
      case "o": return make("ball_t_" + theme, b => drawPokeballItem(b, "table", theme));
      case "i": return make("ball_f", b => drawPokeballItem(b, "forest"));
      case "x": return make("cfloor_" + (v & 1), b => drawCaveFloor(b, v & 1));
      case "X": return make("cwall", drawCaveWall);
      case "l": return make("lad_d", b => drawLadder(b, true));
      case "I": return make("lad_u", b => drawLadder(b, false));
      case "q": return make("fossil", drawFossilTile);
      case "z": return make("tele", drawTeleporter);
      case "J": return make("cut_tree", drawCutTree);
      case "e": return make("trash_can", drawTrashCan);
      case "a": return make("elec_bar_" + (animFrame & 1), b => drawElectricBarrier(b, animFrame & 1));
      case "j": return make("ship_deck", drawShipDeck);
      case "n": return make("ship_carp", drawShipCarpet);
      case "r": return make("ship_wall", b => drawShipWall(b, false));
      case "y": return make("ship_port", b => drawShipWall(b, true));
      case "N": return make("ug_floor", drawUndergroundFloor);
      case "Q": return make("bike_disp", drawBikeDisplay);
      case "Z": return make("hole_exit", drawHoleExit);
      case "1": return make("spin_u", b => drawSpinner(b, "up"));
      case "2": return make("spin_d", b => drawSpinner(b, "down"));
      case "3": return make("spin_l", b => drawSpinner(b, "left"));
      case "4": return make("spin_r", b => drawSpinner(b, "right"));
      case "5": return make("spin_s", b => drawSpinner(b, "stop"));
      case "6": return make("rh_flr", drawHideoutFloor);
      case "7": return make("rh_wall", drawHideoutWall);
      case "8": return make("slot_m", drawSlotMachine);
      case "9": return make("r_post", drawRocketPoster);
      case "0": return make("vend_m", drawVendingMachine);
      case "@": return make("tomb", drawTombstone);
      case "$": return make("hpad_" + (animFrame & 1), b => drawHealPad(b, animFrame & 1));
      default:  return make("grass_0", b => drawGrassBase(b, 0));
    }
  }

  const SOLID = new Set([
    "~", "T", "F", "=", "!", "?", "R", "B", "M", "H", "W", "S", "w", "&", "(", "^", "[", "]", "{", "}", ";", "\"", ")", "|", "<", ">", "-", "/", "'", "\\", "`",
    "c", "k", "Y", "#", "%", "t", "u", "v", "h", "b", "P", "V", "E", "O", "A", "o", "i", "X", "q", "J", "e", "a", "r", "y", "Q", "7", "8", "9", "0", "@"
  ]);

  function isSolid(code) { return SOLID.has(code); }
  function isGrass(code) { return code === "g" || code === "G" || code === "x"; }
  function isLedge(code) { return code === "L"; }

  // Which look a map's tiles get.
  function themeFor(mapId) {
    if (!mapId) return "default";
    if (mapId === "pewter_gym") return "gym_rock";
    if (mapId === "cerulean_gym") return "gym_water";
    if (mapId === "vermilion_gym") return "gym_electric";
    if (mapId === "celadon_gym") return "gym_grass";
    if (mapId === "fuchsia_gym") return "gym_poison";
    if (mapId === "saffron_gym") return "gym_psychic";
    if (mapId === "cinnabar_gym") return "gym_fire";
    if (mapId === "viridian_gym") return "gym_ground";
    if (mapId === "fighting_dojo") return "dojo";
    if (mapId.includes("pokecenter") || mapId.includes("center") || mapId === "indigo_plateau_lobby") return "center";
    if (mapId.includes("mart") || mapId.includes("dept")) return "mart";
    if (mapId.includes("lab") || mapId.includes("museum")) return "lab";
    if (mapId.includes("mansion")) return "mansion";
    if (mapId.includes("house") || mapId.includes("fan_club") || mapId.includes("daycare") || mapId.includes("warden") || mapId.includes("bill") || mapId.includes("fuji") || mapId.includes("copycat") || mapId.includes("bike_shop")) return "house";
    if (mapId === "route_12" || mapId === "route_13") return "route_pier";
    if (mapId === "route_14" || mapId === "route_15") return "route_coast";
    if (mapId === "route_16" || mapId === "route_17" || mapId === "route_18") return "route_cycling";
    if (mapId === "route_19" || mapId === "route_20" || mapId === "route_21") return "route_sea";
    if (/^route_(5|6|7|8|9|10|11)$/.test(mapId)) return "route_mid";
    return "default";
  }

  return { get, themeFor, isSolid, isGrass, isLedge };
})();
