// Hand-drawn Pokémon: big, smooth PNGs shown inside a pixel game.
//
// The game paints on a 320x240 canvas, which would crush a 640x640 drawing into blocks. So when
// something paints a drawing, the picture so far moves to a full-resolution layer on top, the
// drawing goes on that layer at full detail, and the game carries on over it. Whatever is painted
// later (attacks, HP boxes, fades) still covers the drawing, and everything else stays pixel-exact.
window.Drawings = (function () {
  const game = document.getElementById("game");
  const low = game.getContext("2d");
  const paint = low.drawImage;
  const layer = document.createElement("canvas");
  layer.id = "drawing-layer";
  layer.hidden = true;
  layer.setAttribute("aria-hidden", "true");
  game.after(layer);
  const high = layer.getContext("2d");
  let used = false; // a drawing was painted in this frame

  // Line a layer up with the game screen, one canvas pixel per screen pixel.
  function fit(canvas) {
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

  // Move what the game has painted so far onto the layer.
  function lift() {
    high.setTransform(1, 0, 0, 1, 0, 0);
    high.globalAlpha = 1;
    high.imageSmoothingEnabled = false;
    high.drawImage(game, 0, 0, layer.width, layer.height);
    low.save();
    low.setTransform(1, 0, 0, 1, 0, 0);
    low.clearRect(0, 0, game.width, game.height);
    low.restore();
  }

  function begin() { used = false; }

  low.drawImage = function (image, x, y, w, h, ...rest) {
    if (!image.drawing || h === undefined || rest.length) return paint.call(low, image, x, y, ...(w === undefined ? [] : [w, h, ...rest]));
    if (!used) {
      fit(layer);
      high.setTransform(1, 0, 0, 1, 0, 0);
      high.clearRect(0, 0, layer.width, layer.height);
      used = true;
    }
    lift();
    const at = low.getTransform();
    const sx = layer.width / game.width, sy = layer.height / game.height;
    high.setTransform(at.a * sx, at.b * sy, at.c * sx, at.d * sy, at.e * sx, at.f * sy);
    high.globalAlpha = low.globalAlpha;
    high.imageSmoothingEnabled = true;
    high.imageSmoothingQuality = "high";
    high.drawImage(sized(image, w * sx), x, y, w, h);
  };

  // Call once the frame is painted.
  function finish() {
    if (used) lift();
    layer.hidden = !used;
  }

  // Shrinking a lot in one go looks gritty, so halve it until it is close to the wanted size.
  function sized(image, width) {
    while (image.width / 2 >= width) {
      if (!image.half) {
        const c = document.createElement("canvas");
        c.width = image.width >> 1;
        c.height = image.height >> 1;
        const g = c.getContext("2d");
        g.imageSmoothingQuality = "high";
        g.drawImage(image, 0, 0, c.width, c.height);
        image.half = c;
      }
      image = image.half;
    }
    return image;
  }

  // Cut out the white paper around a drawing. Only white that touches the edge of the picture
  // goes, so eyes, teeth and white bellies inside a closed outline stay.
  function cutOut(image) {
    const c = document.createElement("canvas");
    const w = c.width = image.width, h = c.height = image.height;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(image, 0, 0);
    c.drawing = true;
    let picture;
    try { picture = g.getImageData(0, 0, w, h); } catch (_) { return c; } // opened as a local file
    const px = picture.data;
    const gone = new Uint8Array(w * h);
    const todo = [];
    const visit = (i) => {
      const p = i * 4;
      if (gone[i] || (px[p + 3] > 16 && Math.min(px[p], px[p + 1], px[p + 2]) < 232)) return;
      gone[i] = 1;
      todo.push(i);
    };
    for (let x = 0; x < w; x++) { visit(x); visit((h - 1) * w + x); }
    for (let y = 0; y < h; y++) { visit(y * w); visit(y * w + w - 1); }
    while (todo.length) {
      const i = todo.pop(), x = i % w;
      if (x > 0) visit(i - 1);
      if (x < w - 1) visit(i + 1);
      if (i >= w) visit(i - w);
      if (i < w * (h - 1)) visit(i + w);
    }
    // Grey pixels where the outline meets the paper: see-through ink instead of a pale halo.
    for (let pass = 0; pass < 2; pass++) {
      const edge = [];
      for (let i = 0; i < w * h; i++) {
        if (gone[i]) continue;
        const x = i % w;
        if (!((x > 0 && gone[i - 1]) || (x < w - 1 && gone[i + 1]) || gone[i - w] || gone[i + w])) continue;
        const p = i * 4, hi = Math.max(px[p], px[p + 1], px[p + 2]), lo = Math.min(px[p], px[p + 1], px[p + 2]);
        if (lo > 24 && hi - lo < 28) edge.push(i);
      }
      for (const i of edge) {
        const p = i * 4;
        px[p + 3] = Math.round(px[p + 3] * (1 - Math.min(px[p], px[p + 1], px[p + 2]) / 255));
        px[p] = px[p + 1] = px[p + 2] = 0;
        gone[i] = 1;
      }
    }
    for (let i = 0; i < w * h; i++) if (gone[i] && px[i * 4] + px[i * 4 + 1] + px[i * 4 + 2] > 0) px[i * 4 + 3] = 0;
    g.putImageData(picture, 0, 0);
    return c;
  }

  return { begin, finish, fit, cutOut };
})();
