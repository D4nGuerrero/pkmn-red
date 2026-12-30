(function () {
  const game = window.__GAME__;
  const options = window.GameOptions;
  const byId = (id) => document.getElementById(id);
  const menu = byId("nontendo-menu");
  const logo = document.querySelector(".nontendo-logo");
  const extras = byId("gb-extra-controls");
  const fastWrap = document.querySelector(".gb-ff-wrap");
  const fastButton = byId("extra-ff");
  const fastDesktop = byId("extra-ff-desktop");
  const quickSaveButton = byId("extra-save");
  const mapButton = byId("extra-map");
  const minutes = byId("nt-minutes");
  const topOffset = byId("nt-top-offset");
  const topOffsetValue = byId("nt-top-offset-value");
  const fileInput = byId("nt-file");
  const importButton = byId("nt-import");
  const importConfirm = byId("nt-import-confirm");
  const status = byId("nt-status");
  const extraStatus = byId("extra-status");
  let fastForward = false;
  let statusTimer;
  let selection = 0;
  let pendingSave = null;

  function refreshFastForward() {
    if (!options.showFastForward) fastForward = false;
    game.setFastForward(fastForward);
    const pressed = String(fastForward);
    const title = fastForward ? "Return to normal speed" : `Fast-forward ${options.fastForwardSpeed}×`;
    fastButton.setAttribute("aria-pressed", pressed);
    fastButton.title = title;
    fastDesktop.textContent = `» ${options.fastForwardSpeed}×`;
    fastDesktop.setAttribute("aria-pressed", pressed);
    fastDesktop.title = title;
  }

  function refreshExtraButtons() {
    const framed = document.documentElement.classList.contains("gb-active");
    fastWrap.hidden = !options.showFastForward || !framed;
    fastButton.hidden = fastWrap.hidden;
    fastDesktop.hidden = !options.showFastForward || framed;
    quickSaveButton.hidden = !options.showQuickSave;
    mapButton.hidden = !options.showTownMap;
    extras.hidden = fastDesktop.hidden && quickSaveButton.hidden && mapButton.hidden;
    refreshFastForward();
    window.GameInput.updateScale();
  }

  function refreshDisplay() {
    const root = document.documentElement;
    const offset = options.portraitTopOffset ?? (options.couchView ? 96 : 0);
    root.classList.toggle("couch-view", options.couchView);
    root.style.setProperty("--gb-portrait-top", `${offset}px`);
    topOffset.value = offset;
    refreshTopOffsetValue();
    window.GameInput.updateScale();
  }

  function refreshTopOffsetValue() {
    const pixels = document.documentElement.classList.contains("gb-portrait")
      ? Math.round(parseFloat(getComputedStyle(byId("gb-shell")).marginTop)) : topOffset.valueAsNumber;
    topOffsetValue.value = `${pixels} px`;
    topOffset.setAttribute("aria-valuetext", `${pixels} pixels`);
  }

  function refreshAutoSave() {
    minutes.disabled = !options.autoSaveEnabled;
    game.resetAutoSaveClock();
  }

  function bindSetting(id, key, apply, type = "check") {
    const input = byId(id);
    if (type === "check") input.checked = options[key];
    else input.value = options[key];
    input.addEventListener("change", () => {
      if (!input.reportValidity()) return;
      options[key] = type === "check" ? input.checked : Number(input.value);
      apply();
      game.saveOptions();
    });
  }

  function openMenu() {
    if (menu.open) return;
    window.GameInput.clear();
    minutes.value = options.autoSaveMinutes;
    refreshTopOffsetValue();
    status.textContent = "";
    menu.showModal();
  }

  function saveNow() {
    if (!game.canSaveNow()) return "Save is available between encounters.";
    return game.saveGame() ? "Game saved." : "Could not save the game.";
  }

  function showExtraStatus(message) {
    clearTimeout(statusTimer);
    extraStatus.textContent = message;
    statusTimer = setTimeout(() => { extraStatus.textContent = ""; }, 2200);
  }

  function clearImport() {
    selection++;
    pendingSave = null;
    fileInput.value = "";
    importConfirm.hidden = true;
  }

  logo.addEventListener("click", openMenu);
  window.addEventListener("keydown", (event) => {
    if (event.code !== "F2" || !event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!event.repeat) openMenu();
  }, true);
  menu.addEventListener("close", clearImport);

  bindSetting("nt-show-ff", "showFastForward", refreshExtraButtons);
  bindSetting("nt-show-save", "showQuickSave", refreshExtraButtons);
  bindSetting("nt-show-map", "showTownMap", refreshExtraButtons);
  bindSetting("nt-speed", "fastForwardSpeed", refreshFastForward, "number");
  bindSetting("nt-couch", "couchView", refreshDisplay);
  topOffset.addEventListener("input", () => {
    options.portraitTopOffset = topOffset.valueAsNumber;
    refreshDisplay();
  });
  topOffset.addEventListener("change", game.saveOptions);
  if (window.ResizeObserver) new ResizeObserver(refreshTopOffsetValue).observe(byId("gb-shell"));
  bindSetting("nt-auto-save", "autoSaveEnabled", refreshAutoSave);
  bindSetting("nt-minutes", "autoSaveMinutes", refreshAutoSave, "number");
  minutes.disabled = !options.autoSaveEnabled;
  refreshExtraButtons();
  refreshDisplay();
  if (window.MutationObserver) {
    new MutationObserver(refreshExtraButtons).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  }

  function toggleFastForward() {
    fastForward = !fastForward;
    refreshFastForward();
  }
  fastButton.addEventListener("click", toggleFastForward);
  fastDesktop.addEventListener("click", toggleFastForward);
  quickSaveButton.addEventListener("click", () => showExtraStatus(saveNow()));
  mapButton.addEventListener("click", () => {
    if (!game.openQuickMap()) showExtraStatus("Map is available in the overworld.");
  });
  byId("nt-save").addEventListener("click", () => { status.textContent = saveNow(); });
  byId("nt-export").addEventListener("click", () => {
    const save = game.getSaveFile();
    if (!save) {
      status.textContent = "No save to export yet.";
      return;
    }
    const url = URL.createObjectURL(new Blob([save], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "pkmn-red-save.json";
    menu.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Save downloaded.";
  });
  importButton.addEventListener("click", () => {
    clearImport();
    status.textContent = "";
    fileInput.click();
  });
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    clearImport();
    if (!file) return;
    const currentSelection = selection;
    let raw;
    try { if (file.size <= 1024 * 1024) raw = await file.text(); } catch (_) {}
    if (currentSelection !== selection || !menu.open) return;
    if (!raw || !game.parseSaveFile(raw)) {
      status.textContent = "This file is not a valid Pokémon Red save.";
      return;
    }
    pendingSave = raw;
    status.textContent = "";
    importConfirm.hidden = false;
    byId("nt-cancel-import").focus();
  });
  byId("nt-cancel-import").addEventListener("click", () => {
    clearImport();
    importButton.focus();
  });
  byId("nt-replace").addEventListener("click", () => {
    if (pendingSave && !game.replaceSaveFile(pendingSave)) status.textContent = "Could not import the save.";
  });
  for (const button of [logo, fastButton, fastDesktop, quickSaveButton, mapButton]) window.MobileHaptics.bindPress(button, 12);
})();
