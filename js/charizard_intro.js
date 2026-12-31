// The foreground uses LCD pixel coordinates, with room to paint past the bezel.
window.CharizardIntro = (function () {
  const canvas = document.getElementById("intro-effects");
  const ink = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 4.65;
  const roar = 1.03;
  const breath = 1.98;
  const retreat = 3.55;
  const outline = "#271b2d";
  const orange = "#ef812d";
  const light = "#ffb64f";
  const shadow = "#b64924";
  const cream = "#fff2c8";
  const clamp = value => Math.min(1, Math.max(0, value));
  function ease(value) {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  }

  // Cache the hand-drawn contours. Only the joints and the fire move.
  const paths = new Map();
  function paint(color, contour, edge = null, thickness = 2) {
    if (!paths.has(contour)) paths.set(contour, new Path2D(contour));
    const path = paths.get(contour);
    ink.fillStyle = color;
    ink.fill(path);
    if (edge) {
      ink.lineWidth = thickness;
      ink.strokeStyle = edge;
      ink.stroke(path);
    }
  }

  function glow(ctx, x, y, radius, color) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "rgba(255,94,14,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  }

  function wing(x, y, side, flap, spread) {
    ink.save();
    ink.translate(x, y);
    ink.scale(side * (0.55 + spread * 0.45), side > 0 ? 1.1 : 0.91);
    ink.rotate(flap + (side > 0 ? 0.07 : -0.22));
    // Curved leading spar, three membranes and a hooked thumb.
    paint(orange, "M-9 8 Q37 -34 49 -106 L58 -151 Q63 -165 66 -185 L74 -160 Q145 -154 193 -65 Q164 -78 151 -66 Q139 -56 132 -15 Q108 -34 89 -20 Q74 -11 68 10 Q42 -13 4 22 Z", outline, 3);
    paint("#123955", "M10 4 Q58 -54 66 -151 Q146 -142 184 -74 Q142 -92 130 -22 Q87 -50 66 2 Q47 -13 10 4Z", outline);
    paint("#247c8c", "M68 -145 Q78 -85 66 -6 Q46 -17 18 -2 Q49 -38 68 -145 M72 -146 Q107 -106 127 -29 Q93 -47 72 -11 Q83 -80 72 -146 M77 -146 Q138 -132 177 -79 Q142 -87 132 -36 Q119 -103 77 -146");
    paint("#50b9bb", "M75 -143 Q105 -117 119 -69 Q101 -91 83 -85 Z M83 -144 Q131 -128 160 -96 Q132 -111 122 -84 Q107 -121 83 -144 M64 -119 L64 -69 Q57 -71 46 -55 Z");
    paint("#90d9cc", "M77 -147 Q125 -139 149 -110 Q114 -134 93 -131 Z M62 -98 L58 -80 L54 -77 Z");
    paint(light, "M-3 5 Q46 -45 61 -151 L67 -171 Q69 -157 65 -149 Q46 -39 6 5 Z M74 -157 Q139 -145 167 -108 Q127 -145 72 -151 Z");
    paint(cream, "M61 -158 L66 -185 L74 -160 L69 -163 Z", outline, 1.6);
    ink.restore();
  }

  function arm(x, y, side, reach) {
    ink.save();
    ink.translate(x, y);
    ink.scale(side, 1);
    ink.rotate(side > 0 ? -0.45 + reach * 0.11 : 0.25 - reach * 0.17);
    paint(orange, "M-12 -16 Q11 -31 31 -6 L43 7 Q58 5 68 20 L74 35 L64 47 L52 40 L46 26 Q25 23 15 14 L-4 16 Z", outline, 2.6);
    paint(shadow, "M-2 3 Q14 -12 25 4 L41 17 Q56 14 61 32 L65 43 L53 38 L47 24 Q28 24 13 12 L-6 14 Z");
    paint(light, "M2 -17 Q13 -22 30 -3 Q13 -12 8 -9 Z M44 10 Q56 7 64 20 L55 17 Z");
    ink.translate(63, 36);
    ink.rotate(0.3 - reach * 0.32);
    paint(orange, "M-10 -5 Q-4 -16 10 -7 L18 1 L16 10 L8 10 L4 15 L-6 12 L-13 14 L-19 5 Z", outline);
    paint(shadow, "M-17 6 L-7 1 L-3 6 L4 2 L9 7 L15 4 L15 10 L7 9 L2 14 L-6 11 L-13 13 Z");
    paint(cream, "M-19 5 Q-27 10 -23 21 L-12 11 L-13 6 Z M-6 9 Q-10 18 -2 23 L3 12 L0 8 Z M9 8 L17 4 Q23 11 17 18 Z", outline);
    ink.restore();
  }

  function tail(time) {
    paint(orange, "M149 218 Q286 266 310 128 L321 128 Q323 233 238 264 L151 281 Z", outline, 3);
    paint(shadow, "M177 252 Q298 262 319 148 Q309 244 222 264 Z");
    paint(light, "M244 232 Q301 202 311 144 Q308 189 269 224 Z");
    ink.save();
    ink.translate(315, 129);
    ink.rotate(Math.sin(time * 10) * 0.11);
    ink.scale(1, 1 + Math.sin(time * 19) * 0.08);
    glow(ink, 0, -24, 54, "#ff8e32");
    paint("#d5311c", "M-3 6 Q-34 -4 -21 -37 L-16 -26 Q-18 -45 -8 -60 L-7 -46 Q5 -63 -1 -77 Q23 -55 13 -29 L20 -39 Q36 -6 5 6 Z", "#7b2822");
    paint("#ff991c", "M-3 2 Q-25 -6 -19 -26 Q-16 -18 -11 -19 Q-12 -34 2 -58 Q12 -39 8 -19 L17 -28 Q22 -5 3 3Z");
    paint("#ffec66", "M0 0 Q-15 -9 -5 -24 L-2 -16 L4 -36 Q16 -8 0 0Z");
    ink.restore();
  }

  function head(jaw) {
    // The lower jaw hinges behind the cheek. Local origin is the jaw joint.
    ink.save();
    ink.scale(1, 0.26 + jaw * 0.74);
    paint("#541c36", "M-8 -12 L48 -8 L42 6 L49 39 Q24 54 12 28 L-6 9 Z", outline);
    paint("#9c2f46", "M1 -3 L27 -7 Q16 1 19 11 Q26 18 30 36 L15 26 Z");
    paint("#f16a75", "M13 19 Q27 8 46 35 Q33 46 21 34 Z", "#621d32");
    paint("#ffb7a9", "M19 18 Q27 14 37 28 L26 23 Z");
    paint(orange, "M-12 -3 Q0 -5 10 14 Q23 41 41 35 L50 31 Q59 34 51 41 Q22 60 6 24 Z", outline, 2.6);
    paint("#ffda8c", "M10 25 Q27 48 52 36 Q28 58 10 25");
    paint(cream, "M17 29 L17 18 L24 34 Z M39 36 L44 26 L46 33 Z", outline, 1.5);
    ink.restore();

    // Horns, brow, snout and cheek.
    paint(orange, "M-19 -35 L-39 -69 L-4 -49 Q8 -52 18 -46 L17 -68 L32 -43 Q46 -39 48 -28 L55 -24 Q67 -29 68 -20 L62 -9 L56 -4 L33 -6 Q21 -4 14 -1 L-3 0 L-8 12 L-17 8 L-34 -16 Z", outline, 2.8);
    paint(shadow, "M-37 -67 L-5 -42 L-20 -34 Z M21 -60 L30 -42 L22 -45 Z M-30 -15 L-13 -24 L-5 -14 L7 -10 L22 -12 L33 -8 L54 -8 L62 -13 L56 -5 L32 -7 L13 -2 L-4 -1 L-9 10 L-16 6 Z");
    paint(light, "M-29 -59 L-4 -47 Q12 -52 26 -42 L13 -42 L-7 -39 Z M19 -62 L24 -50 L21 -49 Z M27 -29 L34 -36 L44 -30 L44 -23 L40 -19 Z M44 -16 L55 -23 Q65 -27 65 -20 L56 -19 Z");
    paint("#fff9dd", "M-15 -32 Q-3 -26 18 -21 L18 -15 Q-5 -10 -15 -32 Z M36 -24 L44 -32 L46 -23 L41 -19 Z", outline, 2.2);
    paint("#1d3543", "M4 -24 L13 -21 L14 -15 L7 -15 Z M41 -27 L44 -30 L44 -23 L41 -22 Z");
    paint("#5ec6d9", "M6 -22 L9 -21 L10 -16 L7 -16 Z");
    paint("#fff", "M11 -21 h2 v2 h-2 Z M42 -26 h2 v2 h-2 Z");
    paint("#8e361e", "M-21 -38 L-8 -37 L20 -23 L18 -20 L-13 -31 Z M29 -30 L36 -20 L34 -17 Z");
    paint(light, "M-20 -40 L-7 -39 L10 -30 L-8 -35 Z M-22 -20 L-10 -17 L-14 -13 Z");
    paint(outline, "M45 -14 L50 -17 L49 -13 Z M59 -19 L62 -20 L61 -16 Z");
    paint(cream, "M2 -1 L11 -2 L9 9 Z M31 -6 L39 -6 L34 3 Z M48 -5 L57 -5 L50 7 Z", outline, 1.6);
  }

  function fireJet(time, power) {
    // Advect three nested tongues away from the mouth. The trailing end
    // detaches from the jaw as the last burst travels offscreen.
    const start = clamp((time - 3.03) / 0.45);
    const end = clamp((time - breath) / 0.39);
    if (end <= start) return;
    ink.save();
    ink.translate(30, 14);
    ink.rotate(0.49 + 0.1 * Math.sin(time * 6));
    glow(ink, 40, 0, 95, 'rgba(255,123,27,' + power * 0.68 + ')');
    ink.globalAlpha = 1 - start;
    const colors = ["#bc3020", "#fa5113", "#ff9a0b", "#ffe455", "#fff7c0"];
    for (let layer = 0; layer < colors.length; layer++) {
      ink.fillStyle = colors[layer];
      ink.beginPath();
      for (const side of [-1, 1]) {
        for (let i = 0; i <= 80; i++) {
          const p = start + (end - start) * (side < 0 ? i : 80 - i) / 80;
          const wave = p * 28 - time * 24;
          const curl = 0.73 + 0.24 * Math.sin(wave + side + layer) + 0.12 * Math.sin(2.4 * wave - side);
          const radius = (8 + p * 99) * (1 - layer * 0.19) * curl * Math.min(1, (end - p) * 14);
          const center = p * (19 * Math.sin(p * 13 - time * 10) - 20 * p);
          ink.lineTo(p * (287 - layer * 21), center + side * radius);
        }
      }
      ink.fill();
    }
    for (let i = 0; i < 80; i++) {
      const p = (time * 1.45 + i * 0.618) % 1;
      if (p < start || p > end) continue;
      const y = (i % 2 ? 1 : -1) * (5 + p * (45 + i % 17 * 6)) - p * p * 51;
      ink.fillStyle = i % 3 === 0 ? "#ff6518" : "#ffec7e";
      ink.fillRect(Math.round(p * 240), Math.round(y), 3 + i % 8, 1 + i % 3);
    }
    ink.restore();
  }

  function drawDragon(time, advance, strength) {
    const flap = Math.sin(time * 6) * 0.12 * strength + (1 - advance) * 0.52;
    const cry = ease((time - 0.88) / 0.22) * (1 - ease((time - 1.42) / 0.38));
    const blast = ease((time - 1.76) / 0.24) * (1 - ease((time - 3.08) / 0.34));
    const lean = strength * (blast * 5 - cry * 11);
    // Fiery backlight and drifting embers around the dragon
    ink.save();
    if (blast > 0.02) {
      glow(ink, 188, 172, 205, 'rgba(255,116,22,' + (blast * 0.3).toFixed(2) + ')');
      for (let i = 0; i < 34; i++) {
        const p = (time * (0.22 + (i % 5) * 0.045) + i * 0.173) % 1;
        const x = 36 + ((i * 41) % 270) + Math.sin(time * 2.2 + i) * 10;
        const y = 228 - p * 178 + ((i * 19) % 54);
        ink.globalAlpha = Math.sin(p * Math.PI) * blast * 0.75;
        ink.fillStyle = i % 3 === 0 ? '#fff3a8' : i % 3 === 1 ? '#ffb347' : '#ff7a1a';
        ink.fillRect(Math.round(x), Math.round(y), 2 + (i % 3), 2 + (i % 2));
      }
    }
    ink.restore();
    wing(166, 141, 1, flap, advance);
    wing(124, 144, -1, flap, advance);

    // The torso stays behind the lower edge of the LCD. Both hands clear it.
    ink.save();
    ink.beginPath();
    ink.rect(-30, 0, 400, 240);
    ink.clip();
    tail(time);
    paint(orange, "M94 261 Q82 211 91 172 Q87 137 132 115 Q155 97 184 124 Q211 151 204 181 L163 211 Q193 229 197 260 Z", outline, 3);
    paint(shadow, "M93 181 Q97 132 135 118 L109 168 L115 191 Q110 216 126 259 H91 Z M150 146 Q202 153 200 179 L168 203 L157 198 Z");
    paint(light, "M111 138 Q150 90 177 125 Q153 111 133 132 Z M95 193 L106 207 L96 245 Z");
    paint("#f6cb7b", "M117 261 Q104 203 136 193 Q157 182 169 211 Q183 246 197 261 Z", "#733423");
    paint(cream, "M121 251 Q110 207 136 197 Q149 190 157 206 Q130 196 121 251");
    ink.restore();
    arm(188, 142, 1, advance);
    arm(101, 163 + 26 * advance, -1, advance);
    ink.save();
    ink.translate(166 + lean, 189 + lean * 0.8 + Math.sin(time * 5) * 2 * strength);
    ink.rotate((-0.22 * cry + 0.085 * blast) * strength);
    head(Math.max(cry, blast, 0.11));
    fireJet(time, blast);
    ink.restore();
  }

  function drawSky(ctx, time, advance) {
    ctx.fillStyle = "#28152e";
    ctx.fillRect(0, 0, 320, 240);
    glow(ctx, 156, 154, 220, "#ffbf64");
    ctx.save();
    ctx.translate(160, 155);
    for (let i = 0; i < 44; i++) {
      ctx.rotate(Math.PI / 22);
      const distance = (i * 41 + time * 96) % 205;
      ctx.fillStyle = i % 3 === 0 ? "#ffd77e" : "#ed8455";
      ctx.globalAlpha = Math.sin(distance / 205 * Math.PI) * 0.65;
      ctx.fillRect(distance, 0, 2 + (1 - advance) * 22, i % 3 === 0 ? 2 : 1);
    }
    ctx.restore();
    ctx.fillStyle = "#fff";
    ctx.globalAlpha = 1 - ease(time / 0.68);
    ctx.fillRect(0, 0, 320, 240);
    ctx.globalAlpha = 1;
  }

  function draw(ctx, time) {
    const advance = ease((time - 0.18) / 0.89) * (1 - ease((time - retreat) / 0.91));
    const strength = reducedMotion.matches ? 0 : 1;
    const screen = ctx.canvas.getBoundingClientRect();
    const unit = screen.width / 320;
    canvas.hidden = false;
    canvas.style.left = (screen.left - 110 * unit) + "px";
    canvas.style.top = (screen.top - 100 * unit) + "px";
    canvas.style.width = (canvas.width * unit) + "px";
    canvas.style.height = (canvas.height * unit) + "px";
    ink.clearRect(0, 0, canvas.width, canvas.height);

    drawSky(ctx, time, advance);
    ink.save();
    ink.translate(110, 100);
    // Until it crosses the glass, the LCD masks the whole figure.
    const clearance = 110 * ease((advance - 0.35) / 0.5);
    ink.beginPath();
    ink.rect(-clearance, -clearance, 320 + clearance * 2, 240 + clearance * 3);
    ink.clip();
    ink.lineJoin = "round";
    ink.globalAlpha = ease(time / 0.23) * (1 - ease((time - 4.21) / 0.4));
    const scale = 1 - (1 - advance) * (strength ? 0.72 : 0.18);
    ink.translate(160, 240);
    ink.scale(scale, scale);
    ink.translate(-160, -240);
    drawDragon(time, advance, strength);
    ink.restore();
  }

  function update(time, speed) {
    GameAudio.playIntroSound(time - roar, breath - roar, retreat - roar, speed);
  }

  function hide() {
    canvas.hidden = true;
    GameAudio.stopIntroSound();
  }

  return { duration, draw, update, hide };
})();
