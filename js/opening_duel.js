// The opening duel runs on the boot clock. All poses, particles and cuts can
// be sampled at any time, including when the game is fast-forwarded.
window.OpeningDuel = (function () {
  const ctx = document.getElementById('game').getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 11.02;
  const floor = 186;
  const rounds = [
    { wind: 3.95, launch: 4.96, hit: 5.32, land: 6.0, height: 120 },
    { wind: 6.90, launch: 8.20, hit: 8.60, land: 9.35, height: 100 },
  ];
  const [first, last] = rounds;
  const cues = [
    [0.15, 'ghost'], [1.15, 'psychic'], [1.75, 'jump'], [2.95, 'ghost'],
    [4.55, 'electric'], [first.launch, 'quake'],
    [first.hit, 'clash', 'explosion'], [first.land, 'rock'],
    [7, 'beam'], [last.hit, 'clash', 'explosion', 'quake'], [last.land, 'rock'],
  ];

  function playCues(previous, time) {
    for (const cue of cues) {
      if (previous < cue[0] && time >= cue[0]) {
        for (let i = 1; i < cue.length; i++) GameAudio.sfx(cue[i]);
      }
    }
  }

  const clamp = v => Math.max(0, Math.min(1, v));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  function smooth(t, a, b) {
    const p = span(t, a, b);
    return p * p * (3 - 2 * p);
  }
  function arc(t, a, b) {
    const p = span(t, a, b);
    return 4 * p * (1 - p);
  }
  function rand(i) {
    const n = Math.sin(i * 73.721 + 41.32) * 43758.5453;
    return n - Math.floor(n);
  }

  function glow(x, y, radius, color, aspect = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, aspect);
    const fill = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    fill.addColorStop(0, color);
    fill.addColorStop(1, color.slice(0, 7) + '00');
    ctx.fillStyle = fill;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.restore();
  }

  // One matrix drives both the joint and its point of contact.
  const joint = (x, y, degrees) =>
    new DOMMatrix().translateSelf(x, y).rotateSelf(degrees).translateSelf(-x, -y);
  function apply(m) {
    ctx.transform(m.a, m.b, m.c, m.d, m.e, m.f);
  }

  // Paint the distant sky and the field once. The extra margin lets the camera
  // pan and shake without exposing a blank strip along the letterbox.
  function landscape() {
    const sky = Pixel.makeCanvas(400, 240);
    const field = Pixel.makeCanvas(400, 240);
    const bg = sky.getContext('2d');
    const land = field.getContext('2d');
    bg.translate(40, 0);
    land.translate(40, 0);
    const dusk = bg.createLinearGradient(0, 22, 0, 150);
    dusk.addColorStop(0, '#1a214a');
    dusk.addColorStop(0.28, '#514978');
    dusk.addColorStop(0.55, '#c37689');
    dusk.addColorStop(0.74, '#ffa16e');
    dusk.addColorStop(1, '#ffe8a1');
    bg.fillStyle = dusk;
    bg.fillRect(-40, 0, 400, 240);
    const sun = bg.createRadialGradient(160, 111, 8, 160, 111, 100);
    sun.addColorStop(0, '#fff9bf');
    sun.addColorStop(0.32, '#ffbf73a6');
    sun.addColorStop(1, '#ff954600');
    bg.fillStyle = sun;
    bg.fillRect(60, 10, 200, 200);

    // Layered banks of cloud, with their undersides catching the sun.
    for (let i = 0; i < 36; i++) {
      const x = Math.floor(rand(31 * i) * 380) - 30;
      const y = Math.floor(rand(29 * i) * 79) + 25;
      const size = 1 - y / 120;
      for (let j = 0; j < 26; j++) {
        const k = i * 26 + j;
        const dx = Math.floor((rand(k) - 0.5) * 150 * size);
        const h = Math.ceil(2 + rand(k + 16) * (13 * size - Math.abs(dx) * 0.15));
        const w = Math.ceil(4 + rand(k + 41) * 36 * size);
        const base = y + Math.floor(dx * (160 - x) * 0.0008);
        bg.fillStyle = y < 66 ? '#3a345972' : '#a7517159';
        bg.fillRect(x + dx, base - h, w, h);
        bg.fillStyle = y < 66 ? '#eb899f35' : '#ffd18577';
        bg.fillRect(x + dx, base, w + 3, 1);
      }
    }
    bg.fillStyle = '#fffad4';
    bg.beginPath();
    bg.arc(160, 111, 14, 0, 2 * Math.PI);
    bg.fill();
    bg.fillStyle = '#ffbe8b99';
    bg.fillRect(103, 114, 53, 1);
    bg.fillRect(161, 117, 46, 2);

    // The sunlit valley is left open at the centre of each successive ridge.
    for (let layer = 0; layer < 4; layer++) {
      const g = layer < 2 ? bg : land;
      const ridge = ['#c17579', '#884f70', '#4a385e', '#272342'][layer];
      const scale = [38, 21, 15, 9][layer];
      for (let x = -40; x < 360; x++) {
        const d = Math.abs(x - 160);
        const u = x + layer * 57;
        const rock = Math.sin(u * 0.094) * 0.48 + Math.sin(u * 0.21) * 0.18 +
          Math.cos(u * 0.51) * 0.08 + rand(x) * 0.08;
        const y = Math.round(132 + layer * 10 - d * 0.23 + rock * scale * Math.min(1, d / 75));
        g.fillStyle = ridge;
        g.fillRect(x, y, 1, 240 - y);
        if (layer < 2 || x % 3) continue;
        const h = Math.floor((3 + d * 0.12) * (0.4 + rand(x + layer)));
        for (let k = 0; k < h; k++) {
          const w = Math.floor(k * (0.12 + rand(x + k) * 0.23));
          g.fillRect(x - w, y - h + k, 1 + w * 2, 2);
        }
      }
    }

    const soil = land.createLinearGradient(0, 153, 0, 213);
    soil.addColorStop(0, '#563b4a');
    soil.addColorStop(0.4, '#ac6955');
    soil.addColorStop(0.64, '#76434a');
    soil.addColorStop(1, '#211c36');
    land.fillStyle = soil;
    land.fillRect(-40, 153, 400, 87);
    for (let i = 0; i < 1800; i++) {
      const x = Math.floor(rand(i) * 400 - 40);
      const y = Math.floor(154 + rand(i + 80) * 60);
      const w = Math.ceil(rand(i + 123) * (y - 138) / 6);
      land.fillStyle = i % 3 ? '#2919334a' : '#ffd48352';
      land.fillRect(x, y, w, 1);
      if (i % 23 === 0) {
        land.fillStyle = '#33233d';
        land.fillRect(x, y - 2, w, 3);
        land.fillStyle = '#f3a96f';
        land.fillRect(x, y - 2, w, 1);
      }
    }
    for (let i = 0; i < 760; i++) {
      const x = Math.floor(rand(41 * i) * 400 - 40);
      const y = 152 + Math.floor(rand(i) * 10);
      const h = 2 + Math.floor(rand(17 * i) * 12);
      land.fillStyle = i % 4 ? '#3b2b42' : '#533749';
      land.fillRect(x, y - h, 2, h);
      land.fillStyle = '#ec945e';
      land.fillRect(x, y - h, 1, 2);
    }
    return { sky, field };
  }

  function foreground(t) {
    for (let i = 0; i < 180; i++) {
      const x = rand(i * 5) * 380 - 30;
      const y = 207 + rand(i) * 10;
      const edge = Math.pow(Math.abs(x - 160) / 170, 3);
      const h = (10 + edge * 36) * rand(i * 7);
      const wind = 0.23 * Math.sin(t * 4 + x * 0.03);
      ctx.fillStyle = i % 3 ? '#17152c' : '#281c34';
      ctx.beginPath();
      ctx.moveTo(x - 3, y);
      ctx.lineTo(x + h * (rand(i + 2) - 0.5 + wind), y - h);
      ctx.lineTo(x + 3, y);
      ctx.fill();
    }
  }

  const introPathCache = new Map();
  function introPath(d) {
    let p = introPathCache.get(d);
    if (!p) {
      p = new Path2D(d);
      introPathCache.set(d, p);
    }
    return p;
  }
  function introFill(d, fill, edge = null, lw = 2.4) {
    const p = introPath(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(p);
    }
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = lw;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke(p);
    }
  }
  function introLine(d, col, lw = 1.4) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(introPath(d));
  }

  function drawIntroGengar(time, pose) {
    const { power, arm, lift, reach, recoil } = pose;
    const OUT = '#1a0f2e';
    const gBody = ctx.createRadialGradient(75, 31, 6, 66, 36, 70);
    gBody.addColorStop(0, '#ce99ed');
    gBody.addColorStop(0.42, '#8253bf');
    gBody.addColorStop(0.78, '#472a88');
    gBody.addColorStop(1, '#241142');
    const gEar = ctx.createLinearGradient(20, 8, 58, 46);
    gEar.addColorStop(0, '#a172e0');
    gEar.addColorStop(1, '#562b96');

    // Back spines
    introFill('M36 27 L39 9 L46 25 Z', '#6a3aae', OUT, 2.2);
    introFill('M44 25 L50 5 L56 24 Z', '#7a48be', OUT, 2.2);
    introFill('M54 25 L62 11 L65 28 Z', '#6a3aae', OUT, 2.2);

    // Ears
    introFill('M31 44 L10 7 L47 27 Z', gEar, OUT, 2.8);
    introFill('M31 36 L20 16 L39 27 Z', '#35145f', null);
    introLine('M31 36 L20 16 L39 27 Z', 'rgba(201,166,242,0.35)', 1.2);
    introFill('M69 44 L90 7 L53 27 Z', gEar, OUT, 2.8);
    introFill('M69 36 L80 16 L61 27 Z', '#35145f', null);
    introLine('M69 36 L80 16 L61 27 Z', 'rgba(201,166,242,0.35)', 1.2);

    // Torso
    introFill('M50 23 C73 23 89 39 89 61 C89 80 73 93 50 93 C27 93 11 80 11 61 C11 39 27 23 50 23 Z', gBody, OUT, 3.2);
    // Torso shading + highlights
    introFill('M14 67 C23 83 76 88 86 63 C83 83 69 93 50 93 C31 93 17 84 14 67 Z', 'rgba(35,12,69,0.55)', null);
    introFill('M27 35 C36 26 59 23 73 33 C58 29 41 31 30 43 Z', 'rgba(215,187,250,0.5)', null);
    introFill('M17 57 C17 43 28 32 40 28 C29 35 22 46 22 60 Z', 'rgba(126,78,198,0.6)', null);

    // Light from the pass behind the fighters.
    introLine('M62 22 L88 9 L80 26 M78 33 Q88 43 89 56', '#ffc498', 1.6);
    introLine('M16 44 Q10 55 14 67', '#8664d8', 2);

    // Left arm + claws
    ctx.save();
    apply(joint(25, 61, 9 * Math.sin(time * 5) + reach * 34 - 36 * power));
    introFill('M27 53 C17 53 7 59 3 67 C7 75 18 77 26 71 C31 66 32 59 27 53 Z', '#7443b7', OUT, 2.6);
    introFill('M22 57 C14 58 8 62 5 67 C11 64 18 61 24 60 Z', 'rgba(201,166,242,0.45)', null);
    introFill('M8 64 L0 60 L6 70 Z', '#fff2c8', OUT, 1.6);
    introFill('M6 70 L0 72 L8 76 Z', '#fff2c8', OUT, 1.6);
    introFill('M12 74 L7 81 L17 78 Z', '#fff2c8', OUT, 1.6);

    ctx.restore();

    // Right arm raised + claws
    ctx.save();
    apply(arm);
    const hand = ctx.createLinearGradient(95, 44, 78, 64);
    hand.addColorStop(0, '#ffd3bc');
    hand.addColorStop(0.32, '#a570de');
    hand.addColorStop(1, '#452172');
    introFill('M73 52 C82 47 92 42 97 47 C100 55 93 64 82 67 C75 67 71 62 73 52 Z', hand, OUT, 2.6);
    introFill('M78 52 C85 49 91 47 95 49 C90 50 84 53 79 57 Z', 'rgba(215,187,250,0.45)', null);
    introFill('M93 45 L100 38 L96 51 Z', '#fff2c8', OUT, 1.6);
    introFill('M96 51 L100 55 L92 58 Z', '#fff2c8', OUT, 1.6);
    introFill('M89 58 L96 65 L85 63 Z', '#fff2c8', OUT, 1.6);

    ctx.restore();

    // Feet trail the lift of the torso.
    ctx.save();
    ctx.translate(-3 * reach, Math.min(4, lift * 0.2));
    introFill('M19 82 C15 87 19 95 30 95 C39 95 43 90 41 84 C35 80 26 80 19 82 Z', '#6536a6', OUT, 2.6);
    introFill('M81 82 C85 87 81 95 70 95 C61 95 57 90 59 84 C65 80 74 80 81 82 Z', '#6536a6', OUT, 2.6);
    introFill('M20 90 L13 94 L22 96 Z', '#fff2c8', OUT, 1.5);
    introFill('M27 92 L25 100 L33 95 Z', '#fff2c8', OUT, 1.5);
    introFill('M80 90 L87 94 L78 96 Z', '#fff2c8', OUT, 1.5);
    introFill('M73 92 L75 100 L67 95 Z', '#fff2c8', OUT, 1.5);

    ctx.restore();

    // Turn the face toward the opponent.
    ctx.save();
    ctx.translate(59 + reach * 2, 54 + power * 2);
    ctx.scale(0.80 - 0.04 * reach, 1);
    ctx.rotate(-0.045 + power * 0.075);
    ctx.translate(-50, -54);
    // Eye glow
    const eyeGlow = 0.55 + 0.45 * Math.sin(time * 8);
    const eg = ctx.createRadialGradient(50, 50, 4, 50, 50, 42);
    eg.addColorStop(0, 'rgba(255,70,110,' + (0.2 * eyeGlow + power * 0.2).toFixed(2) + ')');
    eg.addColorStop(1, 'rgba(255,70,110,0)');
    ctx.fillStyle = eg;
    ctx.fillRect(8, 10, 84, 84);

    // Narrow the eyes into the charge and flinch at contact.
    ctx.save();
    ctx.translate(0, 48);
    ctx.scale(1, 1 - 0.18 * power - 0.55 * recoil);
    ctx.translate(0, -48);
    introFill('M21 43 L43 47 L35 56 L23 52 Z', '#ff365f', OUT, 2.2);
    introFill('M79 43 L57 47 L65 56 L77 52 Z', '#ff365f', OUT, 2.2);
    introFill('M25 46 L36 48 L31 53 Z', '#ff93aa', null);
    introFill('M75 46 L64 48 L69 53 Z', '#ff93aa', null);
    introFill('M28 47 L33 48 L31 50 Z', '#ffffff', null);
    introFill('M72 47 L67 48 L69 50 Z', '#ffffff', null);
    introLine('M35 48 L35 51 M73 47 L73 50', '#400e35', 2.5);
    // Angry brows
    introFill('M18 40 L45 45 L43 49 L20 45 Z', '#2a124f', OUT, 1.4);
    introFill('M82 40 L55 45 L57 49 L80 45 Z', '#2a124f', OUT, 1.4);
    ctx.restore();

    // Mouth + massive toothy grin
    introFill('M17 60 C30 68 41 66 50 66 C59 66 70 68 83 60 C79 78 65 87 50 87 C35 87 21 78 17 60 Z', '#2a0c3d', OUT, 2.4);
    introFill('M21 62 C33 69 43 68 50 68 C57 68 67 69 79 62 C76 76 64 83 50 83 C36 83 24 76 21 62 Z', '#fff8ef', OUT, 2.0);
    introFill('M25 73 C35 80 43 82 50 82 C57 82 65 80 75 73 C68 85 32 85 25 73 Z', 'rgba(186,164,214,0.75)', null);
    for (const tx of [29, 36, 43, 50, 57, 64, 71]) {
      const ty0 = tx < 34 || tx > 66 ? 68 : 66;
      introLine('M' + tx + ' ' + ty0 + ' L' + (tx + (tx < 50 ? 1 : -1)) + ' 78', '#1a0f2e', 1.5);
    }
    introLine('M23 63 C34 69 43 68 50 68 C57 68 66 69 77 63', 'rgba(255,255,255,0.8)', 1.2);
    ctx.restore();
  }

  function drawIntroNidorino(time, pose) {
    const { power, head, stride, brace } = pose;
    const OUT = '#1c0f30';
    const nBody = ctx.createLinearGradient(52, 31, 28, 88);
    nBody.addColorStop(0, '#e4a5de');
    nBody.addColorStop(0.45, '#aa65b8');
    nBody.addColorStop(0.8, '#68357e');
    nBody.addColorStop(1, '#311b50');
    const nHead = ctx.createLinearGradient(82, 28, 68, 61);
    nHead.addColorStop(0, '#d09af2');
    nHead.addColorStop(0.55, '#a561ce');
    nHead.addColorStop(1, '#6d3298');

    // Tail + back spines
    introFill('M24 54 L10 46 L27 48 Z', '#8a4bb8', OUT, 2.2);
    introFill('M28 47 L24 30 L38 43 Z', '#a866d2', OUT, 2.2);
    introFill('M38 42 L43 22 L50 39 Z', '#b774e0', OUT, 2.2);
    introFill('M48 40 L57 23 L60 42 Z', '#a866d2', OUT, 2.2);
    introFill('M59 44 L68 30 L69 47 Z', '#9554c2', OUT, 2.2);
    introFill('M30 35 L27 27 L34 39 Z', 'rgba(255,214,255,0.35)', null);

    // Far legs
    ctx.save();
    apply(joint(58, 66, stride * 13));
    introFill('M36 68 C39 72 40 80 39 88 C43 90 48 88 48 84 L46 68 Z', '#542380', OUT, 2.2);
    introFill('M41 84 L40 92 L46 88 Z', '#fff2c8', OUT, 1.5);
    introFill('M66 56 C76 62 76 71 75 85 C79 89 85 86 85 82 L82 57 Z', '#5c2888', OUT, 2.2);
    introFill('M79 84 L78 92 L86 85 Z', '#fff2c8', OUT, 1.5);

    ctx.restore();
    // Hind leg + foot
    ctx.save();
    apply(joint(27, 65, 22 * stride));
    introFill('M18 58 C10 62 10 74 16 82 C20 88 32 88 35 82 C38 74 34 62 28 58 Z', '#7f44ad', OUT, 2.6);
    introFill('M16 68 C13 72 14 78 17 82 C21 75 23 70 25 66 Z', 'rgba(211,161,240,0.4)', null);
    introFill('M17 82 L12 91 L22 87 Z', '#fff2c8', OUT, 1.5);
    introFill('M23 85 L23 94 L30 88 Z', '#fff2c8', OUT, 1.5);
    introFill('M29 84 L34 92 L35 84 Z', '#fff2c8', OUT, 1.5);

    ctx.restore();

    // Body
    introFill('M22 58 C21 44 36 37 55 39 C68 41 75 49 75 60 C75 73 62 82 45 82 C29 82 20 72 22 58 Z', nBody, OUT, 3.0);
    introFill('M24 67 C31 78 61 81 73 63 C69 78 58 84 45 84 C33 84 24 76 24 67 Z', 'rgba(40,13,69,0.5)', null);
    introFill('M30 49 C38 42 55 41 64 46 C53 44 39 47 32 55 Z', 'rgba(241,213,255,0.5)', null);
    introFill('M30 68 C38 77 55 78 65 67 C58 74 42 76 30 68 Z', 'rgba(238,206,255,0.35)', null);

    introFill('M27 56 Q28 47 37 48 Q38 55 33 60 Z M38 64 L43 53 L51 59 L46 67 Z M48 49 L54 45 L57 51 L52 54 Z', '#643681');
    introLine('M32 40 L25 32 M39 39 L43 24 L47 34', '#ffcb96', 1.5);

    // Near front leg + big claws
    ctx.save();
    apply(joint(64, 64, -28 * stride + 8 * brace));
    introFill('M57 61 C64 57 72 62 72 71 L72 84 C72 91 61 91 59 84 L55 68 Z', '#8d50bb', OUT, 2.8);
    introFill('M59 64 C63 62 67 63 68 67 C65 66 62 66 59 68 Z', 'rgba(231,196,250,0.45)', null);
    introFill('M57 83 L53 93 L62 88 Z', '#fff2c8', OUT, 1.7);
    introFill('M63 86 L63 97 L70 88 Z', '#fff2c8', OUT, 1.7);
    introFill('M69 83 L76 92 L73 84 Z', '#fff2c8', OUT, 1.7);

    ctx.restore();

    // Neck and ears follow the charge with different amounts of rotation.
    ctx.save();
    apply(head);
    ctx.save();
    apply(joint(64, 33, -brace * 36 + 5 * Math.sin(time * 5) - 12 * stride));
    introFill('M60 35 C52 26 45 12 49 5 C57 5 67 18 69 31 Z', '#a25fce', OUT, 2.6);
    introFill('M61 31 C56 23 51 13 53 10 C58 12 64 21 65 29 Z', '#3b165c', null);
    introFill('M67 34 C64 20 66 8 72 3 C78 9 79 22 74 34 Z', '#8c4cb8', OUT, 2.6);
    introFill('M69 31 C68 21 69 12 72 9 C75 13 75 23 72 31 Z', '#341252', null);

    introLine('M69 9 L72 4 Q78 11 74 30', '#ffcc9b', 1.4);
    ctx.restore();

    // Head
    introFill('M54 44 C56 33 67 28 78 32 C84 34 88 38 92 44 C96 48 96 54 90 57 C84 59 74 59 68 59 C60 59 53 52 54 44 Z', nHead, OUT, 3.0);
    introFill('M73 36 C81 36 88 41 91 47 C84 42 77 40 69 42 Z', 'rgba(243,218,255,0.55)', null);
    introFill('M62 52 C70 58 84 59 92 53 C87 61 68 62 62 52 Z', 'rgba(48,15,78,0.55)', null);

    // Horn
    introFill('M73 31 C80 20 87 10 96 4 C92 17 88 27 83 35 Z', '#fff2c8', OUT, 2.6);
    introFill('M76 31 C82 23 87 15 92 9 C88 19 84 27 80 34 Z', '#d9b37a', null);
    introLine('M78 28 C83 21 88 14 92 9', 'rgba(255,255,255,0.8)', 1.3);

    // Eyes + angry brow
    ctx.save();
    ctx.translate(0, 43);
    ctx.scale(1, 1 - pose.recoil * 0.54);
    ctx.translate(0, -43);
    introFill('M67 39 L81 42 L75 48 L68 46 Z', '#ff3559', OUT, 2.0);
    introFill('M73 42 L78 43 L75 46 Z', '#ff9db0', null);
    introFill('M72 42 L76 43 L74 45 Z', '#ffffff', null);
    introLine('M77 42 L76 45', '#370e28', 2);
    introFill('M65 36 L84 40 L82 43 L66 40 Z', '#2a124f', OUT, 1.4);
    ctx.restore();
    introLine('M84 35 L92 44', '#ffe0ae', 1.6);

    // Snarl, tongue, fangs
    introFill('M75 52 C82 54 90 54 95 51 C92 58 85 61 78 59 Z', '#3a0c22', OUT, 2.0);
    introFill('M82 55 C86 56 90 54 92 53 C91 57 87 59 83 58 Z', '#e85a7a', null);
    introFill('M78 52 L80 60 L84 54 Z', '#fff8ef', OUT, 1.4);
    introFill('M87 53 L89 61 L93 53 Z', '#fff8ef', OUT, 1.4);
    // Nostril + cheek line
    introFill('M92 46 C94 46 95 47 95 48 C93 49 91 49 90 48 Z', '#3a1458', null);
    introLine('M70 47 C74 49 77 51 78 54', 'rgba(40,13,69,0.55)', 1.2);

    // Subtle horn / eye charge glow
    const ng = ctx.createRadialGradient(86, 20, 2, 86, 20, 30);
    ng.addColorStop(0, 'rgba(255,220,140,' + (0.12 + power * 0.35).toFixed(2) + ')');
    ng.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = ng;
    ctx.fillRect(54, -12, 64, 64);
    const egl = 0.5 + 0.5 * Math.sin(time * 7 + 1);
    const neg = ctx.createRadialGradient(73, 43, 1, 73, 43, 16);
    neg.addColorStop(0, 'rgba(255,70,90,' + (0.25 + egl * 0.25).toFixed(2) + ')');
    neg.addColorStop(1, 'rgba(255,70,90,0)');
    ctx.fillStyle = neg;
    ctx.fillRect(54, 24, 40, 40);
    ctx.restore();
  }

  // Aim using points on the existing artwork, in its 100-unit local space.
  // The tip of the horn meets the leading edge of the orb on both hit frames.
  function poseAt(t, round, right) {
    const { wind, launch, hit, land, height } = round;
    const high = round === last;
    // Keep the bodies in contact for a few frames while the light fades.
    const recoil = span(t, hit + 0.075, land);
    const reach = span(t, launch, hit) ** 1.7 * (1 - recoil) ** 2;
    // Charge in shot order, so each attack forms during its own close-up.
    const chargeStart = high && !right ? 6.68 : wind;
    const chargeEnd = high && !right ? 7.53 : launch;
    const power = smooth(t, chargeStart, chargeEnd) * (1 - smooth(t, hit, hit + 0.15));
    const brace = smooth(t, wind, launch) * (1 - smooth(t, hit + 0.07, land));
    const load = smooth(t, wind, launch) * (1 - smooth(t, launch, hit));
    const entry = (1 - span(t, right ? 0.18 : 0, 0.85)) ** 2;
    const feint = arc(t, 1.75, 2.3) + arc(t, 2.4, 2.95);
    const dodge = arc(t, 3.14, 4.1);
    const cast = arc(t, 2.72, 3.61);
    const push = arc(t, launch, hit);
    const fall = 4 * recoil * (1 - recoil);
    const side = right ? 1 : -1;
    const step = 11 * smooth(t, 1.75, 2.3) + 12 * smooth(t, 2.4, 2.95) -
      23 * smooth(t, 3.14, 4.1);
    const slide = 9 * smooth(t, land - 0.28, land) * (1 - smooth(t, land, land + 0.5));
    const x = 160 + side * (91 + entry * 145 + 10 * load + slide) -
      (right ? step : -10 * cast);
    const landings = [0.85, 2.3, 2.95, 4.1, land];
    let squash = 0;
    for (const at of landings) squash += arc(t, at - 0.035, at + 0.14);
    const lift = right
      ? 31 * arc(t, 0.18, 0.85) + 16 * feint + 36 * dodge
      : (13 + 3 * Math.sin(t * 4.3) + 10 * cast) * (1 - 0.62 * arc(t, land - 0.15, land + 0.2));
    const stride = right ? feint * Math.sin(t * 11) - dodge + push + 0.5 * fall : 0;
    const lean = 4 * brace - 15 * fall + (right ? 6 * stride : cast * 9 + Math.sin(t * 4) - 9 * load);
    const sy = 1 - (right ? 0.10 * squash + 0.07 * load : 0.04 * load);
    const scale = right ? 1.06 : 1.04;
    const body = new DOMMatrix()
      .translateSelf(x, floor - lift)
      .scaleSelf(-side * scale, sy * scale)
      .rotateSelf(lean)
      .translateSelf(-50, -94);
    // Hold the wrist steady through contact even as the orb's light fades.
    const aim = smooth(t, chargeStart, chargeEnd) * (1 - smooth(t, hit + 0.10, land));
    const arm = joint(76, 57, 23 + Math.sin(t * 5) * 5 - aim * 29 + cast * 37 + 15 * fall);
    const head = joint(60, 47, 3 + 34 * brace - 12 * dodge + 5 * squash - fall * 12);
    const tip = right
      ? body.multiply(head).transformPoint({ x: 96, y: 4 })
      : body.multiply(arm).transformPoint({ x: 110, y: 47 });

    // Accelerate from the actual wind-up pose, hold contact briefly, then
    // trace a separate ballistic arc back to the landing point.
    let dx = (160 + (right ? 1 : -8) - tip.x) * reach;
    let dy = (height - tip.y) * reach - (high ? 14 : 6) * push;
    if (t > hit && t < land) {
      // Once the attacks separate, the centre of mass carries the motion.
      // Turning the head or lowering a hand must not pull the body along.
      const contact = right ? round.right : round.left;
      dx = (contact.x - x) * (1 - recoil) ** 2;
      dy = (lift - contact.lift) * (1 - recoil) - (high ? 17 : 12) * fall;
    }
    body.e += dx;
    body.f += dy;
    return {
      body, arm, head, power, brace, reach, stride, recoil: arc(t, hit, hit + 0.29),
      x: x + dx, lift: lift - dy, tip: { x: tip.x + dx, y: tip.y + dy },
    };
  }

  for (const round of rounds) {
    round.left = poseAt(round.hit, round, false);
    round.right = poseAt(round.hit, round, true);
  }

  function camera(t, round, left, right) {
    if (reduced.matches) return { x: 160, y: 120, zoom: 1 };
    const dt = t - round.hit;
    const kick = dt < 0 ? 0 : (round === last ? 5 : 3) * Math.exp(-8 * dt);
    // Two short reverse angles during the second wind-up.
    if (t >= 6.77 && t < 8.12) {
      const reverse = t >= 7.44;
      const actor = reverse ? right : left;
      const dolly = reverse ? span(t, 7.44, 8.12) : span(t, 6.77, 7.44);
      return {
        x: actor.x + (reverse ? -17 : 19),
        y: floor - actor.lift - (reverse ? 58 : 52),
        zoom: 1.72 + 0.26 * dolly,
      };
    }
    const rush = smooth(t, round.launch, round.hit) * (1 - smooth(t, round.hit + 0.08, round.land));
    return {
      x: 160 + kick * Math.sin(93 * dt) - 8 * arc(t, 2.4, 4.2),
      y: 120 + kick * Math.cos(77 * dt) - (round === last ? 12 : 3) * rush,
      zoom: 1 + 0.07 * smooth(t, 0.7, 2.6) - 0.07 * smooth(t, 3.2, 4.1) +
        (round === last ? 0.21 : 0.16) * rush + 0.09 * smooth(t, last.land, duration),
    };
  }

  function drawFighter(t, actor, right) {
    const { body, x, lift, tip, power } = actor;
    ctx.save();
    ctx.globalAlpha = 1 - clamp(lift / 62);
    glow(x + (right ? 12 : -12), floor + 4, 57, '#1c0f30df', 0.18);
    ctx.globalAlpha = clamp(1 - lift / 37);
    glow(x, floor, 43, '#080717', 0.13);
    ctx.restore();
    if (power > 0) {
      ctx.save();
      ctx.globalAlpha = power;
      glow(tip.x, floor - 1, 70, right ? '#ffad42c9' : '#b260ffcd', 0.23);
      ctx.restore();
    }
    ctx.save();
    apply(body);
    if (right) drawIntroNidorino(t, actor);
    else drawIntroGengar(t, actor);
    ctx.restore();
  }

  // A low travelling crest. It passes underneath the leap, rather than
  // continuing to track the caster after release.
  function shadowWave(t) {
    const p = span(t, 2.95, 3.98);
    if (p === 0 || p === 1) return;
    const x = 97 + 269 * p;
    const y = floor - 3;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p * 9, (1 - p) * 5);
    glow(x - 21, y, 75, '#6b2de1', 0.29);
    for (let j = 0; j < 6; j++) {
      ctx.save();
      ctx.translate(x - j * 13, y + 4 * Math.cos(j * 1.7));
      ctx.scale(1, (1 - j / 7) * (1 + 0.21 * Math.sin(21 * t + j)));
      introFill('M-34 0 Q-6 -4 4 -28 Q1 -8 10 -2 Q1 3 -34 0', '#241037', '#a560ff', 1);
      introLine('M-20 0 Q-5 -5 3 -23', '#eed4ff', 1.5);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCharge(t, actor, right) {
    const { tip, power } = actor;
    if (power < 0.01) return;
    ctx.save();
    ctx.translate(tip.x, tip.y);
    ctx.globalAlpha = power;
    if (right) {
      glow(0, 0, 39, '#ff8a27d9');
      glow(0, 0, 15, '#fffbcf');
      ctx.strokeStyle = '#fffac4';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(0, 9);
      ctx.moveTo(-13, 0);
      ctx.lineTo(13, 0);
      ctx.stroke();
      const tick = Math.floor(t * 16);
      for (let i = 0; i < 3; i++) {
        ctx.rotate(2.1 + rand(tick + i) * 0.6);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let k = 1; k <= 5; k++) {
          ctx.lineTo(k * 5 * power, (rand(tick + k + 5 * i) - 0.5) * 11);
        }
        ctx.strokeStyle = i ? '#ffd766' : '#fffed3';
        ctx.stroke();
      }
    } else {
      glow(0, 0, 47, '#bc58ff');
      // Sparks spiral into the core while it forms.
      for (let i = 0; i < 17; i++) {
        const p = (rand(i) + t * 1.4) % 1;
        const angle = i * 2.4 + p * p * 3;
        const r = 10 + 38 * (1 - p) ** 2;
        ctx.fillStyle = i % 2 ? '#f1cfff' : '#ab67ff';
        ctx.fillRect(r * Math.cos(angle), r * Math.sin(angle), 1 + p, 1 + p);
      }
      ctx.rotate(t * 4);
      ctx.scale(power, power);
      const core = ctx.createRadialGradient(-3, -4, 1, 0, 0, 13);
      core.addColorStop(0, '#0e0924');
      core.addColorStop(0.68, '#281457');
      core.addColorStop(0.90, '#9848ed');
      core.addColorStop(1, '#f4e1ff');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        ctx.rotate(2.094);
        introFill('M-20 4 Q-15 -19 9 -14 Q-9 -15 -20 4', '#e2ceff');
      }
    }
    ctx.restore();
  }

  // Dust stays at the point where a foot met the ground.
  function dust(t, at, x, side, size) {
    const age = t - at;
    if (age < 0 || age > 0.62) return;
    ctx.save();
    const p = age / 0.62;
    for (let i = 1; i <= 16; i++) {
      const dx = side * (rand(i) - 0.3) * (24 + 58 * p * size);
      const y = floor + 4 - (4 + p * 28 * size) * rand(i + 20);
      const r = (2 + p * 12) * size * (0.4 + rand(i * 4));
      ctx.globalAlpha = (1 - p) ** 2;
      glow(x + dx, y, r, '#ffc086ae', 0.78);
      ctx.fillStyle = '#ffd999';
      ctx.fillRect(x + dx * 1.4, y - 32 * p * (1 - p), 1, 1);
    }
    ctx.restore();
  }

  function impact(t, round) {
    const age = t - round.hit;
    if (age < 0 || age >= 1) return;
    const big = round === last;
    ctx.save();
    if (!reduced.matches && age < 0.55) {
      // The pressure front spreads along the field after the airborne hit.
      const p = span(age, big ? 0.10 : 0.06, 0.55);
      ctx.globalAlpha = Math.sin(p * Math.PI) * (1 - p);
      ctx.lineWidth = 3 - 2 * p;
      ctx.strokeStyle = '#ffdf99';
      ctx.beginPath();
      ctx.ellipse(160, floor, 183 * p, 26 * p, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.translate(160, round.height);
    if (age < 0.45) {
      const p = age / 0.45;
      ctx.globalAlpha = (1 - p) ** 2 * (reduced.matches ? 0.4 : 1);
      glow(0, 0, big ? 116 : 84, '#ffbc5d');
      glow(0, 0, 44, '#ffffff');
      ctx.strokeStyle = '#fff6d4';
      ctx.lineWidth = 4 * (1 - p);
      ctx.beginPath();
      ctx.arc(0, 0, 7 + 153 * Math.sqrt(p), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = (1 - smooth(p, 0.04, 0.6)) * (reduced.matches ? 0.4 : 1);
      ctx.save();
      ctx.scale(big ? 1.28 : 1, big ? 0.92 : 0.72);
      for (let i = 0; i < 16; i++) {
        const r = 12 + rand(i) * 84;
        ctx.rotate(0.23 + rand(i + 2) * 0.34);
        ctx.fillStyle = i % 2 ? '#ffeed2' : '#ffe3ff';
        ctx.beginPath();
        ctx.moveTo(-2, -2);
        ctx.lineTo(r, 0);
        ctx.lineTo(0, 2);
        ctx.fill();
      }
      ctx.restore();
    }
    // Hot fragments radiate out from the strike, then fall under gravity.
    const count = big ? 68 : 40;
    ctx.lineWidth = 1.3;
    for (let i = 0; i < count; i++) {
      const p = age - rand(i) * 0.065;
      if (p < 0) continue;
      const angle = i * 2.4;
      const v = (85 + rand(i * 11) * 255) * (big ? 1.2 : 1);
      const dx = Math.cos(angle) * v;
      const dy = Math.sin(angle) * v * 0.68 - 45;
      const x = dx * p;
      const y = dy * p + 224 * p * p;
      if (y > floor - round.height) continue;
      const trail = 0.006 + 0.06 * (1 - p) ** 6;
      ctx.globalAlpha = 1 - smooth(p, 0.26, 0.89);
      ctx.strokeStyle = ['#ffe598', '#ffae54', '#e4baff', '#fffbe4'][i % 4];
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - dx * trail, y - (dy + 448 * p) * trail);
      ctx.stroke();
    }
    ctx.restore();
  }

  let scenery;
  function draw(t) {
    scenery ??= landscape();
    const round = t < 6.7 ? first : last;
    const left = poseAt(t, round, false);
    const right = poseAt(t, round, true);
    const cam = camera(t, round, left, right);
    const still = reduced.matches;
    const wind = still ? 0 : t;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 34, 320, 172);
    ctx.clip();
    ctx.save();
    ctx.translate(160, 120);
    const distant = 1 + (cam.zoom - 1) * 0.3;
    ctx.scale(distant, distant);
    ctx.translate(-160 - (cam.x - 160) * 0.32, -120 - (cam.y - 120) * 0.25);
    ctx.drawImage(scenery.sky, -40, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(160, 120);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);
    ctx.drawImage(scenery.field, -40, 0);
    glow(160, 138, 112, '#ffad6bad', 0.6);
    glow(160, 171, 89, '#ffd88991', 0.18);
    // Let the attacks become the strongest lights in the shot.
    if (left.power || right.power) {
      ctx.save();
      ctx.globalAlpha = 0.36 * Math.max(left.power, right.power);
      ctx.fillStyle = '#201043';
      ctx.fillRect(-40, 0, 400, 240);
      ctx.restore();
    }
    // Airborne pollen crossing the backlight.
    for (let i = 0; i < 37; i++) {
      const x = (rand(i) * 390 + wind * (8 + i % 9)) % 390 - 35;
      const y = 92 + rand(i + 1) * 96 + 7 * Math.cos(wind * 2 + i);
      ctx.fillStyle = i % 3 ? '#fff4bc9e' : '#ffbc79b8';
      ctx.fillRect(Math.round(x), Math.round(y), i % 5 ? 1 : 2, 1);
    }
    shadowWave(t);
    drawFighter(t, left, false);
    drawFighter(t, right, true);
    drawCharge(t, left, false);
    drawCharge(t, right, true);
    dust(t, 0.85, 251, 1, 1);
    dust(t, 2.3, 240, 1, 0.5);
    dust(t, 2.95, 228, 1, 0.55);
    dust(t, 4.1, 251, 1, 0.8);
    dust(t, round.launch, 261, 1, 1);
    dust(t, round.land, 60, -1, 1.2);
    dust(t, round.land, 260, 1, 1.3);
    impact(t, round);
    ctx.restore();
    foreground(wind);

    const vignette = ctx.createRadialGradient(160, 116, 74, 160, 116, 183);
    vignette.addColorStop(0, '#100d2000');
    vignette.addColorStop(1, '#0c0a24a1');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 34, 320, 172);
    ctx.globalAlpha = 1 - smooth(t, 0, 0.22);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 34, 320, 172);
    ctx.restore();
  }

  return { draw, playCues, duration };
})();
