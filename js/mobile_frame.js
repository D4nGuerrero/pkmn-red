// Atomic Purple Game Boy–style Mobile & Optional Desktop Device Frame
// Multi-touch pointer controls + navigator.vibrate haptics; zero HITS counter.
window.MobileFrame = (function() {
  const OPT_KEY = "pokemon_red_options_v1";
  let mode = "auto"; // "auto" | "on" | "off"
  let active = false;

  function isTouchOrNarrow() {
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const touch = (navigator.maxTouchPoints || 0) > 0 || ("ontouchstart" in window);
    return coarse || touch || window.innerWidth <= 760;
  }

  function vibe(ms) {
    if (window.MobileHaptics && window.MobileHaptics.pulse) {
      window.MobileHaptics.pulse(ms);
      return;
    }
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (_) {}
  }

  function sendPress(code) {
    if (window.GameAudio) window.GameAudio.unlock();
    if (window.GameInput) window.GameInput.press(code);
  }

  function sendRelease(code) {
    if (window.GameInput) window.GameInput.release(code);
  }

  function applyLayout() {
    active = mode === "on" ? true : (mode === "off" ? false : isTouchOrNarrow());
    const landscapeMq = window.matchMedia && window.matchMedia("(orientation: landscape)");
    const landscape = landscapeMq ? landscapeMq.matches : (window.innerWidth > window.innerHeight);
    document.documentElement.classList.toggle("gb-active", active);
    document.documentElement.classList.toggle("gb-landscape", active && landscape);
    document.documentElement.classList.toggle("gba-frame", active && landscape);
    document.documentElement.classList.toggle("gb-portrait", active && !landscape);
    const btn = document.getElementById("btn-frame");
    if (btn) btn.textContent = "Frame: " + mode.toUpperCase();
    if (window.GameInput && window.GameInput.updateScale) window.GameInput.updateScale();
  }

  function setMode(m) {
    if (m !== "auto" && m !== "on" && m !== "off") m = "auto";
    mode = m;
    applyLayout();
  }

  function getMode() { return mode; }
  function isActive() { return active; }

  function bindControls() {
    // D-pad with multi-touch pointer drag across all 4 directions
    const dpad = document.getElementById("gb-dpad");
    if (dpad) {
      let activeDir = null;
      let pointerId = null;
      const DIR_MAP = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" };

      function setDir(dir) {
        if (dir === activeDir) return;
        if (activeDir) {
          dpad.classList.remove(activeDir);
          sendRelease(DIR_MAP[activeDir]);
        }
        activeDir = dir;
        if (activeDir) {
          dpad.classList.add(activeDir);
          vibe(7);
          sendPress(DIR_MAP[activeDir]);
        }
      }

      function dirFromPoint(clientX, clientY) {
        const r = dpad.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = clientX - cx;
        const dy = clientY - cy;
        const dead = r.width * 0.11;
        if (Math.hypot(dx, dy) < dead) return null;
        return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
      }

      dpad.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        pointerId = e.pointerId;
        try { dpad.setPointerCapture(e.pointerId); } catch (_) {}
        const dir = dirFromPoint(e.clientX, e.clientY);
        if (!dir) vibe(8);
        setDir(dir);
      });
      dpad.addEventListener("pointermove", (e) => {
        if (e.pointerId !== pointerId) return;
        e.preventDefault();
        setDir(dirFromPoint(e.clientX, e.clientY));
      });
      const endDpad = (e) => {
        if (e.pointerId !== pointerId) return;
        pointerId = null;
        setDir(null);
      };
      dpad.addEventListener("pointerup", endDpad);
      dpad.addEventListener("pointercancel", endDpad);
      dpad.addEventListener("lostpointercapture", endDpad);
    }

    // Quick Menu overlay (triggered by long-pressing START ~550ms)
    const qm = document.getElementById("gb-quick-menu");
    const qmStatus = document.getElementById("gb-qm-status");
    function setQmToast(msg) {
      if (qmStatus) qmStatus.textContent = msg;
    }
    function refreshQmLabels() {
      const muteBtn = document.getElementById("qm-mute");
      const spdBtn = document.getElementById("qm-speed");
      const frmBtn = document.getElementById("qm-frame");
      if (muteBtn && window.GameAudio) muteBtn.textContent = window.GameAudio.isMuted() ? "AUDIO: MUTED" : "AUDIO: ON";
      if (spdBtn && window.GameOptions) spdBtn.textContent = "TEXT: " + (window.GameOptions.textSpeed || "NORMAL");
      if (frmBtn) frmBtn.textContent = "FRAME: " + mode.toUpperCase();
    }
    function openQuickMenu() {
      if (!qm) return;
      vibe([16, 24, 16]);
      refreshQmLabels();
      setQmToast("ATOMIC PURPLE QUICK MENU");
      qm.hidden = false;
    }
    function closeQuickMenu() {
      if (qm) qm.hidden = true;
    }
    if (qm) {
      const byId = (id) => document.getElementById(id);
      if (byId("qm-save")) byId("qm-save").addEventListener("click", () => {
        vibe(10);
        if (window.__GAME__ && window.__GAME__.saveGame) {
          const ok = window.__GAME__.saveGame();
          setQmToast(ok ? "SAVED TO LOCAL STORAGE!" : "SAVE FAILED");
        }
      });
      if (byId("qm-map")) byId("qm-map").addEventListener("click", () => {
        vibe(10);
        closeQuickMenu();
        if (window.__GAME__ && window.__GAME__.openTownMap) window.__GAME__.openTownMap();
      });
      if (byId("qm-mute")) byId("qm-mute").addEventListener("click", () => {
        vibe(10);
        if (window.GameAudio) {
          const next = !window.GameAudio.isMuted();
          window.GameAudio.setMuted(next);
          if (window.GameOptions) { window.GameOptions.muted = next; try { localStorage.setItem(OPT_KEY, JSON.stringify(window.GameOptions)); } catch (_) {} }
          refreshQmLabels();
        }
      });
      if (byId("qm-speed")) byId("qm-speed").addEventListener("click", () => {
        vibe(10);
        if (window.GameOptions) {
          const sp = ["SLOW", "NORMAL", "FAST"];
          window.GameOptions.textSpeed = sp[(sp.indexOf(window.GameOptions.textSpeed || "NORMAL") + 1) % sp.length];
          try { localStorage.setItem(OPT_KEY, JSON.stringify(window.GameOptions)); } catch (_) {}
          refreshQmLabels();
        }
      });
      if (byId("qm-frame")) byId("qm-frame").addEventListener("click", () => {
        vibe(10);
        const order = ["auto", "on", "off"];
        const next = order[(order.indexOf(mode) + 1) % order.length];
        setMode(next);
        if (window.GameOptions) { window.GameOptions.frameMode = next; try { localStorage.setItem(OPT_KEY, JSON.stringify(window.GameOptions)); } catch (_) {} }
        refreshQmLabels();
      });
      if (byId("qm-close")) byId("qm-close").addEventListener("click", () => { vibe(8); closeQuickMenu(); });
    }

    // Individual multi-touch buttons: A, B, START (with long-press Quick Menu), SELECT
    const buttons = document.querySelectorAll("[data-gb-code]");
    buttons.forEach((btn) => {
      const code = btn.getAttribute("data-gb-code");
      const isStart = btn.getAttribute("aria-label") === "START";
      const activePointers = new Set();
      let lpTimer = null;
      let lpTriggered = false;
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        try { btn.setPointerCapture(e.pointerId); } catch (_) {}
        const wasDown = activePointers.size > 0;
        activePointers.add(e.pointerId);
        if (!wasDown) {
          btn.classList.add("pressed");
          vibe(12);
          lpTriggered = false;
          if (isStart) {
            lpTimer = setTimeout(() => {
              lpTriggered = true;
              openQuickMenu();
            }, 540);
          } else {
            sendPress(code);
          }
        }
      });
      const up = (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.delete(e.pointerId);
        if (activePointers.size === 0) {
          btn.classList.remove("pressed");
          if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
          if (isStart) {
            if (!lpTriggered) { sendPress(code); sendRelease(code); }
          } else {
            sendRelease(code);
          }
        }
      };
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointercancel", up);
      btn.addEventListener("lostpointercapture", up);
    });

    // Desktop quick-toggle button
    const btnFrame = document.getElementById("btn-frame");
    if (btnFrame) {
      btnFrame.addEventListener("click", () => {
        const order = ["auto", "on", "off"];
        const next = order[(order.indexOf(mode) + 1) % order.length];
        setMode(next);
        if (window.GameOptions) {
          window.GameOptions.frameMode = next;
          try { localStorage.setItem(OPT_KEY, JSON.stringify(window.GameOptions)); } catch (_) {}
        }
      });
    }
  }

  function init() {
    try {
      const raw = localStorage.getItem(OPT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.frameMode) mode = parsed.frameMode;
      }
    } catch (_) {}
    bindControls();
    applyLayout();
    window.addEventListener("resize", applyLayout);
    window.addEventListener("orientationchange", function () {
      applyLayout();
      setTimeout(applyLayout, 80);
      setTimeout(applyLayout, 280);
    });
    if (window.screen && window.screen.orientation && window.screen.orientation.addEventListener) {
      window.screen.orientation.addEventListener("change", applyLayout);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return { setMode, getMode, isActive, applyLayout, openQuickMenu: () => { const q = document.getElementById('gb-quick-menu'); if (q) q.hidden = false; } };
})();
