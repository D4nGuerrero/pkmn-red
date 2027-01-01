// Optional dialog style: big words that animate in one by one, like a lyric video.
// Words are drawn on a full-resolution layer above the 320x240 game canvas, so they
// move smoothly while keeping the game's own pixel lettering. Coordinates are game pixels.
window.LyricText = (function () {
  const game = document.getElementById("game");
  const canvas = document.createElement("canvas");
  canvas.id = "lyric-layer";
  canvas.hidden = true;
  canvas.setAttribute("aria-hidden", "true");
  game.after(canvas);
  const ctx = canvas.getContext("2d");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  const IN = 0.42;        // seconds for a word to arrive
  const OUT = 0.24;       // seconds for a finished line to float away
  const STAGGER = 0.035;  // gap between words when the rest is skipped in at once
  const SCALES = [3, 2.5, 2, 1.75, 1.5, 1.25, 1];
  const WHITE = "#ffffff", NOW = "#ffe066", NAME = "#8fe3ff", LOUD = "#ff9d8a";

  let line = null;      // the words being sung
  let leaving = [];     // earlier lines on their way out
  let shownNow = false;
  let scrim = 0;
  let scrimTop = 104;
  let last = 0;
  const art = new Map();

  const clamp = (n) => Math.max(0, Math.min(1, n));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const spring = (t) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);

  // One word at 1x in the game font, with a dark outline so it reads over any scene.
  function wordArt(text, color) {
    const key = color + text;
    let c = art.get(key);
    if (c) return c;
    if (art.size > 300) art.clear();
    c = document.createElement("canvas");
    c.width = text.length * 6 + 1;
    c.height = 10;
    const g = c.getContext("2d");
    for (const [x, y] of [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2], [1, 3], [2, 3]])
      Pixel.drawText(g, text, x, y, "#12162a", 1);
    Pixel.drawText(g, text, 1, 1, color, 1);
    art.set(key, c);
    return c;
  }

  // The largest size that holds the whole message, so nothing scrolls away unread.
  function layout(text, area) {
    let rows, scale;
    for (scale of SCALES) {
      const room = Math.floor(area.w / (6 * scale));
      rows = Pixel.wrapText(text, room);
      if (rows.length * 10 * scale <= area.h && rows.every((r) => r.length <= room)) break;
    }
    const words = [];
    const lineH = 10 * scale;
    const top = area.y + (area.h - rows.length * lineH) * (area.bottom ? 1 : 0.5);
    let at = 0;
    rows.forEach((row, r) => {
      let x = area.x + (area.w - row.length * 6 * scale) / 2;
      for (const word of row.split(" ")) {
        if (word) {
          at = text.indexOf(word, at);
          const plain = word.replace(/[^A-Za-zé]/g, "");
          words.push({
            text: word,
            from: at,
            x: x + (word.length * 6 * scale) / 2,
            y: top + (r + 0.5) * lineH,
            row: r,
            loud: /!/.test(word),
            hush: /^\.\.|\.\.\.$/.test(word),
            name: plain.length > 2 && plain.replace(/é/g, "E") === plain.replace(/é/g, "E").toUpperCase(),
            born: 0,
          });
          at += word.length;
        }
        x += (word.length + 1) * 6 * scale;
      }
    });
    return { text, scale, words, area };
  }

  // Call every frame a message is up. `chars` is how much of it has been revealed.
  function show(text, chars, area, waiting) {
    const now = performance.now() / 1000;
    shownNow = true;
    const moved = line && (line.area.h !== area.h || line.area.y !== area.y);
    if (!line || line.text !== text || chars < line.chars) {
      if (line) leaving.push({ ...line, left: now });
      line = layout(text, area);
    } else if (moved) {
      // A YES/NO box appeared: refit, but don't replay the words.
      const old = line.words;
      line = layout(text, area);
      line.words.forEach((w, i) => { w.born = old[i].born; });
    }
    line.chars = chars;
    line.waiting = waiting;
    let due = now;
    for (const w of line.words) {
      if (w.born || chars <= w.from) continue;
      w.born = due;
      due += STAGGER;
    }
  }

  function drawWord(w, i, set, now, exit) {
    const age = now - w.born;
    if (!w.born || age <= 0) return;
    const t = clamp(age / IN);
    const still = calm.matches;
    const scale = set.scale;
    let dx = 0, dy = 0, turn = 0, size = 1, alpha = clamp(t * 3);
    if (!still) {
      const rest = 1 - easeOut(t);
      // Each row arrives its own way, so a long speech doesn't feel mechanical.
      if (w.hush) { dy = rest * 5; alpha = t; }
      else if (w.loud) { size = 1 + rest * 1.1; }
      else {
        size = Math.max(0.05, 0.45 + 0.55 * spring(t));
        if (w.row % 3 === 0) { dy = rest * 16; turn = rest * (i % 2 ? 0.28 : -0.28); }
        else if (w.row % 3 === 1) { dx = rest * (i % 2 ? 26 : -26); }
        else { dy = rest * -14; turn = rest * (i % 2 ? -0.2 : 0.2); }
      }
      // Settled words keep swaying together in a slow wave.
      const ease = clamp((age - IN) / 0.5);
      dy += Math.sin(now * 2.6 - w.x * 0.022) * 0.55 * scale * ease;
      turn += Math.sin(now * 1.7 + i * 0.9) * 0.012 * ease;
      if (w.loud && age < 0.75) dx += Math.sin(age * 70) * 1.6 * (1 - age / 0.75);
    }
    if (exit) {
      alpha *= 1 - exit;
      if (!still) { dy -= easeOut(exit) * 14; size *= 1 + exit * 0.12; }
    }
    const base = w.loud ? LOUD : w.name ? NAME : WHITE;
    const glow = clamp(1 - (age - 0.16) / 0.4); // the word being sung, then back to its own colour
    if (!still) size *= 1 + 0.1 * glow * t;

    const c = wordArt(w.text, base);
    ctx.save();
    ctx.translate(w.x + dx, w.y + dy);
    ctx.rotate(turn);
    ctx.scale(scale * size, scale * size);
    ctx.globalAlpha *= alpha;
    ctx.drawImage(c, -c.width / 2, -c.height / 2);
    if (glow > 0) {
      ctx.globalAlpha *= glow;
      ctx.drawImage(wordArt(w.text, NOW), -c.width / 2, -c.height / 2);
    }
    ctx.restore();
  }

  function fit() {
    const w = game.clientWidth, h = game.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    const place = {
      left: game.offsetLeft + game.clientLeft + "px",
      top: game.offsetTop + game.clientTop + "px",
      width: w + "px",
      height: h + "px",
    };
    for (const k in place) if (canvas.style[k] !== place[k]) canvas.style[k] = place[k];
  }

  // Call once at the end of every frame. `dim` is how visible the scene is (fades, wipes).
  function finish(dim) {
    const now = performance.now() / 1000;
    const dt = Math.min(0.05, now - last);
    last = now;
    if (!shownNow && line) { leaving.push({ ...line, left: now }); line = null; }
    shownNow = false;
    leaving = leaving.filter((l) => now - l.left < OUT);
    const wantScrim = line && line.area.scrim ? 1 : 0;
    scrim += Math.max(-dt * 5, Math.min(dt * 5, wantScrim - scrim));
    if (!line && !leaving.length && scrim <= 0) {
      canvas.hidden = true;
      return;
    }
    canvas.hidden = false;
    fit();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(canvas.width / 320, 0, 0, canvas.height / 240, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = clamp(dim);
    if (scrim > 0) {
      // Starts just under a YES/NO box when one is open, so the box isn't darkened.
      if (wantScrim) scrimTop = line.area.y > 160 ? 172 : 104;
      const g = ctx.createLinearGradient(0, scrimTop, 0, 240);
      g.addColorStop(0, "rgba(10,12,28,0)");
      g.addColorStop(scrimTop > 104 ? 0.1 : 0.45, `rgba(10,12,28,${0.55 * scrim})`);
      g.addColorStop(1, `rgba(10,12,28,${0.86 * scrim})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, scrimTop, 320, 240 - scrimTop);
    }
    for (const l of leaving) l.words.forEach((w, i) => drawWord(w, i, l, now, clamp((now - l.left) / OUT)));
    if (!line) return;
    line.words.forEach((w, i) => drawWord(w, i, line, now, 0));
    if (line.waiting) {
      const c = wordArt(">", NOW);
      const bob = calm.matches ? 0 : Math.sin(now * 6) * 1.5;
      ctx.save();
      ctx.translate(308, 231 + bob);
      ctx.rotate(Math.PI / 2);
      ctx.scale(1.5, 1.5);
      ctx.drawImage(c, -c.width / 2, -c.height / 2);
      ctx.restore();
    }
  }

  return { show, finish };
})();
