// Raw Pixel Art Character Sprites (Overworld 16x20 & Battle/Intro Portraits)
window.Sprites = (function() {
  const cache = new Map();

  // Overworld character generator (16x20) with directional facing & 2-frame walk
  function getOverworld(style, dir = "down", step = 0) {
    const key = style + "_" + dir + "_" + step;
    if (cache.has(key)) return cache.get(key);

    const STYLES = {
      red:       { hat: "#d9323b", hatHi: "#ff666e", hair: "#1f2430", skin: "#f7c89e", shirt: "#d9323b", shirt2: "#ffffff", pants: "#345995" },
      blue:      { hat: null,      hair: "#9e6738", skin: "#f7c89e", shirt: "#4c3f7a", shirt2: "#7363ad", pants: "#2b3042" },
      oak:       { hat: null,      hair: "#b5bcc9", skin: "#f2be94", shirt: "#f0f2f7", shirt2: "#c99663", pants: "#6e5642" },
      mom:       { hat: null,      hair: "#7a4429", skin: "#f7c89e", shirt: "#e87898", shirt2: "#ffffff", pants: "#d65a7d" },
      nurse:     { hat: "#ffffff", hatHi: "#ff85a2", hair: "#f27999", skin: "#fce0c8", shirt: "#ffffff", shirt2: "#ff9eb5", pants: "#ffffff" },
      clerk:     { hat: "#2d64b3", hatHi: "#5c94e6", hair: "#2a2e3d", skin: "#f7c89e", shirt: "#3678d6", shirt2: "#ffffff", pants: "#243554" },
      brock:     { hat: null,      hair: "#36271d", skin: "#c98b5b", shirt: "#5e7a48", shirt2: "#b87a3b", pants: "#3b5278" },
      bug:       { hat: "#d9b44a", hatHi: "#f5dc84", hair: "#5c3b22", skin: "#f7c89e", shirt: "#559e48", shirt2: "#88c96b", pants: "#785738" },
      youngster: { hat: "#e6b83c", hatHi: "#ffe07d", hair: "#3d291c", skin: "#f7c89e", shirt: "#3b82d6", shirt2: "#ffffff", pants: "#384666" },
      girl:      { hat: null,      hair: "#d97b34", skin: "#f7c89e", shirt: "#e85d75", shirt2: "#ffd6e0", pants: "#3a5a8c" },
      oldman:    { hat: null,      hair: "#d8dee8", skin: "#e8b48c", shirt: "#8c6d4f", shirt2: "#c2a382", pants: "#4d433b" },
      scientist: { hat: null,      hair: "#4d3828", skin: "#f7c89e", shirt: "#f2f5fa", shirt2: "#5482b8", pants: "#3a4254" },
      jrtrainer: { hat: "#2e8a52", hatHi: "#59bd7c", hair: "#3b281c", skin: "#f7c89e", shirt: "#369c5e", shirt2: "#f0d24d", pants: "#5c4a36" },
      misty:     { hat: null,      hair: "#f28533", skin: "#f7c89e", shirt: "#ffd644", shirt2: "#e84848", pants: "#3b7dd8" },
      rocket:    { hat: "#242836", hatHi: "#e83b44", hair: "#1a1c24", skin: "#f7c89e", shirt: "#242836", shirt2: "#e83b44", pants: "#1c202c" },
      lass:      { hat: null,      hair: "#a66332", skin: "#f7c89e", shirt: "#5ca8f2", shirt2: "#ffffff", pants: "#d9485b" },
      swimmer:   { hat: null,      hair: "#4c3624", skin: "#f2b88c", shirt: "#f2b88c", shirt2: "#3b7dd8", pants: "#3b7dd8" },
      hiker:     { hat: null,      hair: "#4d3828", skin: "#e8b48c", shirt: "#8c6d4f", shirt2: "#5e7a48", pants: "#4d3b2c" },
      guide:     { hat: null,      hair: "#38302b", skin: "#f2be94", shirt: "#d96b38", shirt2: "#f5c26b", pants: "#333d54" },
      officer:   { hat: "#243b6b", hatHi: "#f0c84b", hair: "#1f2430", skin: "#f7c89e", shirt: "#2b4b8a", shirt2: "#f0c84b", pants: "#1c2d52" },
      sailor:    { hat: "#ffffff", hatHi: "#3b7dd8", hair: "#4d3828", skin: "#f2be94", shirt: "#ffffff", shirt2: "#2d64b3", pants: "#2d64b3" },
      gentleman: { hat: "#242836", hatHi: "#5c6478", hair: "#c2c9d6", skin: "#f2be94", shirt: "#2b3245", shirt2: "#ffffff", pants: "#1c202c" },
      rocker:    { hat: null,      hair: "#8c3bd6", skin: "#f7c89e", shirt: "#242836", shirt2: "#ffe047", pants: "#384666" },
      surge:     { hat: null,      hair: "#f2d64b", skin: "#f2be94", shirt: "#556e38", shirt2: "#2e3d1e", pants: "#3d4f28" },
      captain:   { hat: "#ffffff", hatHi: "#f0c84b", hair: "#c2c9d6", skin: "#f2be94", shirt: "#ffffff", shirt2: "#f0c84b", pants: "#243554" },
      chef:      { hat: "#ffffff", hatHi: "#e6edf5", hair: "#4d3828", skin: "#f7c89e", shirt: "#ffffff", shirt2: "#d93644", pants: "#384666" },
      chairman:  { hat: null,      hair: "#d8dee8", skin: "#f2be94", shirt: "#9c4d3b", shirt2: "#f0d278", pants: "#4d3b2c" },
      guard:     { hat: "#2b4b8a", hatHi: "#5c94e6", hair: "#242938", skin: "#f7c89e", shirt: "#365ea6", shirt2: "#e6edf5", pants: "#1c2d52" },
      red_bike:  { hat: "#d9323b", hatHi: "#ff666e", hair: "#1f2430", skin: "#f7c89e", shirt: "#d9323b", shirt2: "#ffffff", pants: "#345995", bike: true },
      erika:     { hat: null,      hair: "#1f2438", skin: "#fce0c8", shirt: "#4da65b", shirt2: "#e85d75", pants: "#387a44" },
      sabrina:   { hat: null,      hair: "#1c2845", skin: "#fce0c8", shirt: "#c9385b", shirt2: "#f7e078", pants: "#2a203d" },
      koga:      { hat: null,      hair: "#242838", skin: "#e8b48c", shirt: "#4e3366", shirt2: "#c93842", pants: "#261b33" },
      blaine:    { hat: null,      hair: "#f2f5fa", skin: "#e8b48c", shirt: "#f0f2f7", shirt2: "#d93644", pants: "#3a3e4d" },
      giovanni:  { hat: null,      hair: "#2b2018", skin: "#f0be96", shirt: "#2c3140", shirt2: "#d95b2b", pants: "#1c202c" },
      lorelei:   { hat: null,      hair: "#c93842", skin: "#fce0c8", shirt: "#2b4d8a", shirt2: "#ffffff", pants: "#1d2d4d" },
      bruno:     { hat: null,      hair: "#242024", skin: "#c98b5b", shirt: "#c98b5b", shirt2: "#2c3140", pants: "#2c3140" },
      agatha:    { hat: null,      hair: "#d8dee8", skin: "#e8b48c", shirt: "#4e356b", shirt2: "#7c5ba6", pants: "#2c1d40" },
      lance:     { hat: null,      hair: "#d9323b", skin: "#f7c89e", shirt: "#1e273d", shirt2: "#e6b83c", pants: "#141926" },
      channeler: { hat: null,      hair: "#4d3566", skin: "#f7e0d0", shirt: "#7850a8", shirt2: "#d0b0f0", pants: "#4d3566" },
      beauty:    { hat: null,      hair: "#e6b83c", skin: "#fce0c8", shirt: "#e85d75", shirt2: "#ffffff", pants: "#d9485b" },
      red_surf:  { hat: "#d9323b", hatHi: "#ff666e", hair: "#1f2430", skin: "#f7c89e", shirt: "#d9323b", shirt2: "#ffffff", pants: "#3b7dd8", surf: true },
      giovanni:  { hat: null,      hair: "#24242e", skin: "#f2be94", shirt: "#d97a38", shirt2: "#ffffff", pants: "#a85c28" },
      channeler: { hat: "#5e368c", hatHi: "#8b5cc2", hair: "#2b1c40", skin: "#e6d8eb", shirt: "#5e368c", shirt2: "#c294f0", pants: "#3d225e" },
      beauty:    { hat: null,      hair: "#e6b83c", skin: "#fce0c8", shirt: "#eb658f", shirt2: "#ffffff", pants: "#c73e6a" },
      aide:      { hat: null,      hair: "#5c4330", skin: "#f7c89e", shirt: "#f0f2f7", shirt2: "#3b7dd8", pants: "#384666" },
      fuji:      { hat: null,      hair: "#d8dee8", skin: "#f2be94", shirt: "#f0f2f7", shirt2: "#a8b5c7", pants: "#5c6478" },
      ghost:     { hat: "#d8dee8", hatHi: "#ffffff", hair: "#b5c1d6", skin: "#241f30", shirt: "#c9d4e8", shirt2: "#8e9bb0", pants: "#7a879e" },
      jiggly:    { special: "jiggly" }
    };

    const st = STYLES[style] || STYLES.youngster;
    const b = Pixel.createBuffer(16, 20);

    // Special case: Jigglypuff in Pewter Pokémon Center
    if (st.special === "jiggly") {
      b.ellipse(8, 17, 5, 2, "rgba(10,12,24,0.3)");
      b.circle(8, 11, 5, "#ffb5cf");
      b.circle(7, 10, 4, "#ffd1e2");
      b.px(4, 6, "#ffb5cf"); b.px(5, 6, "#ff8fb8");
      b.px(11, 6, "#ffb5cf"); b.px(10, 6, "#ff8fb8");
      b.rect(5, 10, 2, 2, "#35a899"); b.px(5, 10, "#ffffff");
      b.rect(9, 10, 2, 2, "#35a899"); b.px(9, 10, "#ffffff");
      b.px(7, 13, "#d95b7a"); b.px(8, 13, "#d95b7a");
      b.outline("#2e1c26");
      cache.set(key, b.canvas);
      return b.canvas;
    }

    // Ground shadow
    b.ellipse(8, 18, 5, 2, "rgba(12,16,28,0.38)");

    const bob = step === 1 ? -1 : 0;
    const legL = step === 1 ? -1 : 0;
    const legR = step === 2 ? -1 : 0;
    const isFemale = ["misty","erika","sabrina","nurse","lass","girl","mom","beauty","lorelei","agatha","channeler"].includes(style);
    const hasCoat  = ["oak","scientist","blaine","aide","fuji"].includes(style);
    const hasCape  = style === "lance" || style === "agatha";

    // Flowing back cape for Lance / Agatha
    if (hasCape) {
      const capeCol = style === "lance" ? "#9e1c24" : "#3a2257";
      const capeHi  = style === "lance" ? "#d9323b" : "#5e3d85";
      b.rect(3, 10 + bob, 10, 7, capeCol);
      b.rect(4, 11 + bob, 8, 5, capeHi);
    }

    // Legs / Shoes / Skirt
    if (dir === "left" || dir === "right") {
      b.rect(6, 14 + legL, 4, 4, st.pants);
      b.rect(6, 17 + legL, 4, 2, "#242938");
      if (step !== 0) {
        b.rect(4, 15, 2, 3, st.pants);
        b.rect(10, 15, 2, 3, st.pants);
      }
    } else {
      if (isFemale && (style === "erika" || style === "nurse" || style === "lass" || style === "mom" || style === "beauty")) {
        b.rect(4, 13 + bob, 8, 3, st.pants); // skirt/kimono hem
        b.rect(5, 16 + legL, 2, 2, st.skin); b.rect(9, 16 + legR, 2, 2, st.skin);
        b.rect(5, 17 + legL, 2, 2, "#242938"); b.rect(9, 17 + legR, 2, 2, "#242938");
      } else {
        b.rect(5, 14 + legL, 3, 4, st.pants);
        b.rect(8, 14 + legR, 3, 4, st.pants);
        b.rect(5, 17 + legL, 3, 2, "#242938");
        b.rect(8, 17 + legR, 3, 2, "#242938");
      }
    }

    // Torso / Jacket / Coat
    b.rect(4, 9 + bob, 8, hasCoat ? 7 : 6, st.shirt);
    b.rect(6, 10 + bob, 4, 4, st.shirt2);
    if (hasCoat) {
      b.rect(4, 9 + bob, 2, 7, "#ffffff"); b.rect(10, 9 + bob, 2, 7, "#ffffff");
      b.rect(7, 10 + bob, 2, 4, st.shirt2); // tie / undershirt
    }
    // Signature outfit details!
    if (style === "rocket" && dir === "down") {
      b.rect(6, 10 + bob, 4, 4, "#242836");
      b.rect(6, 10 + bob, 1, 4, "#e83b44"); b.rect(7, 10 + bob, 2, 1, "#e83b44");
      b.rect(7, 12 + bob, 2, 1, "#e83b44"); b.px(8, 13 + bob, "#e83b44"); // crimson 'R'!
    } else if (style === "misty" && dir === "down") {
      b.rect(5, 10 + bob, 1, 4, "#e84848"); b.rect(10, 10 + bob, 1, 4, "#e84848"); // red suspenders!
    } else if (style === "erika") {
      b.rect(4, 12 + bob, 8, 2, "#e85d75"); // kimono obi sash
    } else if (style === "koga") {
      b.rect(4, 9 + bob, 8, 2, "#c93842"); // ninja scarf
      if (dir === "up" || dir === "left" || dir === "right") b.rect(11, 10 + bob, 2, 4, "#c93842");
    } else if (style === "sabrina" && dir === "down") {
      b.rect(4, 13 + bob, 8, 1, "#f7e078"); // gold belt
    } else if (style === "giovanni" && dir === "down") {
      b.rect(7, 10 + bob, 2, 4, "#d95b2b"); // sharp tie
    } else if (style === "surge" && dir === "down") {
      b.px(7, 11 + bob, "#d9e2f0"); b.px(8, 12 + bob, "#d9e2f0"); // dog tags
    } else if (style === "hiker" && dir === "up") {
      b.rect(4, 10 + bob, 8, 5, "#5e7a48"); b.rect(5, 11 + bob, 6, 3, "#8c6d4f"); // backpack!
    } else if (style === "bruno") {
      b.rect(5, 10 + bob, 6, 4, "#b87a4b"); // muscular chest
      b.rect(4, 13 + bob, 8, 2, "#242836"); // black martial belt
    } else if (style === "clerk" && dir === "down") {
      b.rect(5, 10 + bob, 6, 5, "#ffffff"); b.rect(6, 11 + bob, 4, 2, "#3678d6"); // mart apron
    }

    // Arms with walk swing
    const armL = step === 1 ? -1 : step === 2 ? 1 : 0;
    const armR = -armL;
    b.rect(3, 10 + bob + armL, 1, 4, st.shirt);
    b.rect(12, 10 + bob + armR, 1, 4, st.shirt);
    b.px(3, 14 + bob + armL, st.skin);
    b.px(12, 14 + bob + armR, st.skin);
    if (style === "bug" && (dir === "down" || dir === "right")) {
      b.line(13, 13 + bob, 14, 5 + bob, "#8c6239"); b.rect(13, 3 + bob, 2, 3, "#eef5fc"); // bug net!
    }

    // Head
    b.rect(4, 2 + bob, 8, 7, st.skin);

    // Distinct Hairstyles & Hats!
    if (style === "blue") {
      // Iconic spiky Rival hair!
      b.rect(4, 1 + bob, 8, 3, st.hair);
      b.px(3, 1 + bob, st.hair); b.px(6, 0 + bob, st.hair); b.px(9, 0 + bob, st.hair); b.px(12, 1 + bob, st.hair);
      b.rect(3, 2 + bob, 2, 4, st.hair); b.rect(11, 2 + bob, 2, 4, st.hair);
      if (dir === "up") b.rect(4, 2 + bob, 8, 6, st.hair);
    } else if (style === "brock" || style === "surge" || style === "lance" || style === "bruno") {
      // Tall spiky hair
      b.rect(3, 1 + bob, 10, 3, st.hair);
      b.px(4, 0 + bob, st.hair); b.px(7, 0 + bob, st.hair); b.px(10, 0 + bob, st.hair);
      b.rect(3, 2 + bob, 2, 3, st.hair); b.rect(11, 2 + bob, 2, 3, st.hair);
      if (dir === "up") b.rect(4, 2 + bob, 8, 6, st.hair);
    } else if (style === "misty") {
      b.rect(4, 1 + bob, 8, 3, st.hair);
      b.rect(12, 2 + bob, 3, 3, st.hair); b.px(14, 1 + bob, "#ffaa5c"); // iconic side ponytail!
      b.rect(3, 2 + bob, 2, 4, st.hair);
      if (dir === "up") b.rect(4, 2 + bob, 8, 5, st.hair);
    } else if (style === "nurse") {
      b.rect(3, 2 + bob, 10, 4, st.hair);
      b.rect(2, 4 + bob, 2, 3, st.hair); b.rect(12, 4 + bob, 2, 3, st.hair); // pink hair loops
      b.rect(4, 0 + bob, 8, 3, "#ffffff"); b.rect(7, 1 + bob, 2, 1, "#e83b44"); b.px(7, 0 + bob, "#e83b44"); // nurse cap + red cross!
      if (dir === "up") b.rect(4, 2 + bob, 8, 6, st.hair);
    } else if (style === "blaine") {
      // Bald shiny dome + white side hair!
      b.rect(5, 2 + bob, 6, 1, "#ffebd6");
      b.rect(3, 4 + bob, 1, 3, "#f2f5fa"); b.rect(12, 4 + bob, 1, 3, "#f2f5fa");
      if (dir === "up") b.rect(4, 5 + bob, 8, 3, "#f2f5fa");
    } else if (style === "sabrina" || style === "lorelei" || style === "lass" || style === "beauty") {
      // Long flowing hair
      b.rect(3, 1 + bob, 10, 3, st.hair);
      b.rect(3, 3 + bob, 2, 7, st.hair); b.rect(11, 3 + bob, 2, 7, st.hair);
      if (dir === "up") b.rect(3, 2 + bob, 10, 8, st.hair);
    } else if (style === "erika") {
      b.rect(3, 1 + bob, 10, 3, st.hair);
      b.rect(3, 3 + bob, 2, 5, st.hair); b.rect(11, 3 + bob, 2, 5, st.hair);
      b.rect(4, 1 + bob, 2, 2, "#ff789a"); // flower hair ornament!
      if (dir === "up") b.rect(3, 2 + bob, 10, 6, st.hair);
    } else if (st.hat) {
      b.rect(3, 1 + bob, 10, 3, st.hat);
      b.rect(4, 1 + bob, 8, 1, st.hatHi);
      if (style === "bug") { b.rect(2, 3 + bob, 12, 1, st.hatHi); } // wide straw hat brim!
      if (dir === "down") b.rect(4, 4 + bob, 8, 1, st.hatHi);
      if (dir === "left") b.rect(2, 3 + bob, 3, 1, st.hat);
      if (dir === "right") b.rect(11, 3 + bob, 3, 1, st.hat);
      b.rect(4, 4 + bob, 2, 2, st.hair);
      b.rect(10, 4 + bob, 2, 2, st.hair);
      if (style === "officer" && dir === "down") b.rect(7, 2 + bob, 2, 1, "#ffe066"); // gold police badge
    } else {
      b.rect(4, 1 + bob, 8, 3, st.hair);
      b.rect(3, 2 + bob, 2, 4, st.hair);
      b.rect(11, 2 + bob, 2, 4, st.hair);
      if (dir === "up") b.rect(4, 2 + bob, 8, 6, st.hair);
    }

    // Face / Eyes / Shades / Mustache
    if (dir === "down") {
      if (style === "brock") {
        b.rect(5, 6 + bob, 2, 1, "#1e1a18");
        b.rect(9, 6 + bob, 2, 1, "#1e1a18");
      } else if (style === "blaine" || style === "surge") {
        // Cool shades + Blaine's white mustache!
        b.rect(4, 5 + bob, 3, 2, "#141622"); b.rect(9, 5 + bob, 3, 2, "#141622");
        b.px(7, 5 + bob, "#4a5263"); b.px(5, 5 + bob, "#8fd6ff"); b.px(10, 5 + bob, "#8fd6ff");
        if (style === "blaine") b.rect(5, 8 + bob, 6, 1, "#f2f5fa");
      } else {
        b.rect(5, 5 + bob, 2, 2, "#1c2233");
        b.rect(9, 5 + bob, 2, 2, "#1c2233");
        b.px(5, 5 + bob, "#ffffff");
        b.px(9, 5 + bob, "#ffffff");
        if (style === "lorelei" || style === "scientist") { b.px(7, 5 + bob, "#8c96a8"); } // glasses bridge
        if (style === "hiker") b.rect(5, 8 + bob, 6, 1, "#4d3828"); // beard
      }
    } else if (dir === "left") {
      b.rect(4, 5 + bob, 2, 2, "#1c2233");
      b.px(4, 5 + bob, "#ffffff");
    } else if (dir === "right") {
      b.rect(10, 5 + bob, 2, 2, "#1c2233");
      b.px(11, 5 + bob, "#ffffff");
    }

    if (st.bike) {
      if (dir === "left" || dir === "right") {
        b.circle(3, 17, 2, "#242938"); b.px(3, 17, "#dce5f5");
        b.circle(12, 17, 2, "#242938"); b.px(12, 17, "#dce5f5");
        b.line(3, 17, 8, 13, "#e03846"); b.line(8, 13, 12, 17, "#e03846");
        b.rect(dir === "left" ? 2 : 11, 11, 3, 1, "#b5c1d6");
      } else {
        b.rect(7, 14, 2, 5, "#242938");
        b.rect(4, 12, 8, 1, "#b5c1d6");
        b.rect(6, 13, 4, 2, "#e03846");
      }
    }
    if (st.surf) {
      b.ellipse(8, 16, 7, 3, "#4c9ae8");
      b.ellipse(8, 15, 6, 2, "#8fd0ff");
      b.px(4, 15, "#ffffff"); b.px(12, 15, "#ffffff");
    }
    b.outline("#181c29");
    cache.set(key, b.canvas);
    return b.canvas;
  }

  // Battle / Intro large trainer portraits (40x48 raw pixels)
  function getPortrait(who) {
    const key = "portrait_v2_" + who;
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(48, 56);

    function shadeRect(x, y, w, h, base, hi, sh) {
      b.rect(x, y, w, h, base);
      if (hi && w > 2) { b.rect(x, y, Math.max(1, Math.floor(w * 0.28)), h, hi); b.rect(x, y, w, 1, hi); }
      if (sh && w > 2) { b.rect(x + w - Math.max(1, Math.floor(w * 0.26)), y, Math.max(1, Math.floor(w * 0.26)), h, sh); b.rect(x, y + h - 1, w, 1, sh); }
    }
    function drawHead(skin, skinHi, skinSh, eyeCol, browCol, expression = "normal") {
      b.rect(20, 23, 8, 5, skinSh);
      b.rect(21, 24, 6, 4, skin);
      b.ellipse(24, 16, 8, 8, skinSh);
      b.ellipse(23, 15, 7, 7, skin);
      b.ellipse(21, 13, 4, 4, skinHi);
      b.rect(15, 15, 2, 4, skin); b.px(15, 17, skinSh);
      b.rect(31, 15, 2, 4, skinSh); b.px(31, 15, skin);
      if (expression === "closed") {
        b.rect(18, 16, 4, 1, "#141622"); b.rect(26, 16, 4, 1, "#141622");
      } else if (expression === "shades") {
        b.rect(17, 14, 6, 4, "#141622"); b.rect(25, 14, 6, 4, "#141622");
        b.rect(23, 15, 2, 1, "#141622");
        b.px(18, 15, "#80d4ff"); b.px(19, 15, "#ffffff");
        b.px(26, 15, "#80d4ff"); b.px(27, 15, "#ffffff");
      } else {
        b.rect(19, 15, 3, 3, "#ffffff"); b.rect(20, 15, 2, 3, eyeCol || "#1c2438"); b.px(20, 15, "#ffffff");
        b.rect(26, 15, 3, 3, "#ffffff"); b.rect(26, 15, 2, 3, eyeCol || "#1c2438"); b.px(26, 15, "#ffffff");
      }
      if (expression === "stern") {
        b.line(18, 13, 22, 14, browCol); b.line(30, 13, 26, 14, browCol);
      } else if (expression === "smirk") {
        b.rect(18, 13, 4, 1, browCol); b.line(26, 14, 30, 12, browCol);
      } else {
        b.rect(18, 13, 4, 1, browCol); b.rect(26, 13, 4, 1, browCol);
      }
      b.px(24, 18, skinSh);
      if (expression === "smile") {
        b.rect(21, 20, 6, 1, "#a85648"); b.px(22, 21, "#d97870"); b.px(25, 21, "#d97870");
      } else if (expression === "smirk") {
        b.line(21, 21, 26, 19, "#8c4a3c");
      } else if (expression === "stern") {
        b.rect(21, 20, 6, 1, "#7a4438");
      } else {
        b.rect(22, 20, 4, 1, "#a86250");
      }
    }
    function drawBody(shirt, shirtHi, shirtSh, pants, pantsSh, skin, skinSh) {
      shadeRect(14, 27, 20, 17, shirt, shirtHi, shirtSh);
      b.rect(11, 28, 3, 12, shirtHi); b.rect(34, 28, 3, 12, shirtSh);
      b.rect(11, 40, 3, 4, skin); b.px(11, 43, skinSh);
      b.rect(34, 40, 3, 4, skinSh); b.px(34, 40, skin);
      shadeRect(15, 44, 8, 8, pants, pants, pantsSh);
      shadeRect(25, 44, 8, 8, pants, pants, pantsSh);
      b.rect(14, 51, 9, 4, "#242838"); b.rect(15, 51, 4, 1, "#4d5673");
      b.rect(25, 51, 9, 4, "#242838"); b.rect(26, 51, 4, 1, "#4d5673");
    }

    const S1 = ["#f5c59b", "#ffe0be", "#cf9468"];
    const S2 = ["#d49664", "#ebb382", "#a86c40"];
    const S3 = ["#fae0c8", "#fff0e0", "#d4b094"];

    if (who === "oak") {
      drawBody("#e8edf5", "#ffffff", "#b8c4d9", "#6e5642", "#4d3a2c", S1[0], S1[2]);
      shadeRect(18, 28, 12, 14, "#c99663", "#e0b282", "#9e6f42");
      b.rect(21, 27, 6, 4, "#ffffff"); b.rect(23, 29, 2, 8, "#9e2d38");
      b.line(17, 27, 17, 44, "#9aa7bf"); b.line(30, 27, 30, 44, "#9aa7bf");
      drawHead(S1[0], S1[1], S1[2], "#2a344d", "#7a8294", "smile");
      b.ellipse(24, 9, 9, 5, "#9ea6b5"); b.ellipse(22, 8, 7, 4, "#c8d0de");
      b.rect(15, 9, 3, 6, "#9ea6b5"); b.rect(30, 9, 3, 6, "#7a8294");
      b.px(20, 6, "#eef2f7"); b.px(23, 6, "#eef2f7");
    } else if (who === "blue") {
      drawBody("#4c3f7a", "#6d5ca6", "#312754", "#262b3d", "#181c29", S1[0], S1[2]);
      b.rect(20, 27, 8, 12, "#242838"); b.rect(23, 29, 2, 3, "#ffd94a");
      b.rect(14, 27, 4, 3, "#7c6bb8"); b.rect(30, 27, 4, 3, "#3b3063");
      drawHead(S1[0], S1[1], S1[2], "#2d5938", "#6e4320", "smirk");
      b.ellipse(24, 9, 9, 4, "#8a562a"); b.ellipse(22, 8, 6, 3, "#b37640");
      for (const [sx, sy] of [[15,7],[19,4],[24,3],[29,5],[33,8]]) { b.rect(sx, sy, 3, 4, "#9e6738"); b.px(sx, sy, "#c98e55"); }
      b.rect(15, 10, 2, 5, "#6e4320"); b.rect(31, 10, 2, 5, "#593418");
    } else if (who === "red") {
      drawBody("#d9323b", "#f55861", "#9e1c24", "#345995", "#223b66", S1[0], S1[2]);
      shadeRect(19, 27, 10, 15, "#f0f2f7", "#ffffff", "#c4ccd9");
      b.rect(18, 27, 2, 4, "#ffffff"); b.rect(28, 27, 2, 4, "#ffffff");
      drawHead(S1[0], S1[1], S1[2], "#1f2430", "#1f2430", "smile");
      b.rect(15, 11, 3, 5, "#1f2430"); b.rect(30, 11, 3, 5, "#1f2430");
      b.ellipse(24, 8, 9, 4, "#c92831"); b.rect(16, 6, 16, 5, "#e0343e");
      b.rect(20, 6, 8, 4, "#ffffff"); b.rect(21, 7, 6, 2, "#345995");
      b.rect(14, 10, 20, 2, "#9e1c24"); b.rect(15, 10, 12, 1, "#ff6b73");
    } else if (who === "brock") {
      drawBody("#5e7a48", "#7ea162", "#3f5430", "#3b5278", "#273752", S2[0], S2[2]);
      shadeRect(18, 28, 12, 13, "#c47431", "#e0914c", "#8f4e1c");
      b.rect(15, 31, 4, 4, "#4b6338"); b.rect(29, 31, 4, 4, "#4b6338");
      shadeRect(12, 34, 24, 5, S2[0], S2[1], S2[2]);
      drawHead(S2[0], S2[1], S2[2], "#1c1814", "#2e2017", "closed");
      b.ellipse(24, 9, 9, 4, "#36271d");
      for (const [sx, sy] of [[14,6],[18,3],[23,2],[28,3],[32,6]]) { b.rect(sx, sy, 3, 5, "#36271d"); b.px(sx + 1, sy, "#594132"); }
    } else if (who === "misty") {
      drawBody("#f0c83c", "#ffe270", "#bd951c", "#3b6eb8", "#264980", S1[0], S1[2]);
      b.rect(18, 27, 2, 16, "#d93644"); b.rect(28, 27, 2, 16, "#d93644");
      b.rect(15, 40, 18, 5, "#4880cf");
      b.rect(16, 45, 5, 6, S1[0]); b.rect(27, 45, 5, 6, S1[0]);
      b.rect(15, 50, 7, 4, "#e0343e"); b.rect(26, 50, 7, 4, "#e0343e");
      drawHead(S1[0], S1[1], S1[2], "#2d788c", "#b84e18", "smile");
      b.ellipse(24, 9, 8, 5, "#e06824"); b.ellipse(22, 8, 5, 3, "#ff9147");
      b.ellipse(13, 12, 4, 5, "#e06824"); b.ellipse(12, 11, 2, 3, "#ff9147");
      b.rect(15, 11, 2, 3, "#48c9d9");
    } else if (who === "surge") {
      drawBody("#4c6332", "#688546", "#314220", "#384a26", "#232e17", S1[0], S1[2]);
      b.rect(16, 30, 5, 4, "#314220"); b.rect(26, 33, 6, 4, "#314220"); b.rect(20, 38, 6, 4, "#688546");
      b.rect(19, 27, 10, 5, "#262b1e"); b.rect(23, 30, 2, 4, "#d0d8e6");
      shadeRect(9, 28, 5, 14, S1[0], S1[1], S1[2]);
      shadeRect(34, 28, 5, 14, S1[0], S1[1], S1[2]);
      drawHead(S1[0], S1[1], S1[2], "#1c2233", "#b88a1c", "shades");
      b.rect(16, 5, 16, 6, "#e8be38");
      for (const [sx, sy] of [[15,2],[19,1],[23,1],[27,1],[31,3]]) { b.rect(sx, sy, 3, 5, "#f5d454"); b.px(sx, sy, "#fff2a8"); }
    } else if (who === "erika") {
      shadeRect(13, 27, 22, 24, "#3d9e64", "#5cc283", "#266e43");
      b.line(18, 27, 24, 34, "#ffffff"); b.line(30, 27, 24, 34, "#ffffff");
      shadeRect(13, 36, 22, 5, "#d94862", "#f5738a", "#9e2940");
      b.rect(21, 37, 6, 3, "#ffe066");
      b.px(16, 44, "#ffd6e0"); b.px(29, 46, "#ffd6e0"); b.px(20, 48, "#ffe066");
      b.rect(17, 51, 5, 4, "#ffffff"); b.rect(26, 51, 5, 4, "#ffffff");
      drawHead(S1[0], S1[1], S1[2], "#2b3a4a", "#1f2438", "smile");
      b.ellipse(24, 10, 9, 5, "#1f2438");
      b.rect(14, 10, 3, 12, "#1f2438"); b.rect(31, 10, 3, 12, "#141826");
      b.rect(17, 8, 14, 2, "#f06582"); b.rect(19, 8, 8, 1, "#ff9eb3");
    } else if (who === "koga") {
      drawBody("#3a2d5c", "#544380", "#241b3b", "#262038", "#161224", S1[0], S1[2]);
      b.rect(14, 27, 20, 5, "#c92c3e"); b.rect(16, 27, 14, 2, "#f05466");
      b.rect(31, 30, 5, 8, "#c92c3e");
      b.rect(18, 34, 12, 6, "#584c7a"); b.rect(22, 35, 4, 4, "#d9b44a");
      b.rect(14, 41, 20, 3, "#d9b44a");
      drawHead(S1[0], S1[1], S1[2], "#1c2233", "#242438", "stern");
      b.ellipse(24, 8, 9, 5, "#2b2442");
      b.rect(16, 10, 16, 2, "#7c859e"); b.rect(21, 10, 6, 2, "#d0d8e6");
    } else if (who === "sabrina") {
      drawBody("#c93256", "#eb597b", "#8a1b38", "#2d2440", "#1b1529", S3[0], S3[2]);
      b.rect(14, 38, 20, 3, "#f0e8ff"); b.rect(20, 29, 8, 6, "#e84a70");
      drawHead(S3[0], S3[1], S3[2], "#a844e8", "#241d38", "stern");
      b.ellipse(24, 9, 9, 5, "#262238");
      b.rect(13, 10, 4, 24, "#262238"); b.rect(31, 10, 4, 24, "#181526");
      b.px(19, 7, "#524a73"); b.px(22, 7, "#524a73");
      b.px(9, 38, "#e080ff"); b.px(38, 36, "#e080ff");
    } else if (who === "blaine") {
      drawBody("#c93636", "#eb5e5e", "#8c1f1f", "#383238", "#241f24", S1[0], S1[2]);
      shadeRect(19, 27, 10, 15, "#f5f2e6", "#ffffff", "#ccc7b8");
      b.rect(22, 29, 4, 3, "#1c2233");
      drawHead(S1[0], S1[1], S1[2], "#1c2233", "#d0d6e0", "shades");
      b.ellipse(21, 9, 3, 2, "#fff0d9");
      b.ellipse(24, 20, 6, 2, "#e8edf5"); b.rect(18, 19, 12, 2, "#ffffff");
    } else if (who === "giovanni") {
      drawBody("#d46a2c", "#f08c4f", "#964418", "#a84e1c", "#73320f", S1[0], S1[2]);
      b.rect(19, 27, 10, 14, "#f5f7fa"); b.rect(23, 28, 2, 11, "#1c202c");
      b.line(18, 27, 21, 38, "#8c3d14"); b.line(29, 27, 26, 38, "#8c3d14");
      b.px(16, 31, "#e83b44");
      drawHead(S1[0], S1[1], S1[2], "#141622", "#141622", "stern");
      b.rect(15, 6, 18, 5, "#1f222e"); b.rect(18, 6, 10, 2, "#3c4257");
      b.rect(15, 10, 2, 5, "#1f222e"); b.rect(31, 10, 2, 5, "#1f222e");
    } else if (who === "lorelei") {
      drawBody("#3a78b8", "#5ea0e0", "#244f80", "#1f2940", "#141a29", S1[0], S1[2]);
      b.rect(20, 27, 8, 12, "#f0f7ff");
      drawHead(S1[0], S1[1], S1[2], "#2a528a", "#9e2438", "smirk");
      b.rect(18, 14, 5, 4, "#4a2438"); b.rect(19, 15, 3, 2, "#d4f0ff");
      b.rect(25, 14, 5, 4, "#4a2438"); b.rect(26, 15, 3, 2, "#d4f0ff");
      b.ellipse(24, 9, 9, 5, "#b8283e");
      b.rect(13, 10, 4, 20, "#b8283e"); b.rect(31, 10, 4, 20, "#8a1a2c");
      b.rect(18, 6, 8, 2, "#e8546a");
    } else if (who === "bruno") {
      drawBody(S2[0], S2[1], S2[2], "#2d3b54", "#1b2436", S2[0], S2[2]);
      b.line(18, 33, 23, 33, S2[2]); b.line(25, 33, 30, 33, S2[2]);
      b.rect(14, 41, 20, 3, "#1c202c"); b.rect(22, 41, 4, 5, "#1c202c");
      shadeRect(9, 28, 5, 14, S2[0], S2[1], S2[2]);
      shadeRect(34, 28, 5, 14, S2[0], S2[1], S2[2]);
      drawHead(S2[0], S2[1], S2[2], "#141622", "#141622", "stern");
      b.ellipse(24, 8, 10, 5, "#1f222e");
      for (const [sx, sy] of [[13,5],[17,2],[23,1],[29,2],[33,5]]) b.rect(sx, sy, 3, 5, "#1f222e");
    } else if (who === "agatha") {
      shadeRect(13, 27, 22, 24, "#543b7a", "#7558a3", "#362452");
      b.rect(19, 27, 10, 18, "#382754"); b.rect(23, 29, 2, 14, "#b896e8");
      b.line(37, 24, 39, 54, "#6e4e32"); b.circle(37, 24, 2, "#e8be38");
      drawHead(S3[0], S3[1], S3[2], "#7a2c8c", "#a8b0c0", "smirk");
      b.ellipse(24, 9, 9, 5, "#c4ccd9"); b.circle(24, 4, 4, "#dce2ed");
    } else if (who === "lance") {
      b.rect(9, 27, 30, 22, "#b82432"); b.rect(11, 28, 26, 20, "#243054");
      drawBody("#2a365c", "#42548a", "#19213b", "#1c2233", "#101420", S1[0], S1[2]);
      b.rect(16, 29, 16, 2, "#e8be38"); b.rect(18, 34, 12, 2, "#e8be38");
      b.rect(14, 27, 20, 3, "#d9323b");
      drawHead(S1[0], S1[1], S1[2], "#1f2438", "#9e1c24", "stern");
      b.ellipse(24, 9, 9, 4, "#c92831");
      for (const [sx, sy] of [[14,4],[18,2],[23,1],[28,2],[32,4]]) { b.rect(sx, sy, 3, 6, "#d93640"); b.px(sx + 1, sy, "#ff7078"); }
    } else if (who === "rocket") {
      drawBody("#222636", "#383e54", "#121520", "#1b1f2e", "#10121c", S1[0], S1[2]);
      b.rect(20, 31, 7, 8, "#e0343e"); b.rect(22, 33, 3, 2, "#222636"); b.rect(22, 37, 2, 2, "#222636");
      b.rect(14, 41, 20, 2, "#8c95a6");
      drawHead(S1[0], S1[1], S1[2], "#141622", "#141622", "stern");
      b.rect(14, 6, 20, 5, "#1f222e"); b.rect(13, 10, 22, 2, "#12141c");
      b.rect(15, 9, 18, 1, "#e0343e");
    } else if (who === "channeler") {
      shadeRect(12, 26, 24, 26, "#4e2d7a", "#7148a8", "#2f194d");
      b.rect(19, 28, 10, 20, "#7c52b5");
      drawHead(S3[0], S3[1], S3[2], "#e83b44", "#4e2d7a", "stern");
      b.ellipse(24, 10, 10, 6, "#4e2d7a");
    } else if (who === "bug") {
      drawBody("#4e9444", "#70ba65", "#32662b", "#7a5838", "#543b24", S1[0], S1[2]);
      b.line(38, 16, 36, 52, "#7a5430");
      b.ellipse(39, 14, 5, 5, "#e8edf5"); b.ellipse(39, 14, 3, 3, "#ffffff");
      drawHead(S1[0], S1[1], S1[2], "#2a344d", "#5c3b22", "smile");
      b.rect(12, 9, 24, 3, "#d9b44a"); b.ellipse(24, 7, 8, 4, "#f0d473");
      b.rect(16, 9, 16, 1, "#c93636");
    } else if (who === "scientist") {
      drawBody("#e8edf5", "#ffffff", "#b8c4d9", "#3a4254", "#242a38", S1[0], S1[2]);
      b.rect(20, 27, 8, 14, "#4a7cc7"); b.rect(23, 28, 2, 10, "#1c2233");
      drawHead(S1[0], S1[1], S1[2], "#1c2233", "#4d3828", "normal");
      b.rect(18, 14, 5, 4, "#242a38"); b.rect(19, 15, 3, 2, "#b8e4ff");
      b.rect(25, 14, 5, 4, "#242a38"); b.rect(26, 15, 3, 2, "#b8e4ff");
      b.ellipse(24, 8, 8, 4, "#4d3828");
    } else if (who === "lass" || who === "girl" || who === "beauty") {
      drawBody("#e85d75", "#ff859b", "#b33b50", "#3a5a8c", "#243a5e", S1[0], S1[2]);
      b.rect(14, 41, 20, 6, "#3a5a8c");
      b.rect(17, 47, 5, 5, S1[0]); b.rect(26, 47, 5, 5, S1[0]);
      drawHead(S1[0], S1[1], S1[2], "#2d598a", "#9e4e1c", "smile");
      b.ellipse(24, 9, 9, 5, "#c96828");
      b.rect(14, 10, 3, 12, "#c96828"); b.rect(31, 10, 3, 12, "#9e4e1c");
    } else if (who === "youngster") {
      drawBody("#3b82d6", "#66a6f5", "#245799", "#384666", "#232d45", S1[0], S1[2]);
      b.rect(19, 31, 10, 3, "#ffe066");
      drawHead(S1[0], S1[1], S1[2], "#1f2430", "#3d291c", "smile");
      b.ellipse(24, 8, 8, 4, "#e6b83c"); b.rect(15, 10, 18, 2, "#bd911c");
    } else {
      drawBody("#3b8c6e", "#5cb895", "#245e48", "#323c54", "#1f2638", S1[0], S1[2]);
      b.rect(19, 28, 10, 13, "#f0d45c");
      drawHead(S1[0], S1[1], S1[2], "#1c2233", "#36271d", "normal");
      b.ellipse(24, 8, 8, 4, "#2d6e56"); b.rect(15, 10, 18, 2, "#1c4a38");
    }

    b.outline("#141622");
    cache.set(key, b.canvas);
    return b.canvas;
  }

  
  function getSnorlaxOverworld(frame = 0) {
    const key = "ow_snorlax_" + (frame & 1);
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(32, 32);
    // 32x32 sleeping Snorlax blocking the road!
    b.ellipse(16, 21, 13, 9, "#24546b");
    b.ellipse(16, 20, 12, 8, "#33738f");
    b.ellipse(16, 21, 9, 6, "#f2e6c9");
    b.ellipse(15, 19, 6, 4, "#fff8e6");
    // Head & pointy ears
    b.ellipse(16, 11, 7, 5, "#24546b");
    b.ellipse(16, 10, 6, 4, "#33738f");
    b.ellipse(16, 11, 4, 3, "#f2e6c9");
    b.rect(10, 5, 3, 4, "#24546b"); b.rect(19, 5, 3, 4, "#24546b");
    // Sleeping closed eyes
    b.rect(13, 10, 2, 1, "#141622"); b.rect(17, 10, 2, 1, "#141622");
    // Feet sticking out
    b.ellipse(7, 27, 4, 3, "#f2e6c9"); b.ellipse(25, 27, 4, 3, "#f2e6c9");
    b.px(6, 26, "#8c6848"); b.px(24, 26, "#8c6848");
    // Animated Zzz
    const zy = (frame & 1) ? 2 : 4;
    b.rect(24, zy, 4, 1, "#ffffff"); b.px(26, zy + 1, "#ffffff"); b.px(25, zy + 2, "#ffffff"); b.rect(24, zy + 3, 4, 1, "#ffffff");
    b.outline("#141622");
    cache.set(key, b.canvas);
    return b.canvas;
  }

  function getBoulderOverworld() {
    const key = "ow_boulder";
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(16, 16);
    b.circle(8, 9, 6, "#54524c");
    b.circle(7, 8, 5, "#7d7970");
    b.circle(6, 6, 3, "#a8a397");
    b.px(5, 5, "#d4cfc2");
    b.line(9, 10, 12, 12, "#3d3b36");
    b.outline("#141622");
    cache.set(key, b.canvas);
    return b.canvas;
  }

  function getLegendaryOverworld(style, frame = 0) {
    const key = "ow_leg_" + style + "_" + (frame & 1);
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(20, 20);
    const flap = (frame & 1) ? -2 : 1;
    if (style === "mewtwo_ow") {
      b.ellipse(10, 12, 4, 5, "#d9cce8");
      b.ellipse(10, 6, 4, 3, "#e8dff5");
      b.rect(7, 2, 2, 3, "#d9cce8"); b.rect(11, 2, 2, 3, "#d9cce8");
      b.ellipse(10, 14, 3, 3, "#8a52b8"); // purple tail/belly
      b.px(8, 6, "#7a30a8"); b.px(11, 6, "#7a30a8");
      b.line(13, 14, 18, 12 + flap, "#8a52b8");
    } else {
      const cols = style === "bird_ice" ? ["#4fa8e8", "#9ee0ff", "#245e99"]
        : style === "bird_elec" ? ["#f0c82e", "#fff080", "#24242e"]
        : ["#eb682c", "#ffd44a", "#a8241c"];
      // Wings flapping
      b.ellipse(4, 9 + flap, 3, 4, cols[0]); b.px(3, 8 + flap, cols[1]);
      b.ellipse(16, 9 + flap, 3, 4, cols[0]); b.px(16, 8 + flap, cols[1]);
      // Body & crest
      b.ellipse(10, 11, 4, 5, cols[0]);
      b.ellipse(10, 10, 2, 3, cols[1]);
      b.ellipse(10, 5, 3, 3, cols[0]);
      b.rect(9, 2, 2, 2, cols[2]);
      b.px(9, 5, "#141622"); b.px(11, 5, "#141622");
      b.px(10, 7, "#ffe066");
    }
    b.outline("#141622");
    cache.set(key, b.canvas);
    return b.canvas;
  }

  return { getOverworld, getPortrait, getSnorlaxOverworld, getBoulderOverworld, getLegendaryOverworld };
})();
