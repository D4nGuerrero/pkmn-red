// Original WebAudio API Chiptune Synthesizer & SFX (zero external audio files)
window.GameAudio = (function() {
  let ctx = null;
  let muted = false;
  let currentTrack = null;
  let seqTimer = null;
  let stepIdx = 0;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type = "square", vol = 0.08, delay = 0, slideTo = null) {
    const c = ensureCtx();
    if (!c || freq <= 0) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur, vol = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const g = c.createGain();
    const t0 = c.currentTime + delay;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(g);
    g.connect(c.destination);
    src.start(t0);
  }

  // Original gentle chiptune loops (note frequencies in Hz, 0 = rest)
  const N = {
    C3:130.8, D3:146.8, E3:164.8, F3:174.6, G3:196.0, A3:220.0, B3:246.9,
    C4:261.6, D4:293.7, E4:329.6, F4:349.2, Fs4:370.0, G4:392.0, A4:440.0, Bb4:466.2, B4:493.9,
    C5:523.3, D5:587.3, E5:659.3, F5:698.5, Fs5:740.0, G5:784.0, A5:880.0, B5:987.8, C6:1046.5
  };

  const TRACKS = {
    intro: {
      tempo: 135,
      melody: [N.C5,0,N.G5,0, N.C6,0,N.G5,N.E5, N.D5,0,N.A5,0, N.B5,0,0,0,
               N.E4,N.E4,N.G4,N.A4, N.Bb4,0,N.A4,N.G4, N.E4,N.G4,N.Bb4,N.D5, N.E5,0,N.C5,N.B4,
               N.A4,N.C5,N.E5,N.G5, N.Fs5,N.E5,N.D5,N.C5, N.B4,N.D5,N.Fs5,N.A5, N.G5,0,N.B5,0],
      bass:   [N.C3,0,N.G3,0, N.C3,0,N.G3,0, N.D3,0,N.A3,0, N.G3,0,N.D3,0,
               N.E3,N.E3,N.B3,N.E3, N.G3,N.E3,N.D3,N.B3, N.E3,N.E3,N.G3,N.B3, N.C3,N.G3,N.E3,N.D3,
               N.A3,N.E3,N.A3,N.C3, N.D3,N.A3,N.D3,N.A3, N.G3,N.D3,N.G3,N.B3, N.G3,N.D3,N.G3,0]
    },
    title: {
      tempo: 170,
      melody: [N.G4,0,N.C5,N.D5, N.E5,0,N.G5,0, N.F5,N.E5,N.D5,N.C5, N.D5,0,N.G4,0,
               N.E4,N.G4,N.C5,N.E5, N.G5,0,N.A5,N.G5, N.F5,N.D5,N.E5,N.C5, N.D5,0,0,0],
      bass:   [N.C3,0,N.G3,0, N.C3,0,N.G3,0, N.F3,0,N.C3,0, N.G3,0,N.D3,0,
               N.A3,0,N.E3,0, N.C3,0,N.G3,0, N.F3,0,N.G3,0, N.C3,0,N.G3,0]
    },
    town: {
      tempo: 230,
      melody: [N.G4,N.A4,N.B4,N.D5, N.C5,0,N.B4,N.A4, N.G4,0,N.E4,N.G4, N.A4,0,0,0,
               N.D5,N.C5,N.B4,N.A4, N.B4,0,N.G4,N.E4, N.Fs4,N.G4,N.A4,N.Fs4, N.G4,0,0,0],
      bass:   [N.G3,0,N.D3,0, N.C3,0,N.G3,0, N.E3,0,N.B3,0, N.D3,0,N.A3,0,
               N.G3,0,N.D3,0, N.E3,0,N.C3,0, N.D3,0,N.A3,0, N.G3,0,N.D3,0]
    },
    route: {
      tempo: 150,
      melody: [N.C5,N.D5,N.E5,0, N.G5,N.E5,N.D5,N.C5, N.A4,N.C5,N.D5,0, N.E5,0,N.D5,0,
               N.C5,N.E5,N.G5,0, N.A5,N.G5,N.E5,N.C5, N.D5,N.E5,N.D5,N.B4, N.C5,0,0,0],
      bass:   [N.C3,N.G3,N.C3,N.G3, N.C3,N.G3,N.E3,N.G3, N.F3,N.C3,N.F3,N.C3, N.G3,N.D3,N.G3,N.D3,
               N.C3,N.G3,N.C3,N.G3, N.F3,N.C3,N.A3,N.C3, N.G3,N.D3,N.G3,N.B3, N.C3,N.G3,N.C3,0]
    },
    forest: {
      tempo: 210,
      melody: [N.E4,0,N.G4,N.A4, N.B4,0,N.A4,N.G4, N.Fs4,0,N.E4,0, N.D4,0,N.E4,0,
               N.G4,0,N.B4,N.C5, N.B4,0,N.A4,N.G4, N.Fs4,N.G4,N.E4,0, 0,0,0,0],
      bass:   [N.E3,0,0,N.B3, N.E3,0,0,N.B3, N.D3,0,0,N.A3, N.E3,0,0,N.B3,
               N.C3,0,0,N.G3, N.B3,0,0,N.Fs4/2, N.E3,0,N.B3,0, N.E3,0,0,0]
    },
    gym: {
      tempo: 155,
      melody: [N.D4,N.D4,N.A4,0, N.G4,N.F4,N.E4,N.D4, N.F4,N.G4,N.A4,0, N.C5,N.A4,N.G4,0,
               N.D5,0,N.C5,N.A4, N.Bb4,N.A4,N.G4,N.F4, N.E4,N.F4,N.G4,N.E4, N.D4,0,0,0],
      bass:   [N.D3,N.A3,N.D3,N.A3, N.G3,N.D3,N.A3,N.E3, N.F3,N.C3,N.F3,N.C3, N.C3,N.G3,N.A3,N.E3,
               N.D3,N.A3,N.F3,N.A3, N.G3,N.D3,N.F3,N.C3, N.A3,N.E3,N.A3,N.E3, N.D3,N.A3,N.D3,0]
    },
    city: {
      tempo: 185,
      melody: [N.E5,N.G5,N.A5,0, N.G5,N.E5,N.D5,N.C5, N.D5,N.E5,N.G5,0, N.E5,0,N.D5,0,
               N.C5,N.E5,N.G5,N.C6, N.B5,N.A5,N.G5,N.E5, N.F5,N.D5,N.E5,N.C5, N.D5,0,0,0],
      bass:   [N.C3,0,N.G3,0, N.A3,0,N.E3,0, N.F3,0,N.C3,0, N.G3,0,N.D3,0,
               N.C3,0,N.G3,0, N.E3,0,N.B3,0, N.F3,0,N.G3,0, N.C3,0,N.G3,0]
    },
    cave: {
      tempo: 255,
      melody: [N.D4,0,N.F4,0, N.E4,0,0,N.D4, N.C4,0,N.D4,0, N.A3||110,0,0,0,
               N.F4,0,N.E4,0, N.D4,0,N.C4,0, N.E4,0,N.D4,0, 0,0,0,0],
      bass:   [N.D3,0,0,N.A3, N.D3,0,0,N.G3, N.C3,0,0,N.G3, N.D3,0,0,0,
               N.Bb4/4,0,0,N.F3, N.A3,0,0,N.E3, N.D3,0,0,N.A3, N.D3,0,0,0]
    },
    lavender: {
      tempo: 280,
      melody: [N.C6,0,N.G5,0, N.B5,0,N.Fs5,0, N.C6,0,N.G5,0, N.E5,0,0,0,
               N.B5,0,N.Fs5,0, N.A5,0,N.E5,0, N.G5,0,N.D5,0, N.E5,0,0,0],
      bass:   [N.E3,0,0,0, N.E3,0,0,0, N.C3,0,0,0, N.B3,0,0,0,
               N.A3,0,0,0, N.G3,0,0,0, N.Fs4/2,0,0,0, N.E3,0,0,0],
      wave: "triangle"
    },
    surf: {
      tempo: 195,
      melody: [N.G4,N.C5,N.E5, N.G5,N.E5,N.C5, N.A4,N.D5,N.F5, N.A5,N.F5,N.D5,
               N.B4,N.D5,N.G5, N.F5,N.D5,N.B4, N.C5,N.E5,N.G5, N.E5,0,0],
      bass:   [N.C3,N.G3,N.E3, N.C3,N.G3,N.E3, N.F3,N.C3,N.A3, N.F3,N.C3,N.A3,
               N.G3,N.D3,N.B3, N.G3,N.D3,N.B3, N.C3,N.G3,N.E3, N.C3,0,0]
    },
    bike: {
      tempo: 118,
      melody: [N.C5,N.E5,N.G5,N.C6, N.A5,N.G5,N.E5,N.C5, N.D5,N.F5,N.A5,N.G5, N.F5,N.E5,N.D5,0,
               N.E5,N.G5,N.C6,N.B5, N.A5,N.G5,N.F5,N.E5, N.D5,N.G5,N.B4,N.D5, N.C5,0,N.G5,0],
      bass:   [N.C3,N.G3,N.C3,N.G3, N.F3,N.C3,N.F3,N.C3, N.D3,N.A3,N.G3,N.D3, N.G3,N.D3,N.G3,N.B3,
               N.C3,N.G3,N.E3,N.G3, N.F3,N.C3,N.A3,N.C3, N.G3,N.D3,N.G3,N.B3, N.C3,N.G3,N.C3,0]
    },
    e4_battle: {
      tempo: 105,
      melody: [N.D5,N.D5,N.F5,N.A5, N.G5,N.F5,N.E5,N.D5, N.C5,N.E5,N.G5,N.Bb4*2, N.A5,0,N.E5,0,
               N.F5,N.A5,N.C6,N.A5, N.G5,N.F5,N.E5,N.C5, N.D5,N.F5,N.E5,N.C5, N.D5,0,N.A4,0],
      bass:   [N.D3,N.A3,N.D3,N.A3, N.Bb4/4,N.F3,N.Bb4/4,N.F3, N.C3,N.G3,N.C3,N.G3, N.A3,N.E3,N.A3,N.E3,
               N.F3,N.C3,N.F3,N.C3, N.G3,N.D3,N.C3,N.G3, N.D3,N.A3,N.A3,N.E3, N.D3,N.A3,N.D3,N.A3]
    },
    champion_battle: {
      tempo: 96,
      melody: [N.E5,N.G5,N.B5,N.E5, N.A5,N.G5,N.Fs5,N.E5, N.D5,N.Fs5,N.A5,N.D5, N.G5,N.Fs5,N.E5,N.D5,
               N.C5,N.E5,N.G5,N.C6, N.B5,N.A5,N.G5,N.Fs5, N.E5,N.G5,N.B5,N.C6, N.B5,0,N.E5,0],
      bass:   [N.E3,N.B3,N.E3,N.B3, N.E3,N.B3,N.D3,N.B3, N.D3,N.A3,N.D3,N.A3, N.G3,N.D3,N.G3,N.B3,
               N.C3,N.G3,N.C3,N.G3, N.A3,N.E3,N.B3,N.Fs4/2, N.E3,N.B3,N.G3,N.B3, N.E3,N.B3,N.E3,N.B3]
    },
    mew_lullaby: {
      tempo: 300,
      melody: [N.E5,0,N.G5,0, N.B5,0,N.A5,0, N.G5,0,N.E5,0, N.D5,0,0,0,
               N.C5,0,N.E5,0, N.G5,0,N.Fs5,0, N.E5,0,N.B4,0, N.E5,0,0,0],
      bass:   [N.E3,0,0,0, N.B3,0,0,0, N.C3,0,0,0, N.G3,0,0,0,
               N.A3,0,0,0, N.E3,0,0,0, N.B3,0,0,0, N.E3,0,0,0],
      wave: "triangle"
    },
    battle: {
      tempo: 115,
      melody: [N.E5,N.D5,N.C5,N.B4, N.A4,N.C5,N.E5,0, N.G5,N.Fs5,N.E5,N.D5, N.E5,0,N.B4,0,
               N.C5,N.D5,N.E5,N.G5, N.A5,N.G5,N.E5,N.C5, N.D5,N.C5,N.B4,N.A4, N.B4,0,N.E5,0],
      bass:   [N.A3,N.E3,N.A3,N.E3, N.A3,N.E3,N.A3,N.C3, N.G3,N.D3,N.G3,N.D3, N.E3,N.B3,N.E3,N.B3,
               N.F3,N.C3,N.F3,N.C3, N.C3,N.G3,N.C3,N.G3, N.D3,N.A3,N.E3,N.B3, N.E3,N.B3,N.E3,N.G3]
    }
  };

  function playMusic(name) {
    if (currentTrack === name && seqTimer) return;
    stopMusic();
    currentTrack = name;
    const t = TRACKS[name];
    if (!t) return;
    stepIdx = 0;
    seqTimer = setInterval(() => {
      if (muted || !ctx || ctx.state !== "running") return;
      const m = t.melody[stepIdx % t.melody.length];
      const b = t.bass[stepIdx % t.bass.length];
      const dur = (t.tempo / 1000) * 0.85;
      if (m) tone(m, dur, t.wave || "square", t.wave === "triangle" ? 0.055 : 0.032);
      if (b) tone(b, dur, "triangle", 0.045);
      stepIdx++;
    }, t.tempo);
  }

  function stopMusic() {
    if (seqTimer) { clearInterval(seqTimer); seqTimer = null; }
    currentTrack = null;
  }

  // One-shot creature effects. The animation supplies the playhead so a skip,
  // pause or late audio unlock cannot leave a cry queued behind the title.
  let introSource = null;
  let introBuffer = null;
  function stopIntroSound() {
    if (introSource) introSource.stop();
    introSource = null;
  }

  function playIntroSound(time, breathAt, end, speed) {
    if (muted || ctx?.state !== "running" || time < 0 || time >= end) return;
    if (!introBuffer) {
      const rate = ctx.sampleRate;
      introBuffer = ctx.createBuffer(1, Math.ceil(rate * end), rate);
      const samples = introBuffer.getChannelData(0);
      let phase = 0, rumble = 0, hiss = 0;
      for (let i = 0; i < samples.length; i++) {
        const t = i / rate;
        const wind = Math.random() * 2 - 1;
        rumble += 0.032 * (wind - rumble);
        hiss += 0.36 * (wind - hiss);
        const pitch = 83 + 135 * Math.exp(-20 * (t - 0.26) ** 2) + 11 * Math.sin(t * 93) + 38 * rumble;
        phase += Math.PI * 2 * pitch / rate;
        const growl = Math.sin(phase + 1.9 * Math.sin(phase * 0.51)) + 0.38 * Math.sin(phase * 2.04);
        const cry = Math.min(1, t * 14) * Math.max(0, 1 - t / 1.08) ** 0.6;
        const fire = Math.max(0, Math.min(1, (t - breathAt) * 12, (end - t) * 2.6));
        const rush = (rumble * 3.2 + hiss * 0.32) * (0.9 + 0.1 * Math.sin(t * 37));
        samples[i] = 0.24 * Math.tanh((growl + hiss * 0.3) * cry + rush * fire * 1.7);
      }
    }
    if (!introSource) {
      introSource = ctx.createBufferSource();
      introSource.buffer = introBuffer;
      introSource.connect(ctx.destination);
      introSource.start(0, time);
    }
    introSource.playbackRate.value = speed;
  }

  function sfx(kind) {
    if (muted) return;
    switch (kind) {
      case "blip": tone(880, 0.045, "square", 0.06); break;
      case "confirm": tone(660, 0.05, "square", 0.06, 0); tone(990, 0.07, "square", 0.06, 0.05); break;
      case "cancel": tone(440, 0.05, "square", 0.05, 0); tone(300, 0.07, "square", 0.05, 0.04); break;
      case "bump": tone(120, 0.07, "triangle", 0.09, 0, 70); break;
      case "door": noise(0.08, 0.05, 0); tone(320, 0.09, "triangle", 0.06, 0.02, 180); break;
      case "jump": tone(300, 0.12, "square", 0.05, 0, 620); break;
      case "alert": tone(920, 0.06, "square", 0.08, 0); tone(1240, 0.12, "square", 0.08, 0.06); break;
      case "hit": noise(0.12, 0.11, 0); tone(180, 0.12, "sawtooth", 0.08, 0, 60); break;
      case "super": noise(0.16, 0.13, 0); tone(520, 0.08, "square", 0.09, 0, 140); tone(260, 0.12, "sawtooth", 0.09, 0.07, 70); break;
      case "notvery": tone(240, 0.09, "triangle", 0.07, 0, 180); break;
      case "faint": tone(400, 0.28, "sawtooth", 0.07, 0, 80); break;
      case "ball": tone(520, 0.08, "triangle", 0.07, 0, 920); break;
      case "shake": tone(280, 0.06, "square", 0.05, 0, 340); break;
      case "catch":
        [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.14, "square", 0.07, i * 0.11));
        break;
      case "heal":
        [587, 587, 587, 494, 784].forEach((f, i) => tone(f, 0.16, "triangle", 0.09, i * 0.16));
        break;
      case "levelup":
        [523, 587, 659, 784, 1046].forEach((f, i) => tone(f, 0.11, "square", 0.07, i * 0.08));
        break;
      case "badge":
        [523, 659, 784, 1046, 988, 1046, 1318].forEach((f, i) => tone(f, 0.15, "square", 0.08, i * 0.11));
        break;
      case "fire": noise(0.22, 0.09, 0); tone(240, 0.22, "sawtooth", 0.06, 0, 480); break;
      case "water": noise(0.20, 0.07, 0); tone(640, 0.18, "sine", 0.07, 0, 260); break;
      case "electric": tone(1200, 0.05, "sawtooth", 0.07, 0); tone(900, 0.05, "square", 0.07, 0.05); tone(1400, 0.09, "sawtooth", 0.07, 0.10); break;
      case "grass": tone(420, 0.07, "triangle", 0.07, 0, 740); tone(620, 0.08, "square", 0.06, 0.07, 300); break;
      case "star": tone(1046, 0.08, "triangle", 0.07, 0); tone(1318, 0.09, "triangle", 0.07, 0.06); tone(1568, 0.14, "sine", 0.08, 0.12); break;
      case "beam": tone(240, 0.25, "sawtooth", 0.09, 0, 880); tone(660, 0.35, "square", 0.07, 0.22, 180); noise(0.28, 0.10, 0.24); break;
      case "ice": tone(1240, 0.09, "triangle", 0.07, 0, 1680); tone(980, 0.12, "sine", 0.07, 0.08, 1480); noise(0.22, 0.08, 0.05); break;
      case "psychic": tone(520, 0.14, "sine", 0.08, 0, 920); tone(920, 0.16, "triangle", 0.08, 0.12, 420); tone(680, 0.14, "sine", 0.07, 0.26, 1080); break;
      case "quake": noise(0.36, 0.14, 0); tone(95, 0.36, "sawtooth", 0.11, 0, 42); break;
      case "explosion": noise(0.45, 0.18, 0); tone(160, 0.42, "sawtooth", 0.12, 0, 32); break;
      case "fly": tone(420, 0.14, "triangle", 0.06, 0, 1040); tone(860, 0.14, "square", 0.06, 0.16, 280); break;
      case "ghost": tone(880, 0.18, "sine", 0.06, 0, 620); tone(740, 0.24, "triangle", 0.06, 0.16, 480); break;
      case "clash": noise(0.22, 0.15, 0); tone(320, 0.18, "sawtooth", 0.10, 0, 80); tone(640, 0.10, "square", 0.07, 0.04, 180); break;
      case "rock": noise(0.18, 0.12, 0); tone(140, 0.18, "sawtooth", 0.09, 0, 55); break;
    }
  }

  function setMuted(m) {
    muted = !!m;
    if (muted) stopIntroSound();
    const btn = document.getElementById("btn-mute");
    if (btn) btn.textContent = muted ? "Audio: OFF" : "Audio: ON";
  }

  function isMuted() { return muted; }
  function unlock() { ensureCtx(); }
  function needsGesture() { return !muted && ctx?.state === "suspended"; }

  return { playMusic, stopMusic, sfx, setMuted, isMuted, unlock, needsGesture, playIntroSound, stopIntroSound };
})();
