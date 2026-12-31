// Original WebAudio API Chiptune Synthesizer & SFX (zero external audio files)
window.GameAudio = (function() {
  let ctx = null;
  let muted = false;
  let currentTrack = null;
  let currentOptions = null;
  let session = null;
  let noiseBuf = null;
  let musicMaster = null;
  let musicComp = null;
  const waveCache = new Map();

  function buildMusicGraph(c) {
    musicMaster = c.createGain();
    musicMaster.gain.value = 0.9;
    musicComp = c.createDynamicsCompressor();
    musicComp.threshold.value = -17;
    musicComp.knee.value = 18;
    musicComp.ratio.value = 3.2;
    musicComp.attack.value = 0.006;
    musicComp.release.value = 0.18;
    musicMaster.connect(musicComp);
    musicComp.connect(c.destination);
    const len = Math.floor(c.sampleRate * 2);
    noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      buildMusicGraph(ctx);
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

  // ---- Song data parsing -------------------------------------------------
  const NOTE_BASE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function noteToMidi(name) {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
    if (!m) return null;
    return 12 * (Number(m[3]) + 1) + NOTE_BASE[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
  }
  function freqOf(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
  function tokensOf(src) {
    return (Array.isArray(src) ? src.join(" ") : String(src))
      .replace(/\|/g, " ").trim().split(/\s+/).filter(Boolean);
  }
  function parseNotes(src) {
    const out = [];
    let last = null;
    for (const tok of tokensOf(src)) {
      if (tok === "." || tok === "_") { out.push(null); last = null; }
      else if (tok === "-") {
        if (last) { last.len++; out.push(null); }
        else out.push(null);
      } else {
        const notes = tok.split("+").map(noteToMidi).filter((n) => n != null);
        if (!notes.length) { out.push(null); last = null; continue; }
        const ev = { notes, len: 1 };
        out.push(ev); last = ev;
      }
    }
    return out;
  }
  const DRUM_CODES = new Set(["k", "s", "h", "o", "c", "t", "l", "r"]);
  function parseDrums(src) {
    return tokensOf(src).map((tok) => {
      if (tok === "." || tok === "-") return null;
      const hits = tok.split("+").filter((ch) => DRUM_CODES.has(ch));
      return hits.length ? hits : null;
    });
  }

  const DEFAULT_MIX = {
    lead:    { kind: "pulse", duty: 0.25, vol: 0.140, pan: 0.05, echo: 0.30, a: 0.006, d: 0.09, s: 0.58, r: 0.06, gate: 0.90, vib: 10, vibRate: 5.6 },
    harmony: { kind: "pulse", duty: 0.50, vol: 0.070, pan: 0.22, echo: 0.18, a: 0.008, d: 0.10, s: 0.50, r: 0.08, gate: 0.88, vib: 6, vibRate: 5.2 },
    arp:     { kind: "pulse", duty: 0.125, vol: 0.060, pan: -0.28, echo: 0.22, a: 0.004, d: 0.06, s: 0.25, r: 0.04, gate: 0.80, vib: 0 },
    bass:    { kind: "bass", vol: 0.250, pan: 0, echo: 0, a: 0.004, d: 0.08, s: 0.55, r: 0.045, gate: 0.86 },
    pad:     { kind: "pad", vol: 0.045, pan: 0, echo: 0.18, a: 0.30, d: 0.35, s: 0.80, r: 0.45, gate: 1.0, cutoff: 950 },
    drums:   { vol: 1.0 }
  };

  function prepareTrack(raw) {
    if (raw._prepared) return raw._prepared;
    const layers = [];
    for (const name of ["lead", "harmony", "arp", "pad", "bass", "drums"]) {
      if (!raw[name]) continue;
      layers.push([name, name === "drums" ? parseDrums(raw[name]) : parseNotes(raw[name])]);
    }
    const mix = {};
    for (const [name] of layers) {
      mix[name] = Object.assign({}, DEFAULT_MIX[name], (raw.mix && raw.mix[name]) || {});
    }
    const stepDur = 60 / raw.bpm / 4;
    const steps = Math.max(...layers.map(([, layer]) => layer.length));
    const prepared = { layers, mix, stepDur, steps, echoSteps: raw.echoSteps ?? 3, echoFeedback: raw.echoFeedback ?? 0.24,
      echoReturn: raw.echoReturn ?? 0.55, echoTone: raw.echoTone ?? 3000 };
    raw._prepared = prepared;
    return prepared;
  }

  // ---- Synth voices ------------------------------------------------------
  function pulseWave(duty) {
    const key = "pulse" + duty;
    if (!waveCache.has(key)) {
      const count = 48;
      const real = new Float32Array(count + 1);
      const imag = new Float32Array(count + 1);
      for (let k = 1; k <= count; k++) {
        real[k] = (2 / Math.PI) * Math.sin(2 * Math.PI * k * duty) / k;
        imag[k] = (2 / Math.PI) * (1 - Math.cos(2 * Math.PI * k * duty)) / k;
      }
      waveCache.set(key, ctx.createPeriodicWave(real, imag));
    }
    return waveCache.get(key);
  }

  function makeEnvelope(t0, hold, peak, cfg) {
    const g = ctx.createGain();
    const p = g.gain;
    const safePeak = Math.max(0.0002, peak);
    const attack = Math.min(cfg.a, Math.max(0.004, hold * 0.5));
    p.setValueAtTime(0.0001, t0);
    p.linearRampToValueAtTime(safePeak, t0 + attack);
    const decayEnd = Math.min(t0 + Math.max(hold, attack), t0 + attack + cfg.d);
    if (decayEnd > t0 + attack) p.exponentialRampToValueAtTime(Math.max(0.0001, safePeak * cfg.s), decayEnd);
    const releaseAt = Math.max(t0 + hold, decayEnd);
    if (releaseAt > decayEnd) p.setValueAtTime(Math.max(0.0001, safePeak * cfg.s), releaseAt);
    p.exponentialRampToValueAtTime(0.0001, releaseAt + cfg.r);
    return { gain: g, stopAt: releaseAt + cfg.r + 0.03 };
  }

  function addVibrato(s, osc, t0, hold, cfg) {
    if (!cfg.vib || hold < 0.20) return;
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = cfg.vibRate || 5.5;
    depth.gain.setValueAtTime(0, t0);
    depth.gain.setValueAtTime(0, t0 + Math.min(0.14, hold * 0.35));
    depth.gain.linearRampToValueAtTime(cfg.vib, t0 + Math.min(0.40, hold * 0.85));
    lfo.connect(depth);
    depth.connect(osc.detune);
    lfo.start(t0);
    lfo.stop(t0 + hold + cfg.r + 0.05);
    s.sources.add(lfo);
    lfo.onended = () => s.sources.delete(lfo);
  }

  function routeVoice(s, amp, pan, echoAmt) {
    let tail = amp;
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      tail.connect(p);
      tail = p;
    }
    tail.connect(s.bus);
    if (echoAmt > 0 && s.echoIn) {
      const send = ctx.createGain();
      send.gain.value = echoAmt;
      tail.connect(send);
      send.connect(s.echoIn);
    }
  }

  function trackSource(s, src, startAt, stopAt) {
    src.start(startAt);
    src.stop(stopAt);
    s.sources.add(src);
    src.onended = () => s.sources.delete(src);
  }

  function playBass(s, t, midi, hold, cfg) {
    const c = ctx;
    const f = freqOf(midi);
    const env = makeEnvelope(t, hold, cfg.vol, cfg);
    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1100;
    filter.Q.value = 0.5;
    const tri = c.createOscillator();
    const sub = c.createOscillator();
    const subGain = c.createGain();
    tri.type = "triangle";
    tri.frequency.setValueAtTime(f, t);
    sub.type = "sine";
    sub.frequency.setValueAtTime(f, t);
    subGain.gain.value = 0.45;
    tri.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(env.gain);
    routeVoice(s, env.gain, cfg.pan, 0);
    const stopAt = env.stopAt;
    trackSource(s, tri, t, stopAt);
    trackSource(s, sub, t, stopAt);
  }

  function playNote(s, t, midi, hold, name, cfg, tr) {
    const c = ctx;
    if (cfg.kind === "bass") { playBass(s, t, midi, hold, cfg); return; }
    const f = freqOf(midi);
    const env = makeEnvelope(t, hold, cfg.vol, cfg);
    const stopAt = env.stopAt;

    if (cfg.kind === "pad") {
      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = cfg.cutoff || 900;
      filter.Q.value = 0.6;
      filter.connect(env.gain);
      routeVoice(s, env.gain, cfg.pan, cfg.echo);
      for (const cents of [-7, 7]) {
        const osc = c.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, t);
        osc.detune.value = cents;
        const og = c.createGain();
        og.gain.value = 0.5;
        osc.connect(og);
        og.connect(filter);
        osc.start(t);
        osc.stop(stopAt);
        s.sources.add(osc);
        osc.onended = () => s.sources.delete(osc);
      }
      return;
    }

    if (cfg.kind === "bell" || cfg.kind === "marimba") {
      const bell = cfg.kind === "bell";
      const partials = bell ? [[1, 1], [2.005, 0.28], [3.01, 0.08]] : [[1, 1], [4.0, 0.16]];
      for (const [ratio, level] of partials) {
        const osc = c.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f * ratio, t);
        if (ratio !== 1) {
          const pg = c.createGain();
          pg.gain.value = level;
          osc.connect(pg);
          pg.connect(env.gain);
        } else {
          osc.connect(env.gain);
        }
        osc.start(t);
        osc.stop(stopAt);
        s.sources.add(osc);
        osc.onended = () => s.sources.delete(osc);
      }
      routeVoice(s, env.gain, cfg.pan, cfg.echo);
      return;
    }

    const osc = c.createOscillator();
    if (cfg.kind === "triangle") osc.type = "triangle";
    else if (cfg.kind === "saw") osc.type = "sawtooth";
    else if (cfg.duty >= 0.49) osc.type = "square";
    else osc.setPeriodicWave(pulseWave(cfg.duty));
    osc.frequency.setValueAtTime(f, t);
    let tail = osc;
    if (cfg.kind === "saw") {
      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = cfg.cutoff || 2300;
      filter.Q.value = 0.8;
      osc.connect(filter);
      tail = filter;
    }
    tail.connect(env.gain);
    routeVoice(s, env.gain, cfg.pan, cfg.echo);
    addVibrato(s, osc, t, hold, cfg);
    osc.start(t);
    osc.stop(stopAt);
    s.sources.add(osc);
    osc.onended = () => s.sources.delete(osc);
  }

  function playDrum(s, t, code, mix) {
    const c = ctx;
    const vol = mix.drums.vol;
    if (code === "k") {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(46, t + 0.11);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.40 * vol, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
      osc.connect(g); g.connect(s.bus);
      osc.start(t); osc.stop(t + 0.19);
      s.sources.add(osc); osc.onended = () => s.sources.delete(osc);
      return;
    }
    if (code === "s" || code === "r") {
      if (code === "s") {
        const src = c.createBufferSource(); src.buffer = noiseBuf;
        const hp = c.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 850;
        const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 6500;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.15 * vol, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
        src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(s.bus);
        src.start(t, Math.random() * 1.2, 0.18);
        s.sources.add(src); src.onended = () => s.sources.delete(src);
        const body = c.createOscillator(); body.type = "triangle";
        body.frequency.setValueAtTime(185, t);
        body.frequency.exponentialRampToValueAtTime(135, t + 0.07);
        const bg = c.createGain();
        bg.gain.setValueAtTime(0.0001, t);
        bg.gain.linearRampToValueAtTime(0.085 * vol, t + 0.003);
        bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        body.connect(bg); bg.connect(s.bus);
        body.start(t); body.stop(t + 0.11);
        s.sources.add(body); body.onended = () => s.sources.delete(body);
      } else {
        const src = c.createBufferSource(); src.buffer = noiseBuf;
        const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2400; bp.Q.value = 1.2;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.075 * vol, t + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
        src.connect(bp); bp.connect(g); g.connect(s.bus);
        src.start(t, Math.random(), 0.05);
        s.sources.add(src); src.onended = () => s.sources.delete(src);
      }
      return;
    }
    if (code === "h" || code === "o" || code === "c") {
      const src = c.createBufferSource(); src.buffer = noiseBuf;
      const hp = c.createBiquadFilter(); hp.type = "highpass";
      hp.frequency.value = code === "h" ? 7200 : code === "o" ? 6000 : 4200;
      const g = c.createGain();
      const peak = (code === "h" ? 0.036 : code === "o" ? 0.042 : 0.11) * vol;
      const dur = code === "h" ? 0.035 : code === "o" ? 0.17 : 0.62;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(hp); hp.connect(g); g.connect(s.bus);
      src.start(t, Math.random() * 1.3, dur + 0.03);
      s.sources.add(src); src.onended = () => s.sources.delete(src);
      return;
    }
    if (code === "t" || code === "l") {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "sine";
      const f0 = code === "t" ? 175 : 118;
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f0 * 0.52, t + 0.12);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.22 * vol, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      osc.connect(g); g.connect(s.bus);
      osc.start(t); osc.stop(t + 0.17);
      s.sources.add(osc); osc.onended = () => s.sources.delete(osc);
    }
  }

  // ---- Sequencer ---------------------------------------------------------
  function scheduleStep(s, step, time) {
    const tr = s.track;
    for (const [name, layer] of tr.layers) {
      const ev = layer[step % layer.length];
      if (!ev) continue;
      const cfg = tr.mix[name];
      if (name === "drums") {
        for (const code of ev) playDrum(s, time, code, tr.mix);
      } else {
        const hold = Math.max(0.035, ev.len * tr.stepDur * cfg.gate);
        for (const midi of ev.notes) playNote(s, time, midi, hold, name, cfg, tr);
      }
    }
  }

  function tick() {
    const s = session;
    if (!s || !ctx || muted || ctx.state !== "running" || s.ended) return;
    const now = ctx.currentTime;
    if (!s.started) { s.started = true; s.nextTime = now + 0.06; }
    if (s.nextTime < now - 0.25) s.nextTime = now + 0.05;
    while (s.nextTime < now + 0.20) {
      if (s.once && s.step >= s.track.steps) {
        s.ended = true;
        const end = s.onEnd;
        s.onEnd = null;
        if (end) end();
        return;
      }
      scheduleStep(s, s.step, s.nextTime);
      s.step++;
      s.nextTime += s.track.stepDur;
    }
  }

  function startSession(name, options = currentOptions) {
    const raw = window.GameMusicTracks && window.GameMusicTracks[name];
    if (!raw) return;
    const c = ensureCtx();
    if (!c) return;
    const tr = prepareTrack(raw);
    const bus = c.createGain();
    bus.connect(musicMaster);
    const s = { name, track: tr, bus, step: 0, nextTime: 0, started: false, sources: new Set(), echoIn: null, timer: 0,
      once: !!(options && options.once), onEnd: (options && options.onEnd) || null, ended: false };
    const delay = c.createDelay(2.0);
    delay.delayTime.value = Math.max(0.05, Math.min(1.8, tr.stepDur * tr.echoSteps));
    const feedback = c.createGain();
    feedback.gain.value = tr.echoFeedback;
    const toneFilter = c.createBiquadFilter();
    toneFilter.type = "lowpass";
    toneFilter.frequency.value = tr.echoTone;
    const wet = c.createGain();
    wet.gain.value = tr.echoReturn;
    delay.connect(toneFilter);
    toneFilter.connect(feedback);
    feedback.connect(delay);
    toneFilter.connect(wet);
    wet.connect(bus);
    const echoIn = c.createGain();
    echoIn.gain.value = 1;
    echoIn.connect(delay);
    s.echoIn = echoIn;
    s.parts = [bus, delay, feedback, toneFilter, wet, echoIn];
    session = s;
    s.timer = setInterval(tick, 25);
    tick();
  }

  function teardownSession(fade = 0.03) {
    const s = session;
    if (!s) return;
    session = null;
    clearInterval(s.timer);
    const c = ctx;
    if (!c) return;
    const stopAll = () => {
      for (const src of s.sources) { try { src.stop(); } catch (_) {} }
      s.sources.clear();
      for (const node of s.parts || [s.bus]) { try { node.disconnect(); } catch (_) {} }
    };
    if (fade > 0 && s.bus) {
      try {
        s.bus.gain.cancelScheduledValues(c.currentTime);
        s.bus.gain.setValueAtTime(s.bus.gain.value, c.currentTime);
        s.bus.gain.linearRampToValueAtTime(0.0001, c.currentTime + fade);
      } catch (_) {}
      setTimeout(stopAll, fade * 1000 + 35);
    } else stopAll();
  }

  function playMusic(name, options = null) {
    if (currentTrack === name && (muted || session)) return;
    teardownSession(0.025);
    currentTrack = name;
    currentOptions = options;
    if (!window.GameMusicTracks || !window.GameMusicTracks[name]) return;
    startSession(name, options);
  }

  function stopMusic() {
    teardownSession(0.025);
    currentTrack = null;
    currentOptions = null;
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
    if (muted) {
      stopIntroSound();
      teardownSession(0.015);
    } else {
      ensureCtx();
      if (currentTrack && !session) startSession(currentTrack);
    }
    const btn = document.getElementById("btn-mute");
    if (btn) btn.textContent = muted ? "Audio: OFF" : "Audio: ON";
  }

  function isMuted() { return muted; }
  function currentMusic() { return currentTrack; }
  function unlock() { ensureCtx(); }
  function needsGesture() { return !muted && !!ctx && ctx.state !== "running"; }

  return { playMusic, stopMusic, sfx, setMuted, isMuted, currentMusic, unlock, needsGesture, playIntroSound, stopIntroSound };
})();
