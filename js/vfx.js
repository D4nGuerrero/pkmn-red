// Raw Pixel VFX Engine: Bespoke Multi-Stage Signature Move Animations, Per-Type VFX & Ambient Particles
window.VFX = (function() {
  const particles = [];
  let moveAnim = null;
  let screenShake = 0;
  let hitFlash = 0;
  let ambientTimer = 0;

  function addP(p) { particles.push(p); }

  function updateOverworld(dt, map) {
    if (!map || !map.grid) return;
    ambientTimer += dt;
    const isCave = map.id && /mt_moon|rock_tunnel|victory_road|cerulean_cave|seafoam|diglett/.test(map.id);
    const isLav = map.id && /lavender|pokemon_tower/.test(map.id);
    const rate = map.forest ? 0.14 : (isLav ? 0.28 : (isCave ? 0.26 : 0.34));
    if (ambientTimer > rate) {
      ambientTimer = 0;
      if (map.outdoor || isCave || isLav) {
        let col = Math.random() < 0.5 ? "#fff7d6" : "#ffccd5";
        let vx = (Math.random() - 0.3) * 8;
        let vy = 4 + Math.random() * 6;
        let size = 1;
        if (map.forest) { col = Math.random() < 0.5 ? "#d9ff8c" : "#fff4a8"; size = Math.random() < 0.5 ? 2 : 1; }
        else if (isLav) { col = Math.random() < 0.5 ? "#c8a8ff" : "#8e73cc"; vx = (Math.random() - 0.5) * 6; vy = -5 - Math.random() * 5; size = 2; }
        else if (isCave) { col = "#a69f92"; vx = (Math.random() - 0.5) * 4; vy = 2 + Math.random() * 4; }
        addP({
          world: true,
          x: Math.random() * map.grid[0].length * 16,
          y: Math.random() * map.grid.length * 16,
          vx, vy, life: 2.4 + Math.random() * 1.8, maxLife: 4.2, size, col
        });
      }
    }
    stepParticles(dt);
  }

  function spawnGrassRustle(wx, wy) {
    for (let i = 0; i < 6; i++) {
      addP({
        world: true, x: wx + 4 + Math.random() * 8, y: wy + 8 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 35, vy: -18 - Math.random() * 20,
        life: 0.38, maxLife: 0.38, size: 2, col: i % 2 === 0 ? "#8ee070" : "#429642"
      });
    }
  }

  function spawnJumpDust(wx, wy) {
    for (let i = 0; i < 7; i++) {
      addP({
        world: true, x: wx + 4 + Math.random() * 8, y: wy + 13,
        vx: (Math.random() - 0.5) * 30, vy: -8 - Math.random() * 14,
        life: 0.35, maxLife: 0.35, size: 2, col: i % 2 === 0 ? "#f0dfb9" : "#c7a474"
      });
    }
  }

  function spawnRainbowCrit(x, y) {
    const cols = ["#ff4d6d", "#ffbe0b", "#8ac926", "#00bbf9", "#9b5de5", "#ffffff"];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const spd = 45 + Math.random() * 75;
      addP({
        world: false, x, y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        life: 0.55, maxLife: 0.55, size: i % 3 === 0 ? 4 : 3, col: cols[i % cols.length]
      });
    }
    screenShake = Math.max(screenShake, 8);
    hitFlash = Math.max(hitFlash, 1.0);
  }

  function stepParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.gravity) p.vy += p.gravity * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 24);
    if (hitFlash > 0) hitFlash = Math.max(0, hitFlash - dt * 3.8);
  }

  function drawOverworld(ctx, camX, camY, map, time) {
    if (map.forest) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 248, 180, 0.09)";
      for (let i = 0; i < 5; i++) {
        const bx = ((i * 78 + Math.sin(time * 0.4 + i) * 10) - (camX * 0.3) % 80);
        ctx.beginPath();
        ctx.moveTo(bx, 0); ctx.lineTo(bx + 26, 0); ctx.lineTo(bx - 18, 240); ctx.lineTo(bx - 44, 240);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = "rgba(10, 28, 18, 0.14)";
      ctx.fillRect(0, 0, 320, 14); ctx.fillRect(0, 226, 320, 14);
      ctx.restore();
    } else if (map.outdoor) {
      ctx.fillStyle = "rgba(255, 246, 200, 0.06)";
      ctx.fillRect(0, 0, 320, 80);
    }
    for (const p of particles) {
      if (!p.world) continue;
      const sx = Math.round(p.x - camX);
      const sy = Math.round(p.y - camY);
      if (sx < -4 || sy < -4 || sx > 324 || sy > 244) continue;
      ctx.fillStyle = p.col;
      ctx.fillRect(sx, sy, p.size, p.size);
    }
  }

  const SIGNATURE_VFX = new Set([
    "hyper_beam", "hydro_pump", "solar_beam", "psychic_sig", "blizzard",
    "fire_blast", "thunder", "earthquake", "surf", "fly", "dig", "explosion"
  ]);

  // ---- BATTLE MOVE VFX ----
  function playMove(vfxType, fromPlayer, onDone) {
    const type = vfxType || "tackle";
    const sx = fromPlayer ? 84 : 230;
    const sy = fromPlayer ? 122 : 56;
    const tx = fromPlayer ? 230 : 84;
    const ty = fromPlayer ? 56 : 122;
    const isSig = SIGNATURE_VFX.has(type);
    moveAnim = {
      type, sx, sy, tx, ty,
      fromPlayer,
      t: 0,
      dur: isSig ? 1.05 : 0.65,
      stage2Fired: false,
      onDone
    };

    // Audio cue per VFX
    if (type === "hyper_beam" || type === "solar_beam") GameAudio.sfx("beam");
    else if (type === "hydro_pump" || type === "surf" || type === "water") GameAudio.sfx("water");
    else if (type === "fire_blast" || type === "fire" || type === "dragon") GameAudio.sfx("fire");
    else if (type === "thunder" || type === "electric") GameAudio.sfx("electric");
    else if (type === "blizzard" || type === "ice") GameAudio.sfx("ice");
    else if (type === "psychic_sig" || type === "psychic" || type === "ghost") GameAudio.sfx("psychic");
    else if (type === "earthquake" || type === "dig" || type === "rock") GameAudio.sfx("quake");
    else if (type === "explosion") GameAudio.sfx("explosion");
    else if (type === "fly" || type === "flying" || type === "wind") GameAudio.sfx("fly");
    else if (type === "grass" || type === "bug") GameAudio.sfx("grass");
    else GameAudio.sfx("hit");

    if (isSig) {
      screenShake = type === "earthquake" || type === "explosion" ? 11 : 7;
      hitFlash = 0.85;
    } else if (["tackle","scratch","quick","fighting","rock","fire","water","electric","ice","psychic","dragon"].includes(type)) {
      screenShake = 4;
      hitFlash = 0.45;
    }
  }


  let statusTimer = 0;
  function updateBattleStatus(dt, pm, em, pLeech, eLeech) {
    statusTimer += dt;
    if (statusTimer < 0.14) return;
    statusTimer = 0;
    const emitFor = (mon, cx, cy, isPlayer) => {
      if (!mon || mon.hp <= 0) return;
      if (mon.status === "BRN") {
        addP({
          world: false, x: cx + (Math.random() - 0.5) * 44, y: cy + 16 + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 12, vy: -26 - Math.random() * 20,
          life: 0.55, maxLife: 0.55, size: Math.random() < 0.5 ? 3 : 2,
          col: Math.random() < 0.5 ? "#ff6b35" : "#ffe066"
        });
      } else if (mon.status === "PSN") {
        addP({
          world: false, x: cx + (Math.random() - 0.5) * 42, y: cy + 12 + (Math.random() - 0.5) * 12,
          vx: Math.sin(Math.random() * 6) * 8, vy: -18 - Math.random() * 14,
          life: 0.65, maxLife: 0.65, size: Math.random() < 0.5 ? 4 : 3,
          col: Math.random() < 0.5 ? "#9c36b5" : "#e599f7"
        });
      } else if (mon.status === "PAR") {
        for (let k = 0; k < 2; k++) {
          addP({
            world: false, x: cx + (Math.random() - 0.5) * 50, y: cy + (Math.random() - 0.5) * 38,
            vx: (Math.random() - 0.5) * 65, vy: (Math.random() - 0.5) * 65,
            life: 0.20, maxLife: 0.20, size: 2,
            col: k === 0 ? "#ffe066" : "#ffffff"
          });
        }
      }
      const seeded = isPlayer ? pLeech : eLeech;
      if (seeded && Math.random() < 0.7) {
        const tx = isPlayer ? 230 : 84;
        const ty = isPlayer ? 56 : 122;
        addP({
          world: false, x: cx + (Math.random() - 0.5) * 20, y: cy + (Math.random() - 0.5) * 16,
          vx: (tx - cx) * 1.15, vy: (ty - cy) * 1.15,
          life: 0.78, maxLife: 0.78, size: 3,
          col: Math.random() < 0.5 ? "#69db7c" : "#d8f5a2"
        });
      }
    };
    emitFor(pm, 84, 122, true);
    emitFor(em, 230, 56, false);
  }

  function updateBattle(dt) {
    stepParticles(dt);
    if (!moveAnim) return;
    const a = moveAnim;
    a.t += dt;
    const p = Math.min(1, a.t / a.dur);

    // Emit dynamic particles during move stages
    const { type, sx, sy, tx, ty } = a;
    if (type === "hyper_beam" && p > 0.32 && p < 0.88) {
      const f = Math.random();
      addP({ world: false, x: sx + (tx - sx) * f, y: sy + (ty - sy) * f + (Math.random() - 0.5) * 18, vx: (tx - sx) * 0.6, vy: (Math.random() - 0.5) * 30, life: 0.22, maxLife: 0.22, size: 3, col: Math.random() < 0.5 ? "#ffe066" : "#66f2ff" });
      if (!a.stage2Fired) { a.stage2Fired = true; screenShake = 10; hitFlash = 1.0; }
    } else if (type === "hydro_pump" && p > 0.12 && p < 0.9) {
      for (let i = 0; i < 2; i++) {
        const f = Math.min(1, p * 1.15);
        addP({ world: false, x: sx + (tx - sx) * f + (Math.random() - 0.5) * 10, y: sy + (ty - sy) * f + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 70, vy: (Math.random() - 0.5) * 70, life: 0.28, maxLife: 0.28, size: 3, col: i ? "#ffffff" : "#4cc9f0" });
      }
    } else if (type === "solar_beam") {
      if (p < 0.42) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 34 * (1 - p / 0.42) + 6;
        addP({ world: false, x: sx + Math.cos(ang) * dist, y: sy + Math.sin(ang) * dist, vx: -Math.cos(ang) * 45, vy: -Math.sin(ang) * 45, life: 0.22, maxLife: 0.22, size: 2, col: Math.random() < 0.5 ? "#ffe66d" : "#80ed99" });
      } else if (p < 0.9) {
        if (!a.stage2Fired) { a.stage2Fired = true; screenShake = 8; hitFlash = 0.9; }
        addP({ world: false, x: tx + (Math.random() - 0.5) * 24, y: ty + (Math.random() - 0.5) * 24, vx: (Math.random() - 0.5) * 90, vy: (Math.random() - 0.5) * 90, life: 0.25, maxLife: 0.25, size: 3, col: "#d9ff8c" });
      }
    } else if (type === "fire_blast" && p > 0.2 && p < 0.92) {
      addP({ world: false, x: tx + (Math.random() - 0.5) * 34, y: ty + (Math.random() - 0.5) * 34, vx: (Math.random() - 0.5) * 35, vy: -30 - Math.random() * 40, life: 0.32, maxLife: 0.32, size: 3, col: Math.random() < 0.5 ? "#ff5722" : "#ffeb3b" });
    } else if (type === "blizzard" && p < 0.92) {
      for (let i = 0; i < 3; i++) {
        addP({ world: false, x: 320 * Math.random(), y: Math.random() * 140, vx: -170 - Math.random() * 90, vy: 55 + Math.random() * 45, life: 0.36, maxLife: 0.36, size: i === 0 ? 3 : 2, col: i === 0 ? "#ffffff" : "#a5f3fc" });
      }
    } else if (type === "earthquake" && p < 0.9) {
      screenShake = 10;
      if (Math.random() < 0.7) {
        addP({ world: false, x: 30 + Math.random() * 260, y: 145 + Math.random() * 25, vx: (Math.random() - 0.5) * 40, vy: -70 - Math.random() * 60, gravity: 210, life: 0.45, maxLife: 0.45, size: 4, col: Math.random() < 0.5 ? "#8d6e63" : "#d7ccc8" });
      }
    } else if (type === "explosion" && p > 0.25 && p < 0.85) {
      if (!a.stage2Fired) { a.stage2Fired = true; screenShake = 13; hitFlash = 1.0; }
      for (let i = 0; i < 3; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 110;
        addP({ world: false, x: 160, y: 98, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 0.42, maxLife: 0.42, size: 5, col: ["#ffffff","#ffe066","#ff6b35","#6b7280"][i % 4] });
      }
    } else if (type === "dig" && p > 0.48 && p < 0.88) {
      if (!a.stage2Fired) { a.stage2Fired = true; screenShake = 8; hitFlash = 0.7; }
      addP({ world: false, x: tx + (Math.random() - 0.5) * 26, y: ty + 14, vx: (Math.random() - 0.5) * 75, vy: -80 - Math.random() * 60, gravity: 220, life: 0.38, maxLife: 0.38, size: 4, col: Math.random() < 0.5 ? "#795548" : "#d4a373" });
    } else if (type === "fire" || type === "dragon") {
      const f = Math.min(1, p * 1.25);
      addP({ world: false, x: sx + (tx - sx) * f + (Math.random() - 0.5) * 10, y: sy + (ty - sy) * f + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 32, vy: -18 - Math.random() * 24, life: 0.25, maxLife: 0.25, size: 3, col: type === "dragon" ? (Math.random() < 0.5 ? "#7c4dff" : "#ff5252") : (Math.random() < 0.5 ? "#ff7043" : "#ffe066") });
    } else if (type === "water") {
      const f = Math.min(1, p * 1.25);
      addP({ world: false, x: sx + (tx - sx) * f + (Math.random() - 0.5) * 12, y: sy + (ty - sy) * f + (Math.random() - 0.5) * 12, vx: (Math.random() - 0.5) * 40, vy: (Math.random() - 0.5) * 40, life: 0.25, maxLife: 0.25, size: 3, col: Math.random() < 0.5 ? "#4dabf7" : "#d0ebff" });
    } else if (type === "poison") {
      const f = Math.min(1, p * 1.2);
      addP({ world: false, x: sx + (tx - sx) * f + (Math.random() - 0.5) * 14, y: sy + (ty - sy) * f + (Math.random() - 0.5) * 14, vx: (Math.random() - 0.5) * 20, vy: -22, life: 0.3, maxLife: 0.3, size: 4, col: Math.random() < 0.5 ? "#9c36b5" : "#e599f7" });
    } else if (type === "ice") {
      addP({ world: false, x: tx + (Math.random() - 0.5) * 30, y: ty + (Math.random() - 0.5) * 28, vx: (Math.random() - 0.5) * 35, vy: 12, life: 0.28, maxLife: 0.28, size: 3, col: Math.random() < 0.5 ? "#e0f7ff" : "#5bc0eb" });
    } else if (type === "ghost") {
      addP({ world: false, x: tx + (Math.random() - 0.5) * 32, y: ty + (Math.random() - 0.5) * 24, vx: (Math.random() - 0.5) * 24, vy: -28, life: 0.32, maxLife: 0.32, size: 3, col: Math.random() < 0.5 ? "#5f3dc4" : "#d0bfff" });
    }

    if (p >= 1) {
      const cb = a.onDone;
      moveAnim = null;
      if (cb) cb();
    }
  }

  function drawBeam(ctx, sx, sy, tx, ty, width, outerCol, midCol, coreCol, prog) {
    const steps = 26;
    const maxI = Math.floor(steps * Math.min(1, prog));
    for (let i = 0; i <= maxI; i++) {
      const f = i / steps;
      const x = Math.round(sx + (tx - sx) * f);
      const y = Math.round(sy + (ty - sy) * f);
      const pulse = Math.round(Math.sin(f * 14 + prog * 18) * 3);
      const r1 = width + pulse;
      const r2 = Math.max(2, Math.round(r1 * 0.62));
      const r3 = Math.max(1, Math.round(r1 * 0.3));
      ctx.fillStyle = outerCol; ctx.fillRect(x - r1, y - r1, r1 * 2, r1 * 2);
      ctx.fillStyle = midCol;   ctx.fillRect(x - r2, y - r2, r2 * 2, r2 * 2);
      ctx.fillStyle = coreCol;  ctx.fillRect(x - r3, y - r3, r3 * 2, r3 * 2);
    }
  }

  function drawBattle(ctx) {
    if (moveAnim) {
      const { type, sx, sy, tx, ty, t, dur } = moveAnim;
      const p = Math.min(1, t / dur);

      // ---- 12 BESPOKE MULTI-STAGE SIGNATURE MOVE VFX ----
      if (type === "hyper_beam") {
        // Stage 1 (0..0.35): charging orb with inward energy streaks at the caster
        if (p < 0.35) {
          const cp = p / 0.35;
          const r = Math.round(4 + cp * 12);
          for (let k = 0; k < 8; k++) {
            const ang = k * Math.PI / 4 + cp * 3;
            const d = 30 * (1 - cp) + 8;
            const px = Math.round(sx + Math.cos(ang) * d), py = Math.round(sy + Math.sin(ang) * d);
            ctx.fillStyle = k % 2 ? "#ffe066" : "#ffffff";
            ctx.fillRect(px - 1, py - 1, 3, 3);
          }
          ctx.fillStyle = "#ff8c2a"; ctx.fillRect(sx - r - 2, sy - r - 2, (r + 2) * 2, (r + 2) * 2);
          ctx.fillStyle = "#ffd84a"; ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(sx - Math.round(r * 0.5), sy - Math.round(r * 0.5), Math.max(2, r), Math.max(2, r));
        } else {
          // Stage 2: solid tapered beam (narrow at caster, wide at target) with bright core + energy bands
          const bp = (p - 0.35) / 0.65;
          const grow = Math.min(1, bp / 0.25);
          const fade = bp > 0.85 ? Math.max(0, (1 - bp) / 0.15) : 1;
          const ex = sx + (tx - sx) * grow, ey = sy + (ty - sy) * grow;
          const dx = tx - sx, dy = ty - sy;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len, ny = dx / len;
          const pulse = Math.sin(bp * 40) * 1.5;
          const wS = 4, wE = (15 + pulse) * fade;
          const quad = (a, b, col) => {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.moveTo(sx + nx * a, sy + ny * a);
            ctx.lineTo(ex + nx * b, ey + ny * b);
            ctx.lineTo(ex - nx * b, ey - ny * b);
            ctx.lineTo(sx - nx * a, sy - ny * a);
            ctx.closePath();
            ctx.fill();
          };
          quad(wS + 3, wE + 4, "#ff7a1f");
          quad(wS + 1, wE + 1, "#ffc93c");
          quad(Math.max(1, wS - 1), Math.max(2, wE * 0.55), "#fff6c2");
          quad(1, Math.max(1, wE * 0.25), "#ffffff");
          // travelling energy bands across the beam
          for (let k = 0; k < 5; k++) {
            const f = ((bp * 2.2 + k * 0.2) % 1) * grow;
            const bx = sx + (tx - sx) * f, by = sy + (ty - sy) * f;
            const w = (wS + (wE - wS) * f) + 2;
            ctx.fillStyle = "rgba(255,255,255,0.85)";
            ctx.beginPath();
            ctx.moveTo(bx + nx * w, by + ny * w);
            ctx.lineTo(bx + nx * w + dx / len * 2, by + ny * w + dy / len * 2);
            ctx.lineTo(bx - nx * w + dx / len * 2, by - ny * w + dy / len * 2);
            ctx.lineTo(bx - nx * w, by - ny * w);
            ctx.closePath();
            ctx.fill();
          }
          // hit flash on the target Pokémon
          if (grow >= 1 && bp < 0.9) {
            const fl = Math.floor(bp * 30) % 2 === 0;
            const ir = Math.round(20 + Math.sin(bp * 26) * 6);
            ctx.fillStyle = fl ? "rgba(255,255,255,0.55)" : "rgba(255,236,150,0.45)";
            ctx.fillRect(tx - 30, ty - 30, 60, 60);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(tx - ir, ty - 2, ir * 2, 4);
            ctx.fillRect(tx - 2, ty - ir, 4, ir * 2);
            for (let k = 0; k < 4; k++) {
              const d = Math.round(ir * 0.7);
              ctx.fillStyle = "#ffe066";
              ctx.fillRect(tx + (k < 2 ? d : -d) - 2, ty + (k % 2 ? d : -d) - 2, 4, 4);
            }
          }
        }
      } else if (type === "hydro_pump") {
        // Spiraling twin pressurized water jets + huge foam splash!
        const steps = 22;
        const maxI = Math.floor(steps * Math.min(1, p * 1.5));
        for (let i = 0; i <= maxI; i++) {
          const f = i / steps;
          const bx = sx + (tx - sx) * f;
          const by = sy + (ty - sy) * f;
          const wave = Math.sin(f * Math.PI * 5 - p * 22) * 8;
          ctx.fillStyle = "#1c7ed6"; ctx.fillRect(bx - 7, by - 7 + wave, 14, 14);
          ctx.fillStyle = "#4cc9f0"; ctx.fillRect(bx - 5, by - 5 - wave * 0.6, 10, 10);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(bx - 3, by - 3, 6, 6);
        }
        if (p > 0.45) {
          const sp = (p - 0.45) / 0.55;
          const r = Math.round(12 + sp * 28);
          ctx.strokeStyle = "#e0f7ff"; ctx.lineWidth = 3;
          ctx.strokeRect(tx - r, ty - Math.round(r * 0.7), r * 2, Math.round(r * 1.4));
        }
      } else if (type === "solar_beam") {
        // Stage 1: radiant sun halo above arena; Stage 2: emerald-gold beam!
        ctx.fillStyle = "rgba(255, 240, 130, " + (p < 0.45 ? (p / 0.45 * 0.22).toFixed(2) : "0.14") + ")";
        ctx.fillRect(0, 0, 320, 174);
        if (p < 0.44) {
          const r = Math.round(6 + (p / 0.44) * 16);
          ctx.fillStyle = "#ffd43b"; ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
          ctx.fillStyle = "#fff9db"; ctx.fillRect(sx - Math.round(r * 0.5), sy - Math.round(r * 0.5), r, r);
        } else {
          const bp = (p - 0.44) / 0.56;
          drawBeam(ctx, sx, sy, tx, ty, 11, "#40c057", "#ffe066", "#ffffff", bp * 2.1);
        }
      } else if (type === "psychic_sig") {
        // Expanding concentric magenta-violet psycho rings + inverted wave tint!
        ctx.fillStyle = "rgba(155, 93, 229, " + (Math.sin(p * Math.PI) * 0.28).toFixed(2) + ")";
        ctx.fillRect(0, 0, 320, 174);
        for (let k = 0; k < 5; k++) {
          const rp = ((p * 2.2 + k * 0.2) % 1);
          const rx = Math.round(sx + (tx - sx) * rp);
          const ry = Math.round(sy + (ty - sy) * rp + Math.sin(rp * 12) * 8);
          const rad = 8 + Math.round(rp * 22);
          ctx.strokeStyle = k % 2 === 0 ? "#ff66c4" : "#b197fc";
          ctx.lineWidth = 2;
          ctx.strokeRect(rx - rad, ry - rad, rad * 2, rad * 2);
        }
        if (p > 0.5) {
          const ir = Math.round(((p - 0.5) / 0.5) * 34);
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
          ctx.strokeRect(tx - ir, ty - ir, ir * 2, ir * 2);
        }
      } else if (type === "blizzard") {
        // Frost-blue squall + spinning diamond ice crystals!
        ctx.fillStyle = "rgba(165, 243, 252, " + (Math.sin(p * Math.PI) * 0.34).toFixed(2) + ")";
        ctx.fillRect(0, 0, 320, 174);
        for (let k = 0; k < 8; k++) {
          const cx = Math.round((340 - ((p * 340 + k * 48) % 360)));
          const cy = Math.round(24 + ((k * 31 + p * 70) % 130));
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(cx - 5, cy - 1, 10, 2);
          ctx.fillRect(cx - 1, cy - 5, 2, 10);
          ctx.fillStyle = "#74c0fc";
          ctx.fillRect(cx - 3, cy - 3, 6, 6);
        }
      } else if (type === "fire_blast") {
        // Stage 1: fireball travels; Stage 2: the '大' flame sigil drawn as thin flame strokes
        // (orange edge, yellow body, white-hot core) with open gaps so the target stays visible,
        // licking flame tips and rising embers.
        if (p < 0.30) {
          const f = p / 0.30;
          const fx = Math.round(sx + (tx - sx) * f);
          const fy = Math.round(sy + (ty - sy) * f);
          const fl = Math.floor(p * 40) % 2;
          ctx.fillStyle = "#e8590c"; ctx.fillRect(fx - 7, fy - 6, 14, 13);
          ctx.fillRect(fx - 3, fy - 11 - fl * 2, 5, 6);
          ctx.fillStyle = "#ffa62b"; ctx.fillRect(fx - 5, fy - 4, 10, 9);
          ctx.fillStyle = "#ffe066"; ctx.fillRect(fx - 3, fy - 2, 6, 5);
          ctx.fillStyle = "#fffbe6"; ctx.fillRect(fx - 1, fy - 1, 3, 3);
        } else {
          const bp = Math.min(1, (p - 0.30) / 0.35);
          const sc = 0.6 + bp * 0.4;
          const fade = p > 0.9 ? Math.max(0, (1 - p) / 0.1) : 1;
          const tick = Math.floor(p * 30);
          // 大 strokes in local units: top stem, horizontal bar, left leg, right leg
          const strokes = [
            [[0, -30], [0, -12]],
            [[-28, -12], [28, -12]],
            [[0, -12], [-8, 4], [-18, 16], [-28, 26]],
            [[0, -12], [8, 4], [18, 16], [28, 26]]
          ];
          const pts = [];
          strokes.forEach((st, si) => {
            for (let s = 1; s < st.length; s++) {
              const [x1, y1] = st[s - 1], [x2, y2] = st[s];
              const len = Math.hypot(x2 - x1, y2 - y1);
              const n = Math.max(1, Math.round(len));
              for (let i = 0; i <= n; i++) {
                const f = i / n;
                pts.push([x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, si]);
              }
            }
          });
          ctx.save();
          ctx.globalAlpha = fade;
          const put = (x, y, w, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(tx + x * sc) - Math.floor(w / 2), Math.round(ty + y * sc) - Math.floor(w / 2), w, w); };
          // outer flame edge, slightly flickering upward
          pts.forEach(([x, y, si], i) => {
            const flick = ((i + tick + si) % 4 === 0) ? -1 : 0;
            put(x, y + flick, 5, "#e8590c");
          });
          pts.forEach(([x, y]) => put(x, y, 3, "#ffa62b"));
          pts.forEach(([x, y], i) => { if ((i + tick) % 5 !== 0) put(x, y, 2, "#ffe066"); });
          pts.forEach(([x, y], i) => { if (i % 2 === 0) put(x, y, 1, "#fffbe6"); });
          // licking flame tips at the five stroke ends
          const tips = [[0, -31], [-29, -12], [29, -12], [-29, 27], [29, 27]];
          tips.forEach(([x, y], k) => {
            const h = 5 + ((tick + k) % 3) * 2;
            const sway = ((tick + k) % 2) ? 1 : -1;
            const bx = Math.round(tx + x * sc), by = Math.round(ty + y * sc);
            ctx.fillStyle = "#e8590c"; ctx.fillRect(bx - 2, by - h, 4, h);
            ctx.fillRect(bx - 1 + sway, by - h - 3, 2, 3);
            ctx.fillStyle = "#ffd43b"; ctx.fillRect(bx - 1, by - h + 1, 2, h - 2);
          });
          // rising embers
          for (let k = 0; k < 10; k++) {
            const life = ((p - 0.30) * 2.2 + k * 0.1) % 1;
            const ex = Math.round(tx + (((k * 13) % 60) - 30) * sc + Math.sin(life * 6 + k) * 3);
            const ey = Math.round(ty + 28 * sc - life * 64);
            ctx.fillStyle = k % 3 === 0 ? "#fff3bf" : (k % 3 === 1 ? "#ffd43b" : "#ff922b");
            ctx.fillRect(ex, ey, life > 0.7 ? 1 : 2, life > 0.7 ? 1 : 2);
          }
          ctx.restore();
        }
      } else if (type === "thunder") {
        // Full-screen strobe flashes, then a jagged bolt from the top of the screen into the target's center
        const flashOn = (p < 0.10) || (p > 0.22 && p < 0.30) || (p > 0.40 && p < 0.46);
        if (flashOn) {
          ctx.fillStyle = "rgba(255,255,240,0.72)";
          ctx.fillRect(0, 0, 320, 240);
        } else if (p < 0.62) {
          ctx.fillStyle = "rgba(14, 12, 40, 0.38)";
          ctx.fillRect(0, 0, 320, 240);
        }
        if (p > 0.08 && p < 0.85) {
          const cx = tx, cy = ty; // center of the target Pokémon sprite
          const flick = Math.floor(p * 36);
          const pts = [];
          const segs = 9;
          for (let i = 0; i <= segs; i++) {
            const f = i / segs;
            const y = Math.round(cy * f);
            const jitter = i === segs ? 0 : (((i * 7 + flick * 3) % 5) - 2) * 4;
            const startX = cx + (((flick % 3) - 1) * 10);
            pts.push([Math.round(startX + (cx - startX) * f + jitter), y]);
          }
          const stroke = (w, col) => {
            ctx.fillStyle = col;
            for (let i = 1; i < pts.length; i++) {
              const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
              const steps = Math.max(1, Math.abs(y1 - y0));
              for (let s = 0; s <= steps; s++) {
                const f = s / steps;
                const x = Math.round(x0 + (x1 - x0) * f), y = Math.round(y0 + (y1 - y0) * f);
                ctx.fillRect(x - Math.floor(w / 2), y, w, 1);
              }
              ctx.fillRect(Math.min(x0, x1) - Math.floor(w / 2), y1, Math.abs(x1 - x0) + w, w > 4 ? 3 : 2);
            }
          };
          stroke(9, "#f2b705");
          stroke(5, "#ffe45c");
          stroke(2, "#ffffff");
          // side forks branching off the main bolt
          for (const [fi, dir] of [[3, -1], [6, 1]]) {
            const [fx, fy] = pts[fi];
            for (let s = 0; s < 5; s++) {
              ctx.fillStyle = s % 2 ? "#ffe45c" : "#ffffff";
              ctx.fillRect(fx + dir * s * 3, fy + s * 2, 3, 2);
            }
          }
          // impact burst at the target center + ground spark ring
          if (p > 0.2) {
            const ir = Math.round(10 + Math.abs(Math.sin(p * 22)) * 10);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(cx - ir, cy - 2, ir * 2, 4);
            ctx.fillRect(cx - 2, cy - ir, 4, ir * 2);
            ctx.fillStyle = "#ffe45c";
            ctx.fillRect(cx - 6, cy - 6, 12, 12);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(cx - 3, cy - 3, 6, 6);
            for (let k = 0; k < 6; k++) {
              const a = k * Math.PI / 3 + p * 6;
              ctx.fillStyle = k % 2 ? "#fff6b0" : "#ffd43b";
              ctx.fillRect(Math.round(cx + Math.cos(a) * (ir + 6)), Math.round(cy + 22 + Math.sin(a) * 4), 3, 2);
            }
          }
        }
      } else if (type === "earthquake") {
        // Jagged brown/ochre tectonic fissures erupting across the battlefield!
        for (let k = 0; k < 5; k++) {
          const fx = 28 + k * 64;
          const fh = Math.round(Math.sin(p * Math.PI) * (36 + (k % 2) * 16));
          ctx.fillStyle = "#3e2723"; ctx.fillRect(fx - 4, 168 - fh, 8, fh);
          ctx.fillStyle = "#8d6e63"; ctx.fillRect(fx - 10, 166 - Math.round(fh * 0.6), 20, Math.round(fh * 0.6));
          ctx.fillStyle = "#d7ccc8"; ctx.fillRect(fx - 6, 166 - Math.round(fh * 0.4), 5, 5);
        }
      } else if (type === "surf") {
        // Curling pixel tidal wave: rises on the caster's side and sweeps across to the target.
        const dir = moveAnim.fromPlayer === false ? -1 : 1;
        const crestX = dir === 1 ? Math.round(-30 + p * 330) : Math.round(350 - p * 330);
        const topLimit = 0, botY = 170;
        const H = 62;            // wave height
        const bodyLen = 120;     // trailing body length
        const alpha = p > 0.85 ? Math.max(0, (1 - p) / 0.15) : 1;
        ctx.save();
        ctx.globalAlpha = alpha;
        // sea swell behind the wave along the ground line
        ctx.fillStyle = "rgba(28, 110, 190, 0.55)";
        for (let x = 0; x < 320; x += 2) {
          const behind = dir === 1 ? x < crestX : x > crestX;
          if (!behind) continue;
          const wob = Math.round(Math.sin(x * 0.18 + p * 20) * 2);
          ctx.fillRect(x, botY - 8 + wob, 2, 8 - wob);
        }
        for (let i = 0; i < bodyLen; i++) {
          // i = 0 at leading crest, grows backward
          const x = crestX - dir * i;
          if (x < -2 || x > 320) continue;
          let h;
          if (i < 10) h = H * (0.55 + 0.45 * (i / 10));          // front face rising to crest
          else h = H * Math.max(0.18, 1 - (i - 10) / (bodyLen - 10)); // trailing slope
          h = Math.round(h + Math.sin(i * 0.25 - p * 18) * 1.5);
          const top = botY - h;
          // deep base, mid body, lit face
          ctx.fillStyle = "#1558a8"; ctx.fillRect(x, top, 1, h);
          ctx.fillStyle = "#2b86d6"; ctx.fillRect(x, top + 3, 1, Math.max(0, h - 3));
          ctx.fillStyle = "#5cc4f0"; ctx.fillRect(x, top + 6, 1, Math.max(0, Math.round(h * 0.45)));
          // foam crest line
          ctx.fillStyle = "#ffffff"; ctx.fillRect(x, top, 1, 3);
          ctx.fillStyle = "#d8f4ff"; ctx.fillRect(x, top + 3, 1, 1);
        }
        // curling lip: the crest hooks forward over the front face
        for (let k = 0; k < 16; k++) {
          const a = Math.PI * (0.05 + 0.95 * (k / 15));
          const rx = 13, ry = 15;
          const lx = Math.round(crestX + dir * (Math.cos(a) * rx + 2));
          const ly = Math.round(botY - H + 8 - Math.sin(a) * ry + 6);
          if (ly < topLimit) continue;
          ctx.fillStyle = "#1f6fc4"; ctx.fillRect(lx - 3, ly - 3, 7, 7);
          ctx.fillStyle = "#7fd3f5"; ctx.fillRect(lx - 2, ly - 2, 5, 5);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(lx - 1, ly - 2, 3, 2);
        }
        // hollow under the curl (darker water)
        ctx.fillStyle = "#0f4488";
        ctx.fillRect(crestX + dir * 4 - (dir === 1 ? 0 : 8), botY - H + 18, 8, 12);
        // spray droplets flung ahead of the crest
        for (let k = 0; k < 9; k++) {
          const sp = (k * 0.11 + p * 1.7) % 1;
          const dxs = Math.round(crestX + dir * (14 + sp * 26 + (k % 3) * 4));
          const dys = Math.round(botY - H + 4 - Math.sin(sp * Math.PI) * (18 + (k % 4) * 4) + sp * 20);
          if (dxs < 0 || dxs > 318 || dys < 0 || dys > botY) continue;
          ctx.fillStyle = k % 3 === 0 ? "#ffffff" : "#bfeaff";
          ctx.fillRect(dxs, dys, k % 2 ? 2 : 3, 2);
        }
        // foam wash at the base
        for (let k = 0; k < 14; k++) {
          const fx = crestX - dir * k * 8;
          if (fx < 0 || fx > 318) continue;
          ctx.fillStyle = "rgba(255,255,255,0.8)";
          ctx.fillRect(fx, botY - 3 + ((k + Math.floor(p * 20)) % 2), 5, 2);
        }
        ctx.restore();
      } else if (type === "fly") {
        // Swooping diagonal dive streaks from top sky onto target + sonic impact ring!
        if (p < 0.55) {
          const dp = p / 0.55;
          const fx = Math.round(tx + (1 - dp) * 90);
          const fy = Math.round(-20 + dp * (ty + 20));
          for (let k = 0; k < 5; k++) {
            ctx.fillStyle = k === 0 ? "#ffffff" : "#a5d8ff";
            ctx.fillRect(fx + k * 8, fy - k * 8, 10 - k, 10 - k);
          }
        } else {
          const ip = (p - 0.55) / 0.45;
          const r = Math.round(ip * 34);
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
          ctx.strokeRect(tx - r, ty - r, r * 2, r * 2);
        }
      } else if (type === "dig") {
        // Subterranean tunnel rumble -> explosive earth column under target!
        if (p < 0.48) {
          const dx = Math.round(sx + (tx - sx) * (p / 0.48));
          ctx.fillStyle = "#6d4c41"; ctx.fillRect(dx - 10, 152, 20, 12);
          ctx.fillStyle = "#d4a373"; ctx.fillRect(dx - 6, 148, 12, 6);
        } else {
          const ep = (p - 0.48) / 0.52;
          const h = Math.round(Math.sin(ep * Math.PI) * 52);
          ctx.fillStyle = "#5d4037"; ctx.fillRect(tx - 16, ty + 20 - h, 32, h);
          ctx.fillStyle = "#a1887f"; ctx.fillRect(tx - 10, ty + 20 - h, 20, Math.round(h * 0.7));
          ctx.fillStyle = "#ffe0b2"; ctx.fillRect(tx - 6, ty + 20 - h, 12, 6);
        }
      } else if (type === "explosion") {
        // Blinding core expansion -> shockwave ring -> smoke flash!
        const cx = 160, cy = 98;
        if (p < 0.35) {
          const r = Math.round((p / 0.35) * 44);
          ctx.fillStyle = "#ff6b35"; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(cx - Math.round(r * 0.65), cy - Math.round(r * 0.65), Math.round(r * 1.3), Math.round(r * 1.3));
        } else {
          const ep = (p - 0.35) / 0.65;
          const r = Math.round(44 + ep * 120);
          ctx.fillStyle = "rgba(255, 244, 214, " + Math.max(0, 0.7 - ep * 0.7).toFixed(2) + ")";
          ctx.fillRect(0, 0, 320, 174);
          ctx.strokeStyle = "#ffe066"; ctx.lineWidth = 4;
          ctx.strokeRect(cx - r, cy - Math.round(r * 0.7), r * 2, Math.round(r * 1.4));
        }
      }
      // ---- UPGRADED GENERIC PER-TYPE VFX ----
      else if (type === "tackle" || type === "quick" || type === "fighting") {
        if (p > 0.3) {
          const r = Math.round((p - 0.3) * 38);
          ctx.strokeStyle = type === "fighting" ? "#ff6b6b" : "#ffffff";
          ctx.lineWidth = 2;
          ctx.strokeRect(tx - r, ty - r, r * 2, r * 2);
          ctx.fillStyle = type === "fighting" ? "#ff8787" : "#ffe066";
          ctx.fillRect(tx - 7, ty - 7, 14, 14);
        }
      } else if (type === "scratch" || type === "flying") {
        const len = Math.round(Math.min(1, p * 1.8) * 30);
        for (let k = -1; k <= 1; k++) {
          for (let i = 0; i < len; i += 2) {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(tx - 15 + i + k * 6, ty - 15 + i - k * 3, 3, 3);
            ctx.fillStyle = type === "flying" ? "#74c0fc" : "#ff4d5a";
            ctx.fillRect(tx - 14 + i + k * 6, ty - 14 + i - k * 3, 2, 2);
          }
        }
      } else if (type === "electric") {
        if (p > 0.1 && p < 0.85) {
          let bx = tx;
          for (let y = 0; y < ty + 10; y += 6) {
            const nx = tx + (((y * 7) % 13) - 6);
            ctx.fillStyle = "#ffd43b"; ctx.fillRect(Math.min(bx, nx), y, Math.abs(nx - bx) + 4, 6);
            ctx.fillStyle = "#ffffff"; ctx.fillRect(nx - 1, y, 3, 6);
            bx = nx;
          }
        }
      } else if (type === "grass" || type === "bug") {
        for (let v = 0; v < 2; v++) {
          const prog = Math.min(1, p * 1.6);
          const steps = 14;
          for (let i = 0; i < steps * prog; i++) {
            const f = i / steps;
            const vx = sx + (tx - sx) * f;
            const vy = sy + (ty - sy) * f + Math.sin(f * Math.PI * 3 + v * 2) * 10;
            ctx.fillStyle = type === "bug" ? "#94d82d" : "#2b8a3e";
            ctx.fillRect(vx - 2, vy - 2, 5, 5);
            ctx.fillStyle = "#d8f5a2";
            ctx.fillRect(vx - 1, vy - 1, 3, 2);
          }
        }
      } else if (type === "psychic") {
        for (let k = 0; k < 3; k++) {
          const f = Math.min(1, p * 1.3 - k * 0.15);
          if (f > 0) {
            const rx = sx + (tx - sx) * f;
            const ry = sy + (ty - sy) * f;
            ctx.strokeStyle = k % 2 ? "#f06595" : "#cc5de8"; ctx.lineWidth = 2;
            ctx.strokeRect(rx - 10, ry - 10, 20, 20);
          }
        }
      } else if (type === "ice") {
        for (let k = 0; k < 5; k++) {
          const f = Math.min(1, p * 1.4 - k * 0.1);
          if (f > 0) {
            const ix = Math.round(sx + (tx - sx) * f + (k - 2) * 6);
            const iy = Math.round(sy + (ty - sy) * f + ((k % 2) - 0.5) * 10);
            ctx.fillStyle = "#74c0fc"; ctx.fillRect(ix - 4, iy - 4, 8, 8);
            ctx.fillStyle = "#ffffff"; ctx.fillRect(ix - 2, iy - 2, 4, 4);
          }
        }
      } else if (type === "ghost") {
        const r = 10 + Math.round(Math.sin(p * Math.PI * 4) * 8);
        ctx.fillStyle = "rgba(95, 61, 196, 0.45)";
        ctx.fillRect(tx - r, ty - r, r * 2, r * 2);
      } else if (type === "rock") {
        for (let k = 0; k < 3; k++) {
          const ry = Math.round(-10 + (ty + 18) * Math.min(1, p * 1.4 - k * 0.12));
          const rx = tx + (k - 1) * 12;
          if (ry > 0) {
            ctx.fillStyle = "#5c5449"; ctx.fillRect(rx - 5, ry - 5, 10, 10);
            ctx.fillStyle = "#a39887"; ctx.fillRect(rx - 4, ry - 4, 7, 7);
            ctx.fillStyle = "#d9d0c1"; ctx.fillRect(rx - 3, ry - 3, 3, 3);
          }
        }
      } else if (type === "wind" || type === "sand") {
        for (let i = 0; i < 6; i++) {
          const f = Math.min(1, p * 1.4);
          const wx = sx + (tx - sx) * f + (i - 3) * 4;
          const wy = sy + (ty - sy) * f + Math.sin(p * 16 + i) * 10;
          ctx.fillStyle = type === "sand" ? "#e9c46a" : "#e0f7ff";
          ctx.fillRect(wx - 5, wy, 10, 2);
        }
      } else if (type === "bide") {
        const r = 14 + Math.round(Math.sin(p * Math.PI * 6) * 6);
        ctx.fillStyle = "rgba(255, 64, 64, 0.35)";
        ctx.fillRect(tx - r, ty - r, r * 2, r * 2);
      } else if (type === "growl" || type === "leer" || type === "tailwhip" || type === "buff") {
        const cx = type === "buff" ? sx : tx;
        const cy = type === "buff" ? sy : ty;
        const r = Math.round(p * 24);
        ctx.strokeStyle = type === "leer" ? "#ff4d4d" : type === "buff" ? "#66d9ff" : "#ffe066";
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - r, cy - r, r * 2, r * 2);
      } else if (type === "string") {
        ctx.fillStyle = "#ffffff";
        for (let i = 0; i < 6; i++) {
          const f = Math.min(1, p * 1.4);
          const wx = sx + (tx - sx) * f;
          const wy = sy + (ty - sy) * f + (i - 3) * 4;
          ctx.fillRect(wx - 4, wy, 8, 1);
        }
      }
    }

    for (const p of particles) {
      if (p.world) continue;
      ctx.fillStyle = p.col;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }

    if (hitFlash > 0) {
      ctx.fillStyle = "rgba(255,255,255," + Math.min(0.45, hitFlash * 0.45).toFixed(2) + ")";
      ctx.fillRect(0, 0, 320, 174);
    }
  }

  function getShakeOffset() {
    if (screenShake <= 0) return [0, 0];
    return [
      Math.round((Math.random() - 0.5) * screenShake),
      Math.round((Math.random() - 0.5) * screenShake)
    ];
  }

  function clear() {
    particles.length = 0;
    moveAnim = null;
    screenShake = 0;
    hitFlash = 0;
  }

  return {
    updateOverworld, drawOverworld, spawnGrassRustle, spawnJumpDust, spawnRainbowCrit,
    playMove, updateBattle, updateBattleStatus, drawBattle, getShakeOffset, clear, SIGNATURE_VFX
  };
})();
