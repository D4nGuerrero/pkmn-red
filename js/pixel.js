// Raw Pixel Art Renderer & Crisp 5x7 Bitmap Font Engine
window.Pixel = (function() {
  const spriteCache = new Map();

  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    return c;
  }

  // Render a string-grid pixel art definition to a cached offscreen canvas
  function renderGrid(key, rows, palette, scale = 1) {
    if (key && spriteCache.has(key)) return spriteCache.get(key);
    const h = rows.length;
    const w = rows[0].length;
    const c = makeCanvas(w * scale, h * scale);
    const ctx = c.getContext("2d");
    for (let y = 0; y < h; y++) {
      const row = rows[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === "." || ch === " ") continue;
        const col = palette[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    if (key) spriteCache.set(key, c);
    return c;
  }

  // Create a pixel buffer we can paint directly by (x, y, hexColor)
  function createBuffer(w, h) {
    const c = makeCanvas(w, h);
    const ctx = c.getContext("2d");
    return {
      canvas: c,
      ctx,
      w, h,
      px(x, y, col) {
        if (x < 0 || y < 0 || x >= w || y >= h || !col) return;
        ctx.fillStyle = col;
        ctx.fillRect(x | 0, y | 0, 1, 1);
      },
      rect(x, y, rw, rh, col) {
        if (!col) return;
        ctx.fillStyle = col;
        ctx.fillRect(x | 0, y | 0, rw | 0, rh | 0);
      },
      circle(cx, cy, r, col) {
        ctx.fillStyle = col;
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (dx * dx + dy * dy <= r * r) {
              ctx.fillRect((cx + dx) | 0, (cy + dy) | 0, 1, 1);
            }
          }
        }
      },
      ellipse(cx, cy, rx, ry, col) {
        ctx.fillStyle = col;
        for (let dy = -ry; dy <= ry; dy++) {
          for (let dx = -rx; dx <= rx; dx++) {
            if ((dx * dx) / (rx * rx + 0.01) + (dy * dy) / (ry * ry + 0.01) <= 1.0) {
              ctx.fillRect((cx + dx) | 0, (cy + dy) | 0, 1, 1);
            }
          }
        }
      },
      line(x0, y0, x1, y1, col) {
        x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
        const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
        const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
        let err = dx - dy;
        ctx.fillStyle = col;
        while (true) {
          ctx.fillRect(x0, y0, 1, 1);
          if (x0 === x1 && y0 === y1) break;
          const e2 = 2 * err;
          if (e2 > -dy) { err -= dy; x0 += sx; }
          if (e2 < dx) { err += dx; y0 += sy; }
        }
      },
      outline(outlineCol = "#141622") {
        const img = ctx.getImageData(0, 0, w, h);
        const d = img.data;
        const toDraw = [];
        const has = (x, y) => {
          if (x < 0 || y < 0 || x >= w || y >= h) return false;
          return d[(y * w + x) * 4 + 3] > 128;
        };
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (!has(x, y) && (has(x - 1, y) || has(x + 1, y) || has(x, y - 1) || has(x, y + 1))) {
              toDraw.push([x, y]);
            }
          }
        }
        ctx.fillStyle = outlineCol;
        for (const [x, y] of toDraw) ctx.fillRect(x, y, 1, 1);
      }
    };
  }

  // Crisp 5x7 raw pixel bitmap font (uppercase, lowercase mapped cleanly, digits, punctuation, é)
  const FONT = {
    "A": ["01110","10001","10001","11111","10001","10001","10001"],
    "B": ["11110","10001","10001","11110","10001","10001","11110"],
    "C": ["01110","10001","10000","10000","10000","10001","01110"],
    "D": ["11110","10001","10001","10001","10001","10001","11110"],
    "E": ["11111","10000","10000","11110","10000","10000","11111"],
    "F": ["11111","10000","10000","11110","10000","10000","10000"],
    "G": ["01110","10001","10000","10111","10001","10001","01110"],
    "H": ["10001","10001","10001","11111","10001","10001","10001"],
    "I": ["01110","00100","00100","00100","00100","00100","01110"],
    "J": ["00111","00010","00010","00010","10010","10010","01100"],
    "K": ["10001","10010","10100","11000","10100","10010","10001"],
    "L": ["10000","10000","10000","10000","10000","10000","11111"],
    "M": ["10001","11011","10101","10101","10001","10001","10001"],
    "N": ["10001","11001","10101","10011","10001","10001","10001"],
    "O": ["01110","10001","10001","10001","10001","10001","01110"],
    "P": ["11110","10001","10001","11110","10000","10000","10000"],
    "Q": ["01110","10001","10001","10001","10101","10010","01101"],
    "R": ["11110","10001","10001","11110","10100","10010","10001"],
    "S": ["01111","10000","10000","01110","00001","00001","11110"],
    "T": ["11111","00100","00100","00100","00100","00100","00100"],
    "U": ["10001","10001","10001","10001","10001","10001","01110"],
    "V": ["10001","10001","10001","10001","10001","01010","00100"],
    "W": ["10001","10001","10001","10101","10101","11011","10001"],
    "X": ["10001","10001","01010","00100","01010","10001","10001"],
    "Y": ["10001","10001","01010","00100","00100","00100","00100"],
    "Z": ["11111","00001","00010","00100","01000","10000","11111"],
    "a": ["00000","00000","01110","00001","01111","10001","01111"],
    "b": ["10000","10000","11110","10001","10001","10001","11110"],
    "c": ["00000","00000","01110","10000","10000","10001","01110"],
    "d": ["00001","00001","01111","10001","10001","10001","01111"],
    "e": ["00000","00000","01110","10001","11111","10000","01110"],
    "é": ["00010","00100","01110","10001","11111","10000","01110"],
    "f": ["00110","01001","01000","11100","01000","01000","01000"],
    "g": ["00000","00000","01111","10001","01111","00001","01110"],
    "h": ["10000","10000","11110","10001","10001","10001","10001"],
    "i": ["00100","00000","01100","00100","00100","00100","01110"],
    "j": ["00010","00000","00110","00010","00010","10010","01100"],
    "k": ["10000","10000","10010","10100","11000","10100","10010"],
    "l": ["01100","00100","00100","00100","00100","00100","01110"],
    "m": ["00000","00000","11010","10101","10101","10001","10001"],
    "n": ["00000","00000","11110","10001","10001","10001","10001"],
    "o": ["00000","00000","01110","10001","10001","10001","01110"],
    "p": ["00000","00000","11110","10001","11110","10000","10000"],
    "q": ["00000","00000","01111","10001","01111","00001","00001"],
    "r": ["00000","00000","10110","11001","10000","10000","10000"],
    "s": ["00000","00000","01111","10000","01110","00001","11110"],
    "t": ["01000","01000","11100","01000","01000","01001","00110"],
    "u": ["00000","00000","10001","10001","10001","10011","01101"],
    "v": ["00000","00000","10001","10001","10001","01010","00100"],
    "w": ["00000","00000","10001","10001","10101","10101","01010"],
    "x": ["00000","00000","10001","01010","00100","01010","10001"],
    "y": ["00000","00000","10001","10001","01111","00001","01110"],
    "z": ["00000","00000","11111","00010","00100","01000","11111"],
    "0": ["01110","10011","10101","10101","11001","10001","01110"],
    "1": ["00100","01100","00100","00100","00100","00100","01110"],
    "2": ["01110","10001","00001","00110","01000","10000","11111"],
    "3": ["11110","00001","00001","01110","00001","00001","11110"],
    "4": ["00010","00110","01010","10010","11111","00010","00010"],
    "5": ["11111","10000","11110","00001","00001","10001","01110"],
    "6": ["01110","10000","11110","10001","10001","10001","01110"],
    "7": ["11111","00001","00010","00100","01000","01000","01000"],
    "8": ["01110","10001","10001","01110","10001","10001","01110"],
    "9": ["01110","10001","10001","01111","00001","00001","01110"],
    "!": ["00100","00100","00100","00100","00100","00000","00100"],
    "?": ["01110","10001","00001","00110","00100","00000","00100"],
    ".": ["00000","00000","00000","00000","00000","01100","01100"],
    ",": ["00000","00000","00000","00000","00100","00100","01000"],
    ":": ["00000","00100","00100","00000","00100","00100","00000"],
    ";": ["00000","00100","00100","00000","00100","00100","01000"],
    "'": ["00100","00100","01000","00000","00000","00000","00000"],
    '"': ["01010","01010","00000","00000","00000","00000","00000"],
    "-": ["00000","00000","00000","11111","00000","00000","00000"],
    "+": ["00000","00100","00100","11111","00100","00100","00000"],
    "/": ["00001","00010","00010","00100","01000","01000","10000"],
    "(": ["00010","00100","01000","01000","01000","00100","00010"],
    ")": ["01000","00100","00010","00010","00010","00100","01000"],
    "¥": ["10001","01010","00100","11111","00100","11111","00100"],
    "♂": ["00111","00011","00101","01100","10010","10010","01100"],
    "♀": ["01110","10001","10001","01110","00100","01110","00100"],
    ">": ["10000","11000","11100","11110","11100","11000","10000"],
    " ": ["00000","00000","00000","00000","00000","00000","00000"],
    "#": ["01010","11111","01010","01010","11111","01010","00000"],
    "%": ["11001","11010","00010","00100","01000","01011","10011"],
    "&": ["01100","10010","10100","01000","10101","10010","01101"]
  };

  function drawText(ctx, text, x, y, color = "#1f2433", scale = 1, shadow = null) {
    const str = String(text);
    const drawPass = (ox, oy, col) => {
      ctx.fillStyle = col;
      let cx = x + ox;
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        const glyph = FONT[ch] || FONT[ch.toUpperCase()] || FONT[" "];
        for (let gy = 0; gy < 7; gy++) {
          const row = glyph[gy];
          for (let gx = 0; gx < 5; gx++) {
            if (row[gx] === "1") {
              ctx.fillRect((cx + gx * scale) | 0, (y + oy + gy * scale) | 0, scale, scale);
            }
          }
        }
        cx += 6 * scale;
      }
    };
    if (shadow) drawPass(scale, scale, shadow);
    drawPass(0, 0, color);
  }

  function measureText(text, scale = 1) {
    return String(text).length * 6 * scale;
  }

  function wrapText(text, maxChars) {
    const words = String(text).split(" ");
    const lines = [];
    let cur = "";
    for (const w of words) {
      if (!cur) cur = w;
      else if (cur.length + 1 + w.length <= maxChars) cur += " " + w;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  // GBA/FireRed-inspired ornate pixel UI panel
  function drawBox(ctx, x, y, w, h, opts = {}) {
    const bg = opts.bg || "#f7f5eb";
    const borderOuter = opts.borderOuter || "#1e2438";
    const borderMid = opts.borderMid || "#4c638c";
    const borderLight = opts.borderLight || "#9cb4d8";
    const accent = opts.accent || "#d95b5b";

    // Drop shadow
    ctx.fillStyle = "rgba(10,12,24,0.35)";
    ctx.fillRect(x + 2, y + 2, w, h);

    // Outer border (rounded 1px corners)
    ctx.fillStyle = borderOuter;
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);

    // Mid frame
    ctx.fillStyle = borderMid;
    ctx.fillRect(x + 2, y + 1, w - 4, h - 2);
    ctx.fillRect(x + 1, y + 2, w - 2, h - 4);

    // Inner bevel highlight
    ctx.fillStyle = borderLight;
    ctx.fillRect(x + 3, y + 2, w - 6, h - 4);

    // Interior fill
    ctx.fillStyle = bg;
    ctx.fillRect(x + 4, y + 3, w - 8, h - 6);

    // Corner pixel gems
    ctx.fillStyle = accent;
    ctx.fillRect(x + 2, y + 2, 2, 2);
    ctx.fillRect(x + w - 4, y + 2, 2, 2);
    ctx.fillRect(x + 2, y + h - 4, 2, 2);
    ctx.fillRect(x + w - 4, y + h - 4, 2, 2);
  }

  function drawHpBar(ctx, x, y, w, ratio) {
    const r = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = "#1c2233";
    ctx.fillRect(x, y, w, 5);
    ctx.fillStyle = "#3a4259";
    ctx.fillRect(x + 1, y + 1, w - 2, 3);
    const fillW = Math.round((w - 2) * r);
    let col = "#3cd070", hi = "#8ef2a8";
    if (r <= 0.2) { col = "#e64848"; hi = "#ff8a8a"; }
    else if (r <= 0.5) { col = "#f2be38"; hi = "#ffe27d"; }
    if (fillW > 0) {
      ctx.fillStyle = col;
      ctx.fillRect(x + 1, y + 1, fillW, 3);
      ctx.fillStyle = hi;
      ctx.fillRect(x + 1, y + 1, fillW, 1);
    }
  }

  
  const STATUS_STYLES = {
    PSN: { bg: "#963ca8", hi: "#c46ad6", sh: "#622170" },
    PAR: { bg: "#d99e1e", hi: "#ffcf52", sh: "#8f620a" },
    BRN: { bg: "#d94132", hi: "#ff7866", sh: "#8c1e16" },
    SLP: { bg: "#6c7a94", hi: "#9aa8c2", sh: "#3f495c" },
    FRZ: { bg: "#3ca6d9", hi: "#7cd4ff", sh: "#1c6791" },
  };

  function drawStatusPill(ctx, status, x, y) {
    if (!status) return;
    const st = STATUS_STYLES[status] || { bg: "#6c7a94", hi: "#9aa8c2", sh: "#3f495c" };
    const w = 24, h = 10;
    ctx.fillStyle = "#141622";
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);
    ctx.fillStyle = st.bg;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = st.hi;
    ctx.fillRect(x + 1, y + 1, w - 2, 1);
    ctx.fillStyle = st.sh;
    ctx.fillRect(x + 1, y + h - 2, w - 2, 1);
    drawText(ctx, status.slice(0, 3), x + 3, y + 2, "#ffffff", 1, "#141622");
  }

  function drawTypeBadge(ctx, type, x, y, width) {
    const t = String(type || "NORMAL").toUpperCase();
    const fallback = {
      NORMAL: "#a8a878", FIRE: "#e86430", WATER: "#4a88e0", GRASS: "#4eb048",
      ELECTRIC: "#e8be24", ICE: "#6cc8d8", FIGHTING: "#c0382e", POISON: "#9c40a8",
      GROUND: "#d4ae58", FLYING: "#8d82e0", PSYCHIC: "#e85484", BUG: "#9cb024",
      ROCK: "#b0983c", GHOST: "#6a5298", DRAGON: "#683ce8"
    };
    const base = (window.GameData && GameData.TYPE_COLORS && GameData.TYPE_COLORS[t]) || fallback[t] || "#888a96";
    const w = width || Math.max(46, t.length * 6 + 8);
    const h = 11;
    ctx.fillStyle = "#141622";
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);
    ctx.fillStyle = base;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = "rgba(255,255,255,0.32)";
    ctx.fillRect(x + 1, y + 1, w - 2, 1);
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.fillRect(x + 1, y + h - 2, w - 2, 1);
    const tw = t.length * 6;
    drawText(ctx, t, x + Math.floor((w - tw) / 2), y + 2, "#ffffff", 1, "#141622");
  }

  function drawMiniPokeball(ctx, x, y, alive = true) {
    // 7x7 crisp pixel Poké Ball
    ctx.fillStyle = "#141622";
    ctx.fillRect(x + 1, y, 5, 7);
    ctx.fillRect(x, y + 1, 7, 5);
    ctx.fillStyle = alive ? "#e0343e" : "#8891a3";
    ctx.fillRect(x + 1, y + 1, 5, 2);
    if (alive) { ctx.fillStyle = "#ff8088"; ctx.fillRect(x + 2, y + 1, 2, 1); }
    ctx.fillStyle = alive ? "#f7f5eb" : "#b8bfcc";
    ctx.fillRect(x + 1, y + 4, 5, 2);
    ctx.fillStyle = "#141622";
    ctx.fillRect(x + 1, y + 3, 5, 1);
    ctx.fillStyle = alive ? "#ffffff" : "#d0d5e0";
    ctx.fillRect(x + 3, y + 3, 1, 1);
  }

  function drawExpBar(ctx, x, y, w, ratio) {
    const r = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = "#141622";
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = "#29324a";
    ctx.fillRect(x + 1, y + 1, w - 2, 2);
    const fw = Math.round((w - 2) * r);
    if (fw > 0) {
      ctx.fillStyle = "#3ba8f0";
      ctx.fillRect(x + 1, y + 1, fw, 2);
      ctx.fillStyle = "#8ce0ff";
      ctx.fillRect(x + 1, y + 1, fw, 1);
    }
  }

  return { makeCanvas, renderGrid, createBuffer, drawText, measureText, wrapText, drawBox, drawHpBar, drawStatusPill, drawTypeBadge, drawMiniPokeball, drawExpBar };
})();
