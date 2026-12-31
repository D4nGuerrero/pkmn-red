// Installed app: the home screen icon grows into the console, Charizard fills the little screen
// with fire, the screen switches off like an old TV, and then the normal intro starts.
// The still picture before this comes from css/launch.css. Add ?launch to the address to test.
window.Launch = (function () {
  const root = document.documentElement;
  const layer = document.getElementById("launch");
  const part = (name) => layer.querySelector(".lc-" + name);

  // Milliseconds
  const GROW = 190, REVEAL = 640, LAND = 750, CLEAR = 900, LIGHT = 940;
  const FIRE = 820, OFF = 1270, END = 1540;

  const clamp = (v) => Math.min(1, Math.max(0, v));
  const span = (t, from, to) => clamp((t - from) / (to - from));
  const mix = (a, b, p) => a + (b - a) * p;
  const smooth = (p) => p * p * (3 - 2 * p);
  const glide = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(2 - 2 * p, 3) / 2);
  // The buttons go slightly too far at the end and settle, as if snapping into place
  const snap = (p) => glide(p) + 0.05 * Math.sin(Math.PI * span(p, 0.65, 1));

  const box = (x, y, w, h) => ({ x, y, w, h });
  function boxOf(el) {
    const r = el.getBoundingClientRect();
    return r.width ? box(r.left, r.top, r.width, r.height) : null;
  }

  // A button keeps its shape: same centre as the real one, scaled evenly to its size.
  // `size` is how much of the real one's width the picture should take up.
  function buttonBox(from, selector, size) {
    const el = document.querySelector(selector);
    const real = el && boxOf(el);
    if (!real) return null;
    const w = el.offsetWidth * size, h = (w * from.h) / from.w;
    return box(real.x + (real.w - w) / 2, real.y + (real.h - h) / 2, w, h);
  }

  let scene;
  function measure() {
    const u = layer.querySelector(".lc-shell").offsetWidth / 444;
    const cx = layer.clientWidth / 2, cy = layer.clientHeight / 2;
    const start = (name) => {
      const css = getComputedStyle(part(name));
      const v = (key) => Number(css.getPropertyValue(key));
      return box(cx + (v("--x") - 256) * u, cy + (v("--y") - 256) * u, v("--w") * u, v("--h") * u);
    };
    const framed = root.classList.contains("gb-active");
    const shell = document.getElementById(framed ? "gb-shell" : "stage");
    const lcd = document.getElementById("game");
    const css = getComputedStyle(shell);
    const edge = parseFloat(getComputedStyle(lcd).borderLeftWidth) || 0;
    const screen = boxOf(lcd);
    const item = (name, to, delay = 0) => {
      const from = start(name);
      return { el: part(name), from, to: typeof to === "function" ? to(from) : to, delay };
    };
    scene = {
      cx, cy,
      shell: item("shell", boxOf(shell)),
      look: css.background,
      radii: [css.borderTopLeftRadius, css.borderTopRightRadius, css.borderBottomRightRadius, css.borderBottomLeftRadius]
        .map((r) => parseFloat(r) || 0),
      parts: [
        item("bezel", boxOf(document.getElementById("stage"))),
        item("screen", box(screen.x + edge, screen.y + edge, screen.w - 2 * edge, screen.h - 2 * edge)),
        item("dpad", (f) => buttonBox(f, "#gb-dpad", 0.9), 20),
        item("b", (f) => buttonBox(f, '.gb-btn-ab[data-gb-code="KeyX"]', 1.1), 50),
        item("a", (f) => buttonBox(f, '.gb-btn-ab[data-gb-code="KeyZ"]', 1.1), 80),
        item("select", (f) => buttonBox(f, ".gb-select-wrap .gb-btn-pill", 1.12), 60),
        item("start", (f) => buttonBox(f, ".gb-start-wrap .gb-btn-pill", 1.12), 90),
      ],
    };
  }

  // The icon gathers itself for the jump: wide and low, around its centre
  function squash(b, s) {
    const sx = 1 + 0.05 * s, sy = 1 - 0.07 * s;
    return box(scene.cx + (b.x - scene.cx) * sx, scene.cy + (b.y - scene.cy) * sy, b.w * sx, b.h * sy);
  }

  const between = (a, b, p) => box(mix(a.x, b.x, p), mix(a.y, b.y, p), mix(a.w, b.w, p), mix(a.h, b.h, p));

  function place(el, from, now) {
    el.style.transform =
      `translate(${now.x - from.x}px, ${now.y - from.y}px) scale(${now.w / from.w}, ${now.h / from.h})`;
  }

  function draw(t) {
    const s = Math.sin(Math.PI * span(t, 0, GROW));
    const grown = span(t, GROW, LAND);
    const p = glide(grown);
    const fade = 1 - span(t, REVEAL, CLEAR);
    root.classList.toggle("launch-landed", t >= REVEAL);
    root.classList.toggle("launch-lit", t >= LIGHT);

    part("back").style.opacity = 1 - smooth(span(grown, 0.4, 1));

    // The plain purple case comes up through the lilac one while both grow
    const shell = between(squash(scene.shell.from, s), scene.shell.to, p);
    place(scene.shell.el, scene.shell.from, shell);
    scene.shell.el.style.opacity = 1 - smooth(span(grown, 0.35, 0.9));
    const body = part("body");
    body.style.background = scene.look;
    body.style.left = shell.x + "px";
    body.style.top = shell.y + "px";
    body.style.width = shell.w + "px";
    body.style.height = shell.h + "px";
    body.style.borderRadius = scene.radii.map((r) => mix(shell.w * 0.4, r, p) + "px").join(" ");
    body.style.opacity = smooth(span(grown, 0.2, 0.5)) * fade;

    for (const { el, from, to, delay } of scene.parts) {
      const screen = el === part("screen");
      if (to) {
        const go = span(t, GROW + delay, LAND);
        place(el, from, between(squash(from, s), to, delay ? snap(go) : p));
        el.style.opacity = screen ? 1 : fade;
      } else {
        // No such button in this layout: it goes away with the lilac case
        const inShell = scene.shell.from;
        place(el, from, box(
          shell.x + ((from.x - inShell.x) * shell.w) / inShell.w,
          shell.y + ((from.y - inShell.y) * shell.h) / inShell.h,
          (from.w * shell.w) / inShell.w, (from.h * shell.h) / inShell.h));
        el.style.opacity = 1 - span(grown, 0.2, 0.55);
      }
    }
    drawScreen(t);
  }

  // ---- The little screen: 211 x 171, the size it has in the icon ----
  const lcd = part("screen");
  const ink = lcd.getContext("2d");
  const W = lcd.width, H = lcd.height, CELL = 5;
  const MOUTH = { x: 48, y: 44 };
  const noise = (x, y, n) => {
    const v = Math.sin(x * 127.1 + y * 311.7 + n * 74.7) * 43758.5453;
    return v - Math.floor(v);
  };

  function drawScreen(t) {
    ink.clearRect(0, 0, W, H);
    if (t < FIRE) {           // the picture itself is the background from the CSS
      lcd.style.boxShadow = "";
      return;
    }
    if (t >= OFF) {
      ink.fillStyle = "#000";
      ink.fillRect(0, 0, W, H);
      const flat = span(t, OFF, OFF + 110), dot = span(t, OFF + 110, OFF + 210);
      if (dot < 1) {
        const w = Math.max(3, W * (1 - smooth(dot))), h = Math.max(3, H * Math.pow(1 - flat, 2));
        ink.fillStyle = flat < 0.5 ? "#fff6cf" : "#ffffff";
        ink.fillRect((W - w) / 2, (H - h) / 2, w, h);
      }
      lcd.style.boxShadow = "";
      return;
    }
    // Blocky fire spreading from his mouth until it covers the glass
    const f = span(t, FIRE, OFF);
    const reach = 260 * Math.pow(f, 1.5);
    const tick = Math.floor(t / 45);
    for (let y = 0; y < H; y += CELL) {
      for (let x = 0; x < W; x += CELL) {
        const far = Math.hypot(x - MOUTH.x, y - MOUTH.y);
        const heat = reach - far - 34 * noise(x, y, tick) * Math.min(1, f * 3);
        if (heat <= 0) continue;
        ink.fillStyle = heat > 74 ? "#fff6cf" : heat > 44 ? "#ffd84a" : heat > 18 ? "#ff8a1f" : "#e5321b";
        ink.fillRect(x, y, CELL, CELL);
      }
    }
    lcd.style.boxShadow = `0 0 ${Math.round(16 * f)}px rgba(255, 138, 31, ${(0.85 * f).toFixed(2)})`;
  }

  function finish() {
    root.classList.remove("launching", "launch-landed", "launch-lit");
    layer.remove();
  }

  // Resolves when the console is on screen and the intro can begin. A tap or key skips it.
  async function play() {
    if (!root.classList.contains("launching")) return layer.remove();
    if (document.readyState === "loading")
      await new Promise((go) => document.addEventListener("DOMContentLoaded", go, { once: true }));
    if (root.classList.contains("couch-view")) {
      const room = new Image();   // so the room is there when the splash colour fades
      room.src = "assets/couch-view.webp";
      await Promise.race([room.decode().catch(() => {}), new Promise((go) => setTimeout(go, 500))]);
    }
    await new Promise((done) => {
      let began = null, stale = true, roared = false, over = false;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const resized = () => { stale = true; };
      const skip = (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        GameAudio.unlock();
        end();
      };
      function end() {
        if (over) return;
        over = true;
        removeEventListener("resize", resized);
        removeEventListener("keydown", skip, true);
        finish();
        done();
      }
      function frame(now) {
        if (over) return;
        try {
          if (began === null) began = now;
          const t = now - began;
          if (still) {
            root.classList.add("launch-landed", "launch-lit");
            layer.style.opacity = 1 - span(t, 0, 300);
            if (t >= 300) return end();
          } else {
            if (stale) { measure(); stale = false; }
            draw(t);
            if (t >= FIRE && !roared) {
              roared = true;
              if (!GameAudio.needsGesture()) GameAudio.sfx("fire");
            }
            if (t >= END) return end();
          }
          requestAnimationFrame(frame);
        } catch (err) {   // never let the opening keep anyone out of the game
          console.error(err);
          end();
        }
      }
      layer.addEventListener("pointerdown", skip);
      addEventListener("keydown", skip, true);
      addEventListener("resize", resized);
      GameAudio.unlock();
      requestAnimationFrame(frame);
    });
  }

  return { play };
})();
