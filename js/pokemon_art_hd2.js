// 80x80 High-Detail Pixel Art Sprite Suite — Pass 2 (Remaining 125 Gen 1 Species, Front & Back)
(function() {
  if (!window.PokemonArt || !window.PokemonArt.registerHDSprites) return;
  const { HD_PAL, hdFillPoly, hdEllipse, hdTube, hdEye, hdFlame } = window.PokemonArt.hdHelpers;

  // Common reusable palettes
  const CREAM = HD_PAL("#fffaf0", "#f5e8cc", "#dec79b", "#b59a6e", "#7d6744");
  const WHITE = HD_PAL("#ffffff", "#eef2f8", "#d2dae8", "#a4b0c4", "#6e7a90");
  const DARK  = HD_PAL("#666e80", "#4a5263", "#343a47", "#232833", "#151822");
  const GOLD  = HD_PAL("#fff099", "#ffd84d", "#e8b422", "#b88414", "#7a530a");
  const RED   = HD_PAL("#ff9e9e", "#f05454", "#cc2d35", "#961c24", "#5e1017");
  const PINK  = HD_PAL("#ffd4e8", "#f7a3cb", "#e072a8", "#b34d80", "#7a2c54");

  function hdClaws(b, x, y, n = 3, dx = 3) {
    for (let i = 0; i < n; i++) b.rect(x + i * dx, y, 2, 3, "#f7f4e8");
  }

  const BATCH_A = {
    nidoking(b, back) {
      const purp = HD_PAL("#c991eb", "#9c5ec7", "#7c41a6", "#582b7a", "#381852");
      const ear  = HD_PAL("#7be8a8", "#4bc482", "#2e9660", "#1c6b43", "#104229");
      // Thick spiked tail
      hdTube(b, [[50,58],[64,54],[72,44]], 9, 4, purp);
      // Dorsal spines
      for (const [sx, sy] of [[42,16],[46,25],[50,35],[52,45]]) hdFillPoly(b, [[sx-3,sy+5],[sx+6,sy],[sx-1,sy+9]], purp);
      // Heavy legs & body
      hdEllipse(b, 26, 62, 9, 10, purp); hdEllipse(b, 50, 62, 9, 10, purp);
      hdEllipse(b, 38, 48, 18, 18, purp);
      // Armored cream belly plates
      if (!back) {
        hdEllipse(b, 36, 51, 12, 13, CREAM);
        b.line(26, 47, 46, 47, "#9c8158"); b.line(26, 53, 46, 53, "#9c8158"); b.line(28, 59, 44, 59, "#9c8158");
      }
      // Muscular arms
      hdTube(b, [[24,42],[14,48],[12,56]], 6, 5, purp);
      hdTube(b, [[52,42],[60,46],[62,54]], 6, 5, purp);
      // Large pointed ears
      hdFillPoly(b, [[14,14],[28,20],[22,30]], purp); hdFillPoly(b, [[17,17],[25,21],[22,27]], ear);
      hdFillPoly(b, [[58,12],[44,19],[50,29]], purp); hdFillPoly(b, [[55,15],[47,20],[50,26]], ear);
      // Head & nasal horn
      hdEllipse(b, 36, 28, 13, 11, purp);
      hdFillPoly(b, [[26,24],[16,16],[31,20]], WHITE);
      if (!back) {
        hdEye(b, 26, 25, "#e83030", true); hdEye(b, 39, 25, "#e83030", true);
        b.rect(26, 33, 14, 2, "#381852"); b.px(28, 34, "#ffffff"); b.px(38, 34, "#ffffff");
      }
      hdClaws(b, 20, 70, 3, 4); hdClaws(b, 45, 70, 3, 4);
    },

    nidoqueen(b, back) {
      const blue = HD_PAL("#8fd6f2", "#5bb0db", "#3c8ab8", "#27648c", "#16405e");
      hdTube(b, [[50,58],[66,54],[72,46]], 8, 4, blue);
      hdEllipse(b, 27, 62, 9, 10, blue); hdEllipse(b, 51, 62, 9, 10, blue);
      hdEllipse(b, 39, 48, 18, 17, blue);
      if (!back) {
        hdEllipse(b, 38, 52, 12, 12, CREAM);
        hdEllipse(b, 32, 42, 6, 4, CREAM); hdEllipse(b, 44, 42, 6, 4, CREAM);
      }
      hdTube(b, [[23,42],[14,48],[14,55]], 5, 4, blue);
      hdTube(b, [[53,42],[62,48],[62,55]], 5, 4, blue);
      hdFillPoly(b, [[16,15],[28,22],[22,31]], blue); hdFillPoly(b, [[60,15],[48,22],[54,31]], blue);
      hdEllipse(b, 38, 28, 13, 11, blue);
      if (!back) {
        hdEllipse(b, 36, 31, 9, 5, CREAM);
        hdEye(b, 28, 24, "#243b55", false); hdEye(b, 42, 24, "#243b55", false);
      } else {
        for (const [sx, sy] of [[38,20],[39,30],[40,40]]) hdFillPoly(b, [[sx-3,sy+4],[sx,sy-3],[sx+3,sy+4]], blue);
      }
      hdClaws(b, 21, 70, 3, 4); hdClaws(b, 46, 70, 3, 4);
    },

    machamp(b, back) {
      const skin = HD_PAL("#b8cde0", "#8ca6bf", "#6d89a6", "#4e6885", "#32465e");
      const crest = HD_PAL("#fff099", "#ebd060", "#cca93d", "#997a22", "#664e10");
      // Legs & trunks
      hdEllipse(b, 30, 62, 7, 11, skin); hdEllipse(b, 50, 62, 7, 11, skin);
      hdEllipse(b, 40, 56, 14, 8, DARK);
      // Championship belt
      b.rect(27, 50, 26, 5, "#d4a62a"); b.rect(36, 49, 8, 7, "#ffe066"); b.rect(38, 51, 4, 3, "#cc2d35");
      // Muscular torso
      hdEllipse(b, 40, 40, 15, 13, skin);
      // FOUR muscular arms!
      hdTube(b, [[28,34],[14,22],[12,12]], 6, 5, skin); // upper left
      hdTube(b, [[52,34],[66,22],[68,12]], 6, 5, skin); // upper right
      hdTube(b, [[27,40],[14,44],[10,54]], 6, 5, skin); // lower left
      hdTube(b, [[53,40],[66,44],[70,54]], 6, 5, skin); // lower right
      // Fists
      for (const [fx, fy] of [[12,11],[68,11],[10,55],[70,55]]) hdEllipse(b, fx, fy, 5, 5, skin);
      // Head & 3 crests
      hdFillPoly(b, [[34,12],[36,4],[39,12]], crest);
      hdFillPoly(b, [[38,11],[40,3],[43,11]], crest);
      hdFillPoly(b, [[42,12],[44,4],[47,12]], crest);
      hdEllipse(b, 40, 21, 10, 9, skin);
      if (!back) {
        hdEye(b, 33, 18, "#d92b3a", true); hdEye(b, 43, 18, "#d92b3a", true);
        hdEllipse(b, 40, 25, 6, 3, CREAM);
      }
    },

    arcanine(b, back) {
      const org  = HD_PAL("#ffb466", "#f08535", "#d4621c", "#a34310", "#6b2806");
      const mane = HD_PAL("#fffaf0", "#f7ecd2", "#e3cfa6", "#bfa578", "#8a724a");
      // Fluffy cream tail
      hdEllipse(b, 64, 38, 10, 12, mane); hdEllipse(b, 68, 30, 7, 8, mane);
      // Legs with fluffy tufts
      hdTube(b, [[24,52],[22,68]], 5, 4, org); hdTube(b, [[36,54],[36,69]], 5, 4, org);
      hdTube(b, [[50,54],[52,69]], 5, 4, org); hdTube(b, [[58,52],[62,67]], 5, 4, org);
      for (const [lx, ly] of [[22,63],[36,64],[52,64],[62,62]]) hdEllipse(b, lx, ly, 5, 3, mane);
      // Body + tiger stripes
      hdEllipse(b, 43, 46, 19, 13, org);
      for (const sx of [38, 46, 54]) { b.line(sx, 36, sx-2, 46, "#1f1d24"); b.line(sx+1, 36, sx-1, 46, "#1f1d24"); }
      // Majestic fluffy mane!
      hdEllipse(b, 28, 36, 16, 15, mane);
      hdFillPoly(b, [[16,24],[28,12],[40,22]], mane);
      // Head
      hdEllipse(b, 26, 26, 10, 9, org);
      hdFillPoly(b, [[18,18],[22,10],[27,18]], org); hdFillPoly(b, [[30,17],[35,10],[37,19]], org);
      if (!back) {
        hdEllipse(b, 20, 29, 6, 4, org);
        b.rect(15, 28, 3, 2, "#141622");
        hdEye(b, 21, 22, "#243b55", true); hdEye(b, 29, 22, "#243b55", true);
        b.line(23, 20, 28, 17, "#1f1d24");
      }
    },

    eevee(b, back) {
      const fur  = HD_PAL("#e3b681", "#c99259", "#a8703b", "#7d4f25", "#523014");
      const ruff = HD_PAL("#fff8e8", "#f2e2be", "#d9c293", "#b09666", "#7d663e");
      // Bushy cream-tipped tail
      hdEllipse(b, 58, 44, 11, 13, fur); hdEllipse(b, 62, 36, 7, 7, ruff);
      // Legs & body
      hdEllipse(b, 30, 62, 5, 8, fur); hdEllipse(b, 48, 62, 5, 8, fur);
      hdEllipse(b, 40, 52, 13, 12, fur);
      // Fluffy neck ruff
      hdEllipse(b, 36, 43, 14, 9, ruff);
      // Big rabbit-fox ears
      hdFillPoly(b, [[16,12],[30,22],[24,32]], fur); hdFillPoly(b, [[19,16],[27,23],[24,29]], DARK);
      hdFillPoly(b, [[56,12],[42,22],[48,32]], fur); hdFillPoly(b, [[53,16],[45,23],[48,29]], DARK);
      // Cute head
      hdEllipse(b, 36, 31, 12, 11, fur);
      if (!back) {
        hdEye(b, 28, 28, "#4a2c14", false); hdEye(b, 40, 28, "#4a2c14", false);
        b.rect(35, 34, 3, 2, "#2e1a0c");
      }
    },

    vaporeon(b, back) {
      const aqua = HD_PAL("#9cf0ff", "#64d2ed", "#3ca8cc", "#267a9e", "#154e6b");
      const fin  = HD_PAL("#fff5ba", "#f0dc82", "#d4b955", "#a38930", "#6e5a1a");
      const ridge = HD_PAL("#4a82bd", "#2d5f99", "#1d4373", "#122b4d", "#0a1a30");
      // Long mermaid tail with forked fin
      hdTube(b, [[48,56],[62,56],[68,44],[64,30]], 9, 4, aqua);
      hdFillPoly(b, [[64,30],[54,20],[66,24]], aqua); hdFillPoly(b, [[64,30],[74,20],[66,24]], aqua);
      // Legs & sleek body
      hdEllipse(b, 26, 62, 6, 9, aqua); hdEllipse(b, 44, 62, 6, 9, aqua);
      hdEllipse(b, 38, 50, 15, 13, aqua);
      // White neck frill
      hdEllipse(b, 33, 38, 15, 8, WHITE);
      // Ear fins & head fin
      hdFillPoly(b, [[14,22],[26,24],[24,33]], fin);
      hdFillPoly(b, [[52,22],[40,24],[42,33]], fin);
      hdFillPoly(b, [[30,10],[35,20],[38,10]], fin);
      // Head
      hdEllipse(b, 33, 28, 11, 10, aqua);
      if (!back) {
        hdEye(b, 26, 26, "#1a2a40", false); hdEye(b, 36, 26, "#1a2a40", false);
        b.rect(32, 32, 3, 2, "#154e6b");
      } else {
        hdTube(b, [[35,34],[42,46],[54,54]], 3, 2, ridge);
      }
    },

    jolteon(b, back) {
      const yel = HD_PAL("#fff799", "#ffe042", "#ebbd1e", "#bd8c0d", "#805a05");
      // Spiky rear fur
      hdFillPoly(b, [[50,42],[68,36],[56,48]], yel);
      hdFillPoly(b, [[52,48],[70,48],[56,56]], yel);
      hdFillPoly(b, [[48,54],[64,60],[50,60]], yel);
      // Legs & body
      hdTube(b, [[26,52],[24,69]], 4, 3, yel); hdTube(b, [[36,54],[36,70]], 4, 3, yel);
      hdTube(b, [[50,54],[52,69]], 4, 3, yel);
      hdEllipse(b, 40, 48, 15, 11, yel);
      // Spiky white collar!
      for (const [sx, sy] of [[18,38],[24,46],[34,49],[44,46],[50,38]]) hdFillPoly(b, [[34,36],[sx,sy],[sx+6,sy-5]], WHITE);
      // Sharp ears
      hdFillPoly(b, [[18,8],[30,22],[23,28]], yel); hdFillPoly(b, [[21,12],[28,22],[24,25]], DARK);
      hdFillPoly(b, [[50,8],[38,22],[45,28]], yel); hdFillPoly(b, [[47,12],[40,22],[44,25]], DARK);
      hdEllipse(b, 34, 29, 11, 10, yel);
      if (!back) {
        hdEye(b, 26, 26, "#242838", true); hdEye(b, 37, 26, "#242838", true);
        b.rect(32, 33, 3, 2, "#141622");
      }
    },

    flareon(b, back) {
      const fire = HD_PAL("#ffae66", "#f27930", "#d9511a", "#a6330c", "#6e1d05");
      const fluff= HD_PAL("#fff7b8", "#f7df79", "#e0bc48", "#b38c26", "#7a5b12");
      // Giant flame-like fluffy tail!
      hdEllipse(b, 60, 42, 13, 15, fluff); hdFillPoly(b, [[54,30],[64,16],[72,34]], fluff);
      // Legs & body
      hdEllipse(b, 26, 62, 5, 8, fire); hdEllipse(b, 46, 62, 5, 8, fire);
      hdEllipse(b, 39, 50, 14, 12, fire);
      // Huge fluffy yellow collar
      hdEllipse(b, 34, 42, 15, 10, fluff);
      // Ears & head tuft
      hdFillPoly(b, [[16,12],[29,22],[23,30]], fire); hdFillPoly(b, [[52,12],[39,22],[45,30]], fire);
      hdEllipse(b, 34, 29, 11, 10, fire);
      hdFillPoly(b, [[28,20],[34,10],[40,20]], fluff);
      if (!back) {
        hdEye(b, 26, 26, "#1f1d24", false); hdEye(b, 37, 26, "#1f1d24", false);
        b.rect(33, 33, 3, 2, "#2e1206");
      }
    },

    scyther(b, back) {
      const grn  = HD_PAL("#a8f288", "#74cc54", "#4ea334", "#327520", "#1c4a10");
      const wing = HD_PAL("#ffffff", "#e6f5eb", "#c2decc", "#94b8a2", "#628570");
      // Translucent mantis wings
      hdFillPoly(b, [[40,34],[66,18],[70,34],[48,44]], wing);
      hdFillPoly(b, [[40,34],[14,18],[10,34],[32,44]], wing);
      // Legs & thorax
      hdTube(b, [[32,54],[26,68]], 4, 3, grn); hdTube(b, [[48,54],[54,68]], 4, 3, grn);
      hdEllipse(b, 40, 50, 10, 11, grn);
      hdEllipse(b, 40, 38, 8, 9, grn);
      // Razor white scythe arms!
      hdTube(b, [[32,36],[20,42]], 4, 3, grn);
      hdFillPoly(b, [[20,42],[8,24],[18,20],[24,38]], WHITE);
      hdTube(b, [[48,36],[60,42]], 4, 3, grn);
      hdFillPoly(b, [[60,42],[72,24],[62,20],[56,38]], WHITE);
      // Crested reptilian head
      hdFillPoly(b, [[33,18],[30,8],[38,16]], grn);
      hdFillPoly(b, [[47,18],[50,8],[42,16]], grn);
      hdFillPoly(b, [[31,18],[49,18],[45,29],[35,29]], grn);
      if (!back) {
        hdEye(b, 33, 21, "#e8c820", true); hdEye(b, 42, 21, "#e8c820", true);
      }
    },

    aerodactyl(b, back) {
      const rock = HD_PAL("#d4cae0", "#a99cbd", "#86789c", "#615475", "#3d334d");
      const memb = HD_PAL("#b094d4", "#8668b0", "#65498c", "#473069", "#2b1b42");
      // Massive pterodactyl wings!
      hdFillPoly(b, [[32,38],[6,14],[10,48],[26,44]], memb);
      hdTube(b, [[32,36],[18,22],[6,14]], 3, 2, rock);
      hdFillPoly(b, [[48,38],[74,14],[70,48],[54,44]], memb);
      hdTube(b, [[48,36],[62,22],[74,14]], 3, 2, rock);
      // Arrow-tipped tail
      hdTube(b, [[40,56],[46,68],[56,72]], 4, 2, rock);
      hdFillPoly(b, [[54,69],[64,74],[52,75]], rock);
      // Body & clawed feet
      hdEllipse(b, 40, 44, 11, 13, rock);
      hdTube(b, [[33,54],[28,66]], 3, 2, rock); hdTube(b, [[47,54],[52,66]], 3, 2, rock);
      // Horned pterosaur head & jaw
      hdFillPoly(b, [[34,18],[26,6],[38,16]], rock);
      hdFillPoly(b, [[46,18],[54,6],[42,16]], rock);
      hdFillPoly(b, [[30,22],[50,22],[40,36]], rock);
      if (!back) {
        hdEye(b, 33, 21, "#e83030", true); hdEye(b, 43, 21, "#e83030", true);
        b.rect(35, 30, 10, 3, "#5e1017");
        b.px(36, 30, "#ffffff"); b.px(39, 30, "#ffffff"); b.px(42, 30, "#ffffff");
      }
    },

    snorlax(b, back) {
      const teal = HD_PAL("#6ba8b5", "#447e8c", "#2d5f6e", "#1d434f", "#102830");
      // Big round sleeping giant
      hdEllipse(b, 40, 48, 25, 22, teal);
      if (!back) hdEllipse(b, 40, 51, 19, 17, CREAM);
      // Huge feet with cream pads
      hdEllipse(b, 20, 64, 9, 8, CREAM); hdEllipse(b, 60, 64, 9, 8, CREAM);
      hdEllipse(b, 20, 66, 4, 4, HD_PAL("#c9986b","#a8754a","#875832","#633d1e","#40240f"));
      hdEllipse(b, 60, 66, 4, 4, HD_PAL("#c9986b","#a8754a","#875832","#633d1e","#40240f"));
      // Arms
      hdEllipse(b, 16, 44, 8, 6, teal); hdEllipse(b, 64, 44, 8, 6, teal);
      // Ears & head
      hdFillPoly(b, [[24,18],[26,8],[33,16]], teal);
      hdFillPoly(b, [[56,18],[54,8],[47,16]], teal);
      hdEllipse(b, 40, 23, 14, 12, teal);
      if (!back) {
        hdEllipse(b, 40, 25, 11, 9, CREAM);
        b.rect(32, 23, 5, 2, "#141622"); b.rect(43, 23, 5, 2, "#141622"); // sleepy closed eyes
        b.rect(35, 29, 10, 2, "#141622"); b.px(36, 28, "#ffffff"); b.px(43, 28, "#ffffff");
      }
    },

    golem(b, back) {
      const rock = HD_PAL("#a89f91", "#857c6f", "#665e53", "#4a433a", "#2e2923");
      const skin = HD_PAL("#e3d5b8", "#c4b293", "#a18e70", "#7a694e", "#524532");
      // Massive faceted boulder shell
      hdEllipse(b, 40, 42, 22, 21, rock);
      // Rock facet lines
      b.line(24, 34, 40, 26, "#3a342c"); b.line(40, 26, 56, 34, "#3a342c");
      b.line(22, 46, 40, 52, "#3a342c"); b.line(40, 52, 58, 46, "#3a342c");
      b.line(40, 26, 40, 52, "#3a342c");
      // Reptilian limbs & clawed feet
      hdEllipse(b, 24, 64, 8, 7, skin); hdEllipse(b, 56, 64, 8, 7, skin);
      hdTube(b, [[20,44],[10,50]], 6, 5, skin); hdTube(b, [[60,44],[70,50]], 6, 5, skin);
      if (!back) {
        hdEllipse(b, 40, 38, 10, 8, skin);
        hdEye(b, 33, 35, "#d92b3a", true); hdEye(b, 43, 35, "#d92b3a", true);
        b.rect(35, 42, 10, 2, "#2e2923");
      }
      hdClaws(b, 18, 69, 3, 4); hdClaws(b, 50, 69, 3, 4);
    },

    poliwrath(b, back) {
      const blu = HD_PAL("#8cb8f5", "#5a8ee0", "#3a6cc2", "#264e96", "#163166");
      // Muscular stance
      hdEllipse(b, 28, 62, 8, 8, blu); hdEllipse(b, 52, 62, 8, 8, blu);
      hdEllipse(b, 40, 42, 20, 19, blu);
      // Big muscular arms with white boxing gloves!
      hdTube(b, [[22,38],[12,42]], 7, 6, blu); hdEllipse(b, 11, 46, 7, 7, WHITE);
      hdTube(b, [[58,38],[68,42]], 7, 6, blu); hdEllipse(b, 69, 46, 7, 7, WHITE);
      if (!back) {
        // White belly swirl
        hdEllipse(b, 40, 46, 13, 12, WHITE);
        for (let t = 0; t < 3.8 * Math.PI; t += 0.14) {
          const r = t * 0.9;
          b.rect(Math.round(40 + Math.cos(t) * r), Math.round(46 + Math.sin(t) * r), 2, 2, "#141622");
        }
        // Fierce frog eyes
        hdEllipse(b, 31, 24, 6, 5, blu); hdEllipse(b, 49, 24, 6, 5, blu);
        hdEye(b, 28, 22, "#141622", true); hdEye(b, 46, 22, "#141622", true);
      } else {
        hdEllipse(b, 31, 24, 6, 5, blu); hdEllipse(b, 49, 24, 6, 5, blu);
      }
    },

    golduck(b, back) {
      const blu = HD_PAL("#7fc8f5", "#4ea0db", "#2f7bb8", "#1d588a", "#10375c");
      // Sleek swimming tail
      hdTube(b, [[46,56],[64,54],[72,46]], 5, 2, blu);
      // Legs & webbed feet
      hdTube(b, [[32,54],[28,68]], 5, 4, blu); hdTube(b, [[48,54],[52,68]], 5, 4, blu);
      hdFillPoly(b, [[20,69],[33,66],[32,72]], CREAM); hdFillPoly(b, [[60,69],[47,66],[48,72]], CREAM);
      // Athletic torso & clawed arms
      hdEllipse(b, 40, 44, 13, 15, blu);
      hdTube(b, [[28,38],[16,44],[14,50]], 4, 3, blu);
      hdTube(b, [[52,38],[64,44],[66,50]], 4, 3, blu);
      // Head spikes
      for (const [hx, hy] of [[33,10],[40,8],[47,10]]) hdFillPoly(b, [[40,18],[hx,hy],[hx+3,18]], blu);
      hdEllipse(b, 40, 23, 10, 9, blu);
      if (!back) {
        hdEllipse(b, 40, 20, 3, 3, RED); // glowing red forehead gem!
        hdFillPoly(b, [[34,26],[46,26],[40,34]], CREAM); // duck bill
        hdEye(b, 32, 21, "#e83030", true); hdEye(b, 44, 21, "#e83030", true);
      }
    },

    butterfree(b, back) {
      const purp = HD_PAL("#988cd6", "#7165b5", "#524694", "#392e70", "#221a4a");
      const wing = HD_PAL("#ffffff", "#eef3fa", "#d8e2f0", "#b3c0d4", "#8291a8");
      // Giant patterned butterfly wings!
      hdEllipse(b, 19, 30, 15, 16, wing); hdEllipse(b, 61, 30, 15, 16, wing);
      hdEllipse(b, 22, 50, 11, 10, wing); hdEllipse(b, 58, 50, 11, 10, wing);
      // Wing vein markings
      b.line(12, 24, 30, 34, "#2c3448"); b.line(10, 34, 30, 36, "#2c3448");
      b.line(68, 24, 50, 34, "#2c3448"); b.line(70, 34, 50, 36, "#2c3448");
      b.rect(14, 48, 8, 5, "#2c3448"); b.rect(58, 48, 8, 5, "#2c3448");
      // Body & cyan feet/hands
      hdEllipse(b, 40, 44, 11, 14, purp);
      hdEllipse(b, 33, 58, 4, 6, HD_PAL("#b0e8ff","#7cc8f0","#50a2d4","#3276a3","#1b4d70"));
      hdEllipse(b, 47, 58, 4, 6, HD_PAL("#b0e8ff","#7cc8f0","#50a2d4","#3276a3","#1b4d70"));
      // Antennae
      b.line(35, 24, 28, 12, "#221a4a"); b.line(45, 24, 52, 12, "#221a4a");
      if (!back) {
        // Huge faceted red compound eyes!
        hdEllipse(b, 34, 34, 5, 6, RED); hdEllipse(b, 46, 34, 5, 6, RED);
        b.px(32, 32, "#ffffff"); b.px(44, 32, "#ffffff");
        hdEllipse(b, 40, 42, 4, 3, HD_PAL("#b0e8ff","#7cc8f0","#50a2d4","#3276a3","#1b4d70"));
      }
    },

    beedrill(b, back) {
      const yel = HD_PAL("#fff08a", "#ffd53d", "#e6b019", "#b5820b", "#785104");
      const wing= HD_PAL("#ffffff", "#e8f2ff", "#c7dbf5", "#9bb5d9", "#6c87ad");
      // Translucent wasp wings
      hdFillPoly(b, [[40,34],[10,16],[14,34],[34,40]], wing);
      hdFillPoly(b, [[40,34],[70,16],[66,34],[46,40]], wing);
      // Striped abdomen & stinger
      hdEllipse(b, 40, 56, 12, 13, yel);
      b.rect(30, 52, 20, 4, "#1a1c26"); b.rect(31, 60, 18, 4, "#1a1c26");
      hdFillPoly(b, [[37,68],[40,76],[43,68]], WHITE);
      // Thorax & twin lance drills!
      hdEllipse(b, 40, 38, 9, 9, yel);
      hdFillPoly(b, [[30,38],[10,48],[18,54],[33,44]], WHITE);
      hdFillPoly(b, [[50,38],[70,48],[62,54],[47,44]], WHITE);
      // Head & antennae
      hdEllipse(b, 40, 24, 9, 8, yel);
      b.line(35, 17, 28, 10, "#141622"); b.line(45, 17, 52, 10, "#141622");
      if (!back) {
        hdEllipse(b, 35, 24, 4, 5, RED); hdEllipse(b, 45, 24, 4, 5, RED);
        b.px(34, 22, "#ffffff"); b.px(44, 22, "#ffffff");
      }
    },

    ninetales(b, back) {
      const coat = HD_PAL("#fffdf2", "#f7ecd0", "#e6d2a3", "#bfa675", "#8a7248");
      const tip  = HD_PAL("#ffaa66", "#f07c3a", "#d4581e", "#a13a0e", "#6b2205");
      // Nine fanning majestic tails!
      const tailAngles = [-1.1, -0.8, -0.5, -0.2, 0.1, 0.4, 0.7, 1.0];
      for (const a of tailAngles) {
        const tx = Math.round(46 + Math.cos(a - 0.6) * 26);
        const ty = Math.round(44 + Math.sin(a - 0.6) * 26);
        hdTube(b, [[44,48],[Math.round((44+tx)/2), Math.round((48+ty)/2)],[tx,ty]], 5, 3, coat);
        hdEllipse(b, tx, ty, 3, 3, tip);
      }
      // Graceful fox body & legs
      hdTube(b, [[28,52],[26,69]], 4, 3, coat); hdTube(b, [[42,54],[42,69]], 4, 3, coat);
      hdEllipse(b, 36, 48, 12, 10, coat);
      hdTube(b, [[30,44],[26,28]], 6, 5, coat);
      // Head crest & fox ears
      hdFillPoly(b, [[18,16],[25,22],[21,28]], coat); hdFillPoly(b, [[34,16],[29,22],[33,28]], coat);
      hdFillPoly(b, [[22,22],[26,10],[32,20]], coat);
      hdEllipse(b, 26, 26, 8, 7, coat);
      if (!back) {
        hdEye(b, 20, 24, "#d92b3a", false); hdEye(b, 28, 24, "#d92b3a", false);
      }
    },

    rapidash(b, back) {
      const coat = HD_PAL("#fffdf5", "#f7ecd5", "#e3d0ab", "#bba379", "#87704c");
      // Blazing mane & tail!
      hdFlame(b, 62, 42, 1.3); hdFlame(b, 56, 36, 1.0);
      hdFlame(b, 36, 22, 1.0); hdFlame(b, 42, 30, 0.9);
      // Horse legs & hooves
      for (const [lx, ly] of [[24,68],[34,68],[50,68],[60,66]]) {
        hdTube(b, [[lx,48],[lx,ly]], 4, 3, coat);
        b.rect(lx-2, ly, 5, 3, "#2b2f3d");
      }
      hdEllipse(b, 42, 44, 18, 10, coat);
      hdTube(b, [[28,40],[24,26]], 6, 5, coat);
      // Unicorn horn & head
      hdFillPoly(b, [[22,18],[12,6],[26,16]], WHITE);
      hdEllipse(b, 23, 23, 8, 6, coat);
      if (!back) {
        hdEye(b, 19, 21, "#c92a2a", true);
      }
    },

    kangaskhan(b, back) {
      const brn = HD_PAL("#d9b08c", "#b88a63", "#946844", "#6e4a2d", "#472d18");
      // Thick kangaroo tail
      hdTube(b, [[50,56],[66,58],[72,50]], 8, 4, brn);
      // Heavy legs & body
      hdEllipse(b, 26, 62, 9, 10, brn); hdEllipse(b, 52, 62, 9, 10, brn);
      hdEllipse(b, 39, 46, 19, 18, brn);
      // Shoulder plates
      hdEllipse(b, 24, 36, 8, 6, brn); hdEllipse(b, 54, 36, 8, 6, brn);
      hdTube(b, [[22,40],[14,48]], 5, 4, brn); hdTube(b, [[56,40],[64,48]], 5, 4, brn);
      // Head
      hdEllipse(b, 39, 24, 12, 10, brn);
      hdFillPoly(b, [[26,16],[31,20],[28,24]], brn); hdFillPoly(b, [[52,16],[47,20],[50,24]], brn);
      if (!back) {
        hdEllipse(b, 39, 50, 12, 11, CREAM);
        // Cute purple baby joey peeking from pouch!
        const joey = HD_PAL("#c7a6e0", "#9c78bd", "#7a589c", "#583c75", "#38224f");
        hdEllipse(b, 39, 46, 6, 6, joey);
        b.px(37, 45, "#141622"); b.px(41, 45, "#141622");
        hdEye(b, 32, 22, "#141622", false); hdEye(b, 43, 22, "#141622", false);
      }
      hdClaws(b, 20, 70, 3, 4); hdClaws(b, 46, 70, 3, 4);
    },

    hitmonlee(b, back) {
      const tan = HD_PAL("#e8c399", "#c99f71", "#a67d50", "#7d5b36", "#52391f");
      // Coiled spring legs!
      hdTube(b, [[32,50],[24,62],[20,70]], 5, 4, tan);
      hdTube(b, [[48,50],[58,62],[62,70]], 5, 4, tan);
      for (const y of [56, 61, 66]) { b.rect(21, y, 8, 2, "#f5f0e1"); b.rect(53, y, 8, 2, "#f5f0e1"); }
      // Almond body + spring arms
      hdEllipse(b, 40, 38, 14, 17, tan);
      hdTube(b, [[26,34],[14,38]], 4, 4, tan); hdTube(b, [[54,34],[66,38]], 4, 4, tan);
      if (!back) {
        b.rect(31, 31, 18, 6, "#141622");
        b.rect(33, 33, 4, 3, "#ffffff"); b.rect(43, 33, 4, 3, "#ffffff");
        b.px(35, 34, "#141622"); b.px(45, 34, "#141622");
      }
    },

    hitmonchan(b, back) {
      const brn  = HD_PAL("#d9a886", "#b8825e", "#946140", "#6e4429", "#472916");
      const tunic= HD_PAL("#f2d9f5", "#d9b0de", "#ba88c2", "#916199", "#633c6b");
      // Boxer legs & shoes
      hdTube(b, [[32,54],[28,68]], 5, 4, brn); hdTube(b, [[48,54],[52,68]], 5, 4, brn);
      hdEllipse(b, 27, 70, 6, 3, tunic); hdEllipse(b, 53, 70, 6, 3, tunic);
      // Tunic & shoulder pads
      hdFillPoly(b, [[28,34],[52,34],[56,56],[24,56]], tunic);
      hdEllipse(b, 24, 36, 6, 5, tunic); hdEllipse(b, 56, 36, 6, 5, tunic);
      // Red boxing gloves!
      hdTube(b, [[22,38],[14,42]], 4, 4, brn); hdEllipse(b, 14, 44, 7, 7, RED);
      hdTube(b, [[58,38],[66,32]], 4, 4, brn); hdEllipse(b, 66, 30, 7, 7, RED);
      // Crested head
      hdEllipse(b, 40, 22, 10, 9, brn);
      for (const hx of [33, 38, 43, 47]) hdFillPoly(b, [[hx-2,16],[hx,9],[hx+2,16]], brn);
      if (!back) {
        hdEye(b, 33, 20, "#141622", true); hdEye(b, 43, 20, "#141622", true);
      }
    },

    electabuzz(b, back) {
      const yel = HD_PAL("#fff48f", "#ffd93b", "#e6b417", "#b5850a", "#785304");
      // Whip tail
      hdTube(b, [[50,56],[66,48],[68,32]], 4, 3, yel);
      // Legs & body
      hdEllipse(b, 28, 62, 7, 9, yel); hdEllipse(b, 52, 62, 7, 9, yel);
      hdEllipse(b, 40, 44, 15, 16, yel);
      // Black lightning-bolt stripes!
      b.rect(28, 38, 24, 4, "#181a24"); b.rect(28, 46, 24, 4, "#181a24");
      hdFillPoly(b, [[34,36],[44,36],[38,44],[46,44],[36,54]], "#181a24");
      // Arms
      hdTube(b, [[26,38],[14,44],[12,52]], 5, 4, yel);
      hdTube(b, [[54,38],[66,44],[68,52]], 5, 4, yel);
      // Antennae & head
      b.line(34, 18, 30, 8, "#181a24"); hdEllipse(b, 30, 8, 3, 3, "#181a24");
      b.line(46, 18, 50, 8, "#181a24"); hdEllipse(b, 50, 8, 3, 3, "#181a24");
      hdEllipse(b, 40, 24, 11, 9, yel);
      if (!back) {
        hdEye(b, 32, 21, "#d92b3a", true); hdEye(b, 44, 21, "#d92b3a", true);
        b.rect(34, 28, 12, 2, "#181a24");
      }
    },

    magmar(b, back) {
      const red = HD_PAL("#ff9e70", "#f25f30", "#d43819", "#9e200b", "#661004");
      const yel = HD_PAL("#fff48f", "#ffd93b", "#e6b417", "#b5850a", "#785304");
      // Flaming tail
      hdTube(b, [[48,56],[62,52]], 5, 3, red); hdFlame(b, 66, 46, 1.0);
      // Legs & body
      hdEllipse(b, 28, 62, 7, 9, red); hdEllipse(b, 52, 62, 7, 9, red);
      hdEllipse(b, 40, 44, 15, 16, red);
      if (!back) hdEllipse(b, 40, 46, 10, 12, yel);
      // Flame collar
      for (const fx of [26, 34, 46, 54]) hdFillPoly(b, [[fx-4,34],[fx,24],[fx+4,34]], yel);
      // Arms with wrist cuffs
      hdTube(b, [[26,38],[14,44]], 5, 4, red); hdTube(b, [[54,38],[66,44]], 5, 4, red);
      // Forehead flame lobes & duck-bill face
      hdEllipse(b, 35, 15, 5, 6, red); hdEllipse(b, 45, 15, 5, 6, red);
      hdEllipse(b, 40, 24, 10, 9, red);
      if (!back) {
        hdFillPoly(b, [[34,26],[46,26],[40,33]], yel);
        hdEye(b, 32, 21, "#141622", true); hdEye(b, 44, 21, "#141622", true);
      }
    },

    jynx(b, back) {
      const hair = HD_PAL("#fff7a8", "#f7e06d", "#dbbd3d", "#ad8f1f", "#735b0d");
      const face = HD_PAL("#9462b8", "#6d3e94", "#4f2673", "#361652", "#200b33");
      // Flowing blonde hair behind
      hdEllipse(b, 40, 32, 20, 18, hair);
      hdFillPoly(b, [[20,30],[16,54],[30,48]], hair);
      hdFillPoly(b, [[60,30],[64,54],[50,48]], hair);
      // Flowing crimson gown
      hdFillPoly(b, [[26,42],[54,42],[64,72],[16,72]], RED);
      b.rect(18, 68, 44, 4, "#ffffff");
      // Purple arms
      hdTube(b, [[26,44],[14,50]], 4, 3, face); hdTube(b, [[54,44],[66,50]], 4, 3, face);
      // Head
      hdEllipse(b, 40, 27, 11, 10, face);
      hdFillPoly(b, [[26,20],[40,12],[54,20],[40,22]], hair);
      if (!back) {
        hdEye(b, 33, 24, "#243b55", false); hdEye(b, 43, 24, "#243b55", false);
        hdEllipse(b, 40, 33, 5, 3, PINK);
      }
    },

    ditto(b, back) {
      const blob = HD_PAL("#f2b8ff", "#d988f0", "#b861d4", "#8c3ea8", "#5c2273");
      // Classic lumpy smiling lavender goo!
      hdEllipse(b, 40, 48, 22, 16, blob);
      hdEllipse(b, 24, 36, 9, 8, blob); hdEllipse(b, 56, 36, 9, 8, blob);
      hdEllipse(b, 38, 32, 11, 9, blob);
      hdEllipse(b, 22, 56, 10, 8, blob); hdEllipse(b, 58, 56, 10, 8, blob);
      if (!back) {
        b.rect(32, 41, 3, 3, "#141622"); b.rect(46, 41, 3, 3, "#141622");
        b.line(31, 48, 49, 48, "#141622"); b.line(33, 49, 47, 49, "#141622");
      }
    },

    porygon(b, back) {
      const pk = HD_PAL("#ff9eb8", "#f0688f", "#d4426e", "#9e264c", "#66122e");
      const cy = HD_PAL("#9cf0ff", "#5ccce6", "#36a2c2", "#207694", "#114b63");
      // Low-poly origami cyber duck!
      hdFillPoly(b, [[48,50],[70,34],[72,44],[52,58]], cy); // polygonal tail
      hdFillPoly(b, [[24,58],[36,54],[36,68],[20,68]], cy); // left foot
      hdFillPoly(b, [[44,58],[56,54],[60,68],[44,68]], cy); // right foot
      hdFillPoly(b, [[26,38],[54,38],[58,56],[22,56]], pk); // body
      if (!back) hdFillPoly(b, [[28,42],[44,42],[42,56],[26,56]], cy); // chest plate
      // Polygonal head & beak
      hdFillPoly(b, [[24,18],[46,18],[50,36],[22,36]], pk);
      if (!back) {
        hdFillPoly(b, [[10,28],[24,24],[24,34]], cy);
        b.rect(28, 24, 5, 5, "#ffffff"); b.rect(30, 26, 2, 2, "#141622");
      }
    },

    kabutops(b, back) {
      const sh = HD_PAL("#d4a77a", "#b38152", "#8f5f36", "#694120", "#42260f");
      // Tail & legs
      hdTube(b, [[46,56],[62,62],[70,58]], 5, 2, sh);
      hdTube(b, [[32,54],[26,70]], 4, 3, sh); hdTube(b, [[48,54],[54,70]], 4, 3, sh);
      // Sleek fossil torso
      hdEllipse(b, 40, 44, 11, 14, sh);
      // Twin curved bone scythes!
      hdFillPoly(b, [[30,38],[8,28],[12,48],[26,44]], WHITE);
      hdFillPoly(b, [[50,38],[72,28],[68,48],[54,44]], WHITE);
      // Iconic crescent helmet head!
      hdFillPoly(b, [[16,22],[40,10],[64,22],[56,30],[24,30]], sh);
      if (!back) {
        b.rect(28, 22, 24, 5, "#181a24");
        b.rect(31, 23, 4, 3, "#e83030"); b.rect(45, 23, 4, 3, "#e83030");
      }
    },

    omastar(b, back) {
      const sh  = HD_PAL("#fff0c7", "#e3cba1", "#bfa378", "#947850", "#634e30");
      const blu = HD_PAL("#94d4f7", "#5caee0", "#3a87bd", "#246191", "#143d61");
      // Spiked spiral ammonite shell
      hdEllipse(b, 44, 34, 20, 19, sh);
      hdFillPoly(b, [[36,16],[40,6],[44,16]], sh);
      hdFillPoly(b, [[52,18],[62,10],[58,24]], sh);
      hdFillPoly(b, [[60,30],[72,28],[62,38]], sh);
      // Spiral line
      for (let t = 0; t < 3.2 * Math.PI; t += 0.16) {
        const r = t * 1.3;
        b.px(Math.round(46 + Math.cos(t) * r), Math.round(34 + Math.sin(t) * r), "#634e30");
      }
      // Tentacles
      for (const tx of [24, 32, 40, 48, 56]) hdTube(b, [[tx,52],[tx-4,66],[tx+2,72]], 4, 2, blu);
      if (!back) {
        hdEllipse(b, 34, 46, 12, 9, blu);
        hdEye(b, 26, 42, "#e83030", true); hdEye(b, 38, 42, "#e83030", true);
        hdFillPoly(b, [[31,50],[37,50],[34,55]], WHITE); // beak
      }
    },

    tauros(b, back) {
      const hide = HD_PAL("#dba776", "#ba8150", "#966135", "#6e4320", "#47280f");
      const mane = HD_PAL("#8c6b54", "#6b4d3a", "#4f3626", "#362317", "#21130b");
      // Three whipping tails!
      hdTube(b, [[58,44],[70,32],[74,24]], 2, 2, hide);
      hdTube(b, [[58,48],[72,44],[76,40]], 2, 2, hide);
      hdTube(b, [[58,52],[70,56],[74,62]], 2, 2, hide);
      // Legs & bull body
      for (const lx of [26, 36, 50, 58]) { hdTube(b, [[lx,52],[lx,69]], 4, 3, hide); b.rect(lx-2, 68, 5, 3, "#1f1d24"); }
      hdEllipse(b, 43, 46, 18, 12, hide);
      // Shaggy dark brown mane
      hdEllipse(b, 28, 38, 14, 14, mane);
      // Curved bull horns & head
      hdFillPoly(b, [[16,24],[8,10],[22,20]], WHITE);
      hdFillPoly(b, [[36,24],[44,10],[32,20]], WHITE);
      hdEllipse(b, 26, 32, 9, 8, hide);
      if (!back) {
        hdEye(b, 20, 29, "#141622", true); hdEye(b, 29, 29, "#141622", true);
        for (const [bx, by] of [[24,25],[26,23],[28,25]]) b.rect(bx, by, 2, 2, "#c4ccd9");
      }
    },

    cubone(b, back) {
      const brn = HD_PAL("#d9a97c", "#b88456", "#946238", "#6e4422", "#472910");
      // Tail & legs
      hdTube(b, [[48,58],[62,56]], 5, 2, brn);
      hdEllipse(b, 30, 62, 6, 8, brn); hdEllipse(b, 48, 62, 6, 8, brn);
      hdEllipse(b, 39, 48, 13, 13, brn);
      if (!back) hdEllipse(b, 38, 50, 8, 9, CREAM);
      // Bone club!
      hdTube(b, [[52,44],[64,34]], 3, 3, WHITE);
      hdEllipse(b, 66, 32, 4, 4, WHITE); hdEllipse(b, 63, 30, 3, 3, WHITE);
      // Iconic skull helmet!
      hdEllipse(b, 37, 29, 13, 11, WHITE);
      hdFillPoly(b, [[28,20],[24,11],[34,19]], WHITE); hdFillPoly(b, [[44,20],[48,11],[40,19]], WHITE);
      if (!back) {
        hdEllipse(b, 31, 33, 8, 5, WHITE);
        hdEye(b, 28, 27, "#141622", true); hdEye(b, 40, 27, "#141622", true);
        b.line(35, 20, 37, 26, "#8c96a8"); // skull crack
      }
    },

    marowak(b, back) {
      const brn = HD_PAL("#d4a274", "#b07d50", "#8c5c34", "#663f1f", "#40250e");
      // Longer tail & taller warrior stance
      hdTube(b, [[48,56],[66,52],[72,44]], 5, 2, brn);
      hdEllipse(b, 28, 62, 7, 9, brn); hdEllipse(b, 48, 62, 7, 9, brn);
      hdEllipse(b, 38, 46, 13, 14, brn);
      if (!back) hdEllipse(b, 38, 48, 9, 10, CREAM);
      // Large bone club held aloft!
      hdTube(b, [[52,42],[66,24]], 3, 3, WHITE);
      hdEllipse(b, 68, 22, 5, 4, WHITE); hdEllipse(b, 64, 20, 4, 4, WHITE);
      // Sharp fused skull head
      hdFillPoly(b, [[22,30],[36,16],[52,24],[44,36],[24,36]], WHITE);
      hdFillPoly(b, [[34,18],[32,8],[40,16]], WHITE); hdFillPoly(b, [[44,18],[50,8],[48,20]], WHITE);
      if (!back) {
        hdEye(b, 29, 25, "#141622", true); hdEye(b, 41, 25, "#141622", true);
      }
    },

    clefable(b, back) {
      // Cute fairy ears & curled hair tuft
      hdFillPoly(b, [[18,12],[30,24],[22,32]], PINK); hdFillPoly(b, [[18,12],[24,18],[20,22]], DARK);
      hdFillPoly(b, [[62,12],[50,24],[58,32]], PINK); hdFillPoly(b, [[62,12],[56,18],[60,22]], DARK);
      // Back fairy wings
      hdFillPoly(b, [[24,38],[10,32],[14,48],[26,46]], PINK);
      hdFillPoly(b, [[56,38],[70,32],[66,48],[54,46]], PINK);
      // Plump body & feet
      hdEllipse(b, 28, 64, 7, 6, PINK); hdEllipse(b, 52, 64, 7, 6, PINK);
      hdEllipse(b, 40, 44, 19, 20, PINK);
      hdEllipse(b, 40, 22, 7, 6, PINK); // head curl
      hdEllipse(b, 20, 46, 6, 5, PINK); hdEllipse(b, 60, 46, 6, 5, PINK);
      if (!back) {
        b.rect(31, 36, 4, 5, "#141622"); b.px(32, 37, "#ffffff");
        b.rect(45, 36, 4, 5, "#141622"); b.px(46, 37, "#ffffff");
        b.line(37, 44, 43, 44, "#7a2c54");
      } else {
        hdEllipse(b, 40, 56, 7, 6, PINK); // curled tail
      }
    },

    wigglytuff(b, back) {
      // Tall rabbit ears!
      hdEllipse(b, 28, 16, 6, 13, PINK); hdEllipse(b, 28, 17, 3, 9, DARK);
      hdEllipse(b, 52, 16, 6, 13, PINK); hdEllipse(b, 52, 17, 3, 9, DARK);
      // Round balloon body
      hdEllipse(b, 40, 46, 20, 21, PINK);
      hdEllipse(b, 28, 66, 7, 5, PINK); hdEllipse(b, 52, 66, 7, 5, PINK);
      hdEllipse(b, 19, 46, 6, 5, PINK); hdEllipse(b, 61, 46, 6, 5, PINK);
      if (!back) {
        hdEllipse(b, 40, 52, 14, 13, WHITE);
        hdEllipse(b, 40, 26, 7, 5, PINK); // forehead curl
        // Giant turquoise eyes!
        hdEllipse(b, 31, 37, 5, 5, HD_PAL("#9cf0ff","#4ec4d9","#2694ab","#15667a","#0b3d4a"));
        hdEllipse(b, 49, 37, 5, 5, HD_PAL("#9cf0ff","#4ec4d9","#2694ab","#15667a","#0b3d4a"));
        b.rect(30, 35, 2, 2, "#ffffff"); b.rect(48, 35, 2, 2, "#ffffff");
        b.line(38, 43, 42, 43, "#7a2c54");
      }
    },

    raichu(b, back) {
      const org = HD_PAL("#ffcf75", "#f5a336", "#d97d1a", "#a6560c", "#6e3404");
      const brn = HD_PAL("#9e6e48", "#7a4e2e", "#59341b", "#3d210e", "#241106");
      // Long whip tail with yellow lightning bolt tip!
      hdTube(b, [[48,58],[62,56],[68,40],[64,24]], 2, 2, DARK);
      hdFillPoly(b, [[64,24],[76,12],[70,26],[76,30],[60,34]], GOLD);
      // Legs & body
      hdEllipse(b, 28, 63, 7, 8, org); hdEllipse(b, 50, 63, 7, 8, org);
      hdEllipse(b, 26, 69, 8, 4, brn); hdEllipse(b, 52, 69, 8, 4, brn);
      hdEllipse(b, 39, 48, 15, 15, org);
      if (!back) hdEllipse(b, 39, 50, 10, 11, WHITE);
      else { b.rect(28, 44, 22, 4, "#59341b"); b.rect(29, 52, 20, 4, "#59341b"); }
      // Brown paws
      hdEllipse(b, 23, 44, 5, 4, brn); hdEllipse(b, 55, 44, 5, 4, brn);
      // Curled Raichu ears!
      hdFillPoly(b, [[16,12],[30,22],[24,28]], brn); hdFillPoly(b, [[14,16],[22,18],[18,24]], GOLD);
      hdFillPoly(b, [[62,12],[48,22],[54,28]], brn); hdFillPoly(b, [[64,16],[56,18],[60,24]], GOLD);
      hdEllipse(b, 39, 29, 12, 11, org);
      if (!back) {
        hdEye(b, 31, 26, "#141622", false); hdEye(b, 43, 26, "#141622", false);
        hdEllipse(b, 28, 33, 3, 3, GOLD); hdEllipse(b, 50, 33, 3, 3, GOLD);
      }
    },

    sandslash(b, back) {
      const yel  = HD_PAL("#fff099", "#f2cf5c", "#d4aa35", "#a37c1c", "#6e500d");
      const quill= HD_PAL("#d99d6a", "#b57443", "#8f5226", "#663614", "#401e08");
      // Giant armored brown quills across back!
      for (const [qx, qy, tx, ty] of [[24,24,12,12],[36,18,32,6],[48,20,56,8],[56,30,70,22],[58,42,72,38],[56,52,70,54]]) {
        hdFillPoly(b, [[qx-4,qy+4],[tx,ty],[qx+5,qy+6]], quill);
      }
      // Body & legs
      hdEllipse(b, 28, 62, 7, 8, yel); hdEllipse(b, 48, 62, 7, 8, yel);
      hdEllipse(b, 38, 48, 15, 14, yel);
      if (!back) hdEllipse(b, 36, 50, 10, 10, WHITE);
      // Huge slashing claws!
      hdTube(b, [[24,42],[14,46]], 5, 4, yel); hdFillPoly(b, [[14,44],[4,48],[14,50]], WHITE); hdFillPoly(b, [[14,48],[6,55],[16,52]], WHITE);
      hdTube(b, [[50,42],[60,46]], 5, 4, yel); hdFillPoly(b, [[60,44],[70,48],[60,50]], WHITE);
      // Head
      hdEllipse(b, 34, 30, 10, 9, yel);
      if (!back) {
        hdEye(b, 27, 27, "#141622", true); hdEye(b, 38, 27, "#141622", true);
      }
    },
  };

  window.PokemonArt.registerHDSprites(BATCH_A);

  const BATCH_B = {
    slowbro(b, back) {
      const sh = HD_PAL("#e8e0d8", "#c7bdb4", "#a3988e", "#7a7067", "#524a43");
      // Shellder biting the tail!
      hdEllipse(b, 60, 56, 12, 11, sh);
      hdFillPoly(b, [[60,46],[68,38],[68,48]], sh); hdFillPoly(b, [[66,54],[76,56],[66,60]], sh);
      b.rect(58, 52, 3, 3, "#141622"); b.rect(64, 52, 3, 3, "#141622");
      // Plump pink body & legs
      hdEllipse(b, 26, 62, 8, 8, PINK); hdEllipse(b, 46, 62, 8, 8, PINK);
      hdEllipse(b, 36, 48, 17, 17, PINK);
      if (!back) {
        hdEllipse(b, 35, 50, 12, 12, CREAM);
        b.line(26, 46, 44, 46, "#bfa675"); b.line(26, 52, 44, 52, "#bfa675");
      }
      hdTube(b, [[22,42],[14,48]], 5, 4, PINK); hdTube(b, [[48,42],[56,48]], 5, 4, PINK);
      // Dopey head & ears
      hdEllipse(b, 36, 26, 12, 10, PINK);
      hdEllipse(b, 26, 18, 4, 4, PINK); hdEllipse(b, 46, 18, 4, 4, PINK);
      if (!back) {
        hdEllipse(b, 36, 30, 9, 5, CREAM);
        hdEye(b, 28, 22, "#141622", false); hdEye(b, 40, 22, "#141622", false);
      }
    },

    cloyster(b, back) {
      const sh = HD_PAL("#b8a3e6", "#8c74c7", "#6952a3", "#49367a", "#2d1f52");
      const inn= HD_PAL("#666882", "#474961", "#303247", "#1f2030", "#12131f");
      // Spiked bivalve shell!
      for (const [sx, sy, tx, ty] of [[40,14,40,4],[22,22,12,12],[58,22,68,12],[14,40,4,40],[66,40,76,40],[22,58,12,68],[58,58,68,68],[40,66,40,75]]) {
        hdFillPoly(b, [[sx-5,sy-3],[tx,ty],[sx+5,sy+3]], sh);
      }
      hdEllipse(b, 40, 42, 22, 22, sh);
      if (!back) {
        hdEllipse(b, 40, 42, 14, 15, inn);
        hdFillPoly(b, [[37,26],[40,16],[43,26]], WHITE); // forehead horn
        hdEye(b, 31, 38, "#ffffff", true); hdEye(b, 45, 38, "#ffffff", true);
        b.rect(34, 48, 12, 3, "#ffffff"); // grinning mouth
      } else {
        b.line(40, 20, 40, 64, "#2d1f52");
      }
    },

    exeggutor(b, back) {
      const trk = HD_PAL("#e3b981", "#c29259", "#9e6f3b", "#754e24", "#4d3012");
      const leaf= HD_PAL("#a8f288", "#70cc52", "#4aa332", "#2f751e", "#1b4a0e");
      // Palm tree legs & trunk
      hdEllipse(b, 30, 66, 7, 6, trk); hdEllipse(b, 50, 66, 7, 6, trk);
      hdFillPoly(b, [[32,32],[48,32],[52,66],[28,66]], trk);
      // Palm fronds at top!
      hdFillPoly(b, [[40,22],[10,10],[22,26]], leaf);
      hdFillPoly(b, [[40,22],[70,10],[58,26]], leaf);
      hdFillPoly(b, [[40,20],[28,4],[40,18]], leaf);
      hdFillPoly(b, [[40,20],[52,4],[40,18]], leaf);
      hdFillPoly(b, [[40,24],[12,26],[28,34]], leaf);
      hdFillPoly(b, [[40,24],[68,26],[52,34]], leaf);
      // Three coconut heads!
      const heads = [[27,32],[40,29],[53,32]];
      for (const [hx, hy] of heads) {
        hdEllipse(b, hx, hy, 8, 9, CREAM);
        if (!back) {
          b.rect(hx-4, hy-2, 3, 3, "#141622"); b.rect(hx+2, hy-2, 3, 3, "#141622");
          b.rect(hx-3, hy+3, 6, 2, "#8f3232");
        }
      }
    },

    weezing(b, back) {
      const purp = HD_PAL("#cc9ce8", "#a470c7", "#804ea3", "#5c347a", "#3b1d52");
      const gas  = HD_PAL("#f2f7b0", "#d9e382", "#b8c45c", "#8f9c3b", "#636e22");
      // Toxic smoke wisps
      hdEllipse(b, 18, 18, 7, 6, gas); hdEllipse(b, 62, 22, 6, 5, gas);
      // Connecting tube
      hdTube(b, [[34,42],[56,48]], 6, 5, purp);
      // Main large head & smaller twin head
      hdEllipse(b, 30, 42, 18, 18, purp);
      hdEllipse(b, 58, 50, 12, 12, purp);
      // Craters / vents
      for (const [vx, vy] of [[20,28],[38,26],[16,48],[64,42],[58,62]]) hdEllipse(b, vx, vy, 4, 4, purp);
      if (!back) {
        hdEye(b, 20, 36, "#141622", true); hdEye(b, 34, 36, "#141622", true);
        b.rect(22, 46, 14, 3, "#3b1d52"); b.px(24, 47, "#ffffff"); b.px(33, 47, "#ffffff");
        // Skull-and-crossbones emblem
        b.rect(27, 52, 6, 4, "#fff099"); b.line(24, 56, 36, 52, "#fff099");
        // Twin face
        b.rect(53, 47, 3, 3, "#141622"); b.rect(61, 47, 3, 3, "#141622");
        b.rect(54, 53, 8, 2, "#3b1d52");
      }
    },

    muk(b, back) {
      const sludge = HD_PAL("#c794e8", "#9e63c7", "#7a41a3", "#57287a", "#381552");
      // Oozing puddle base
      hdEllipse(b, 40, 62, 30, 10, sludge);
      // Bulky toxic sludge mound & dripping arms
      hdEllipse(b, 40, 44, 22, 18, sludge);
      hdTube(b, [[22,44],[10,36],[12,26]], 7, 5, sludge);
      hdTube(b, [[58,44],[68,52],[70,60]], 7, 5, sludge);
      if (!back) {
        hdEye(b, 28, 34, "#141622", true); hdEye(b, 46, 34, "#141622", true);
        hdEllipse(b, 40, 48, 12, 6, HD_PAL("#ff9eb8","#d94177","#9e2452","#691234","#3d081c"));
      }
    },

    hypno(b, back) {
      const yel = HD_PAL("#fff48f", "#f2d24b", "#d4b02a", "#a38214", "#6e5308");
      // Legs & body
      hdEllipse(b, 30, 63, 7, 8, yel); hdEllipse(b, 50, 63, 7, 8, yel);
      hdEllipse(b, 40, 46, 15, 16, yel);
      // Fluffy white neck ruff
      hdEllipse(b, 40, 33, 15, 7, WHITE);
      // Arms + swinging hypnosis pendulum!
      hdTube(b, [[26,40],[14,46]], 4, 3, yel);
      hdTube(b, [[54,40],[64,34]], 4, 3, yel);
      b.line(64, 36, 64, 54, "#e6e9f2");
      hdEllipse(b, 64, 56, 5, 5, WHITE); hdEllipse(b, 64, 56, 2, 2, DARK);
      // Pointed ears & tapir snout head
      hdFillPoly(b, [[24,14],[34,20],[28,26]], yel); hdFillPoly(b, [[56,14],[46,20],[52,26]], yel);
      hdEllipse(b, 40, 24, 11, 10, yel);
      if (!back) {
        hdTube(b, [[40,25],[34,32]], 4, 3, yel); // long nose
        hdEye(b, 31, 21, "#141622", true); hdEye(b, 45, 21, "#141622", true);
      }
    },

    kingler(b, back) {
      const org = HD_PAL("#ffae80", "#f07542", "#d44d22", "#9e3110", "#661b05");
      // Crab legs
      for (const side of [-1, 1]) {
        hdTube(b, [[40+side*14,54],[40+side*26,60],[40+side*30,70]], 3, 2, org);
        hdTube(b, [[40+side*12,58],[40+side*22,66],[40+side*24,72]], 3, 2, org);
      }
      // Crown-spiked carapace
      hdEllipse(b, 40, 48, 18, 14, org);
      if (!back) hdEllipse(b, 40, 54, 15, 8, CREAM);
      for (const cx of [30, 37, 43, 50]) hdFillPoly(b, [[cx-3,36],[cx,24],[cx+3,36]], org);
      // GIANT asymmetric left pincer + normal right pincer!
      hdEllipse(b, 16, 30, 14, 16, org);
      b.line(6, 28, 22, 32, "#661b05"); // pincer jaw crack
      hdEllipse(b, 64, 36, 8, 9, org);
      if (!back) {
        hdEye(b, 32, 42, "#141622", true); hdEye(b, 45, 42, "#141622", true);
      }
    },

    seadra(b, back) {
      const blu = HD_PAL("#94e0ff", "#59bde6", "#3594c2", "#206c96", "#104566");
      const fin = HD_PAL("#fff7b8", "#f0dd7d", "#d4bd4c", "#a38d2a", "#6e5c14");
      // Spiky wing fins!
      hdFillPoly(b, [[46,38],[72,22],[66,38],[72,48],[48,46]], fin);
      // Curled seahorse tail
      hdTube(b, [[40,56],[36,68],[48,70],[50,62]], 6, 3, blu);
      // Spiked seahorse body & cream belly plates
      hdEllipse(b, 40, 44, 13, 14, blu);
      if (!back) { hdEllipse(b, 34, 46, 8, 10, CREAM); b.line(28, 44, 40, 44, "#a38d2a"); b.line(28, 50, 40, 50, "#a38d2a"); }
      // Head spikes & tubular snout
      for (const [sx, sy] of [[34,12],[44,10],[52,16]]) hdFillPoly(b, [[40,22],[sx,sy],[sx+4,24]], blu);
      hdEllipse(b, 38, 26, 10, 9, blu);
      if (!back) {
        hdTube(b, [[28,28],[14,26]], 4, 3, blu);
        hdEye(b, 32, 23, "#e83030", true);
      }
    },

    seaking(b, back) {
      const org = HD_PAL("#ffb478", "#f27d38", "#d4541a", "#9e360c", "#661e04");
      // Flowing white-and-orange koi tail & fins!
      hdFillPoly(b, [[52,44],[76,24],[70,44],[76,64],[52,50]], WHITE);
      hdFillPoly(b, [[34,30],[44,16],[54,32]], WHITE);
      hdFillPoly(b, [[34,54],[26,68],[44,58]], WHITE);
      // Koi body with black & white patches
      hdEllipse(b, 38, 44, 18, 13, org);
      hdEllipse(b, 44, 42, 8, 6, WHITE);
      hdEllipse(b, 48, 48, 5, 4, DARK);
      // Forehead horn
      hdFillPoly(b, [[24,36],[10,24],[28,32]], WHITE);
      if (!back) {
        hdEye(b, 24, 39, "#243b55", false);
        hdEllipse(b, 20, 46, 3, 2, PINK);
      }
    },

    dewgong(b, back) {
      // Flowing mermaid-seal tail fin
      hdFillPoly(b, [[54,52],[74,40],[68,54],[74,66],[52,58]], WHITE);
      // Sleek pure-white body & flippers
      hdEllipse(b, 40, 52, 20, 12, WHITE);
      hdFillPoly(b, [[28,54],[14,64],[34,62]], WHITE);
      hdTube(b, [[28,48],[26,30]], 9, 8, WHITE);
      // Head & ice horn
      hdFillPoly(b, [[24,20],[22,8],[30,20]], WHITE);
      hdEllipse(b, 26, 28, 10, 9, WHITE);
      if (!back) {
        hdEye(b, 20, 26, "#141622", false); hdEye(b, 29, 26, "#141622", false);
        b.px(21, 33, "#ffffff"); b.px(28, 33, "#ffffff"); // cute fangs
      }
    },

    tentacruel(b, back) {
      const blu = HD_PAL("#94d4ff", "#5ca8e6", "#3a80c2", "#245b96", "#143866");
      // Flowing jellyfish tentacles!
      for (const [tx, len] of [[18,70],[26,74],[34,72],[46,72],[54,74],[62,70]]) {
        hdTube(b, [[tx,46],[tx + (tx<40?-4:4), 58],[tx, len]], 3, 2, blu);
      }
      // Armored jellyfish dome & collar
      hdEllipse(b, 40, 28, 22, 18, blu);
      // Giant glowing ruby orbs!
      hdEllipse(b, 22, 24, 7, 6, RED); hdEllipse(b, 58, 24, 7, 6, RED);
      hdEllipse(b, 40, 32, 5, 4, RED);
      if (!back) {
        b.rect(28, 38, 24, 7, "#181a24");
        b.rect(31, 40, 5, 3, "#ffe066"); b.rect(44, 40, 5, 3, "#ffe066");
        hdFillPoly(b, [[36,44],[44,44],[40,51]], WHITE); // beak
      }
    },

    victreebel(b, back) {
      const yel = HD_PAL("#f7f28c", "#d9d14a", "#b5ad26", "#878014", "#595408");
      const leaf= HD_PAL("#9cf078", "#64c746", "#429e2a", "#2a7018", "#18470c");
      // Trailing vine & leaf tail
      hdTube(b, [[40,14],[56,10],[68,20]], 2, 2, leaf);
      hdFillPoly(b, [[66,18],[76,28],[62,28]], leaf);
      // Pitcher-plant body!
      hdEllipse(b, 40, 48, 20, 22, yel);
      // Side leaves
      hdFillPoly(b, [[20,44],[6,36],[14,54]], leaf);
      hdFillPoly(b, [[60,44],[74,36],[66,54]], leaf);
      // Top lid leaf!
      hdFillPoly(b, [[24,22],[40,10],[56,22],[40,28]], leaf);
      if (!back) {
        // Wide gaping pink mouth rim & fangs!
        hdEllipse(b, 40, 36, 15, 7, PINK);
        hdEllipse(b, 40, 36, 11, 4, DARK);
        b.px(32, 33, "#ffffff"); b.px(48, 33, "#ffffff");
        hdEye(b, 27, 44, "#141622", true); hdEye(b, 49, 44, "#141622", true);
      }
    },

    vileplume(b, back) {
      const blu = HD_PAL("#8ca6db", "#5e7ab5", "#3f5991", "#283d6b", "#172545");
      // Body & feet
      hdEllipse(b, 30, 62, 7, 8, blu); hdEllipse(b, 50, 62, 7, 8, blu);
      hdEllipse(b, 40, 52, 14, 13, blu);
      hdEllipse(b, 23, 52, 5, 4, blu); hdEllipse(b, 57, 52, 5, 4, blu);
      // Giant spotted red rafflesia flower cap!
      hdEllipse(b, 22, 30, 14, 10, RED); hdEllipse(b, 58, 30, 14, 10, RED);
      hdEllipse(b, 40, 20, 16, 11, RED); hdEllipse(b, 40, 36, 16, 10, RED);
      hdEllipse(b, 40, 28, 7, 6, HD_PAL("#ffae66","#d96b27","#a34410","#6e2806","#421502"));
      // Cream petals spots
      for (const [sx, sy] of [[18,28],[26,33],[54,28],[62,33],[34,18],[46,18],[40,38]]) hdEllipse(b, sx, sy, 2, 2, CREAM);
      if (!back) {
        hdEye(b, 32, 48, "#e83030", false); hdEye(b, 44, 48, "#e83030", false);
      }
    },

    venomoth(b, back) {
      const wing = HD_PAL("#f0d9ff", "#d4b0f0", "#b388d4", "#8a60ad", "#5e3c7a");
      const body = HD_PAL("#c7b8e6", "#9c8bc4", "#7866a3", "#56457d", "#372957");
      // Broad lilac moth wings with eye-spots!
      hdEllipse(b, 18, 32, 16, 15, wing); hdEllipse(b, 62, 32, 16, 15, wing);
      hdEllipse(b, 22, 52, 12, 11, wing); hdEllipse(b, 58, 52, 12, 11, wing);
      hdEllipse(b, 16, 30, 5, 5, body); hdEllipse(b, 64, 30, 5, 5, body);
      // Striped moth body & 3 head crests
      hdEllipse(b, 40, 44, 10, 16, body);
      for (const hx of [34, 40, 46]) hdFillPoly(b, [[hx-2,24],[hx,14],[hx+2,24]], wing);
      if (!back) {
        hdEye(b, 33, 30, "#8fd6f2", false); hdEye(b, 43, 30, "#8fd6f2", false);
      }
    },

    parasect(b, back) {
      const cap = HD_PAL("#ff9466", "#eb5a2d", "#c73914", "#912308", "#5c1203");
      const bug = HD_PAL("#ffd480", "#e6ab4c", "#bf842a", "#8f5e16", "#5e3b0a");
      // Giant glowing mushroom dome with yellow spots!
      hdEllipse(b, 40, 32, 26, 20, cap);
      for (const [sx, sy] of [[24,26],[40,20],[56,26],[32,36],[50,36]]) hdEllipse(b, sx, sy, 4, 3, GOLD);
      // Crab-like bug legs & pincers
      hdTube(b, [[24,52],[12,62],[10,70]], 3, 2, bug);
      hdTube(b, [[56,52],[68,62],[70,70]], 3, 2, bug);
      hdEllipse(b, 20, 56, 7, 5, bug); hdEllipse(b, 60, 56, 7, 5, bug);
      hdEllipse(b, 40, 54, 15, 10, bug);
      if (!back) {
        // Eerie blank white zombie eyes!
        hdEllipse(b, 33, 52, 4, 4, WHITE); hdEllipse(b, 47, 52, 4, 4, WHITE);
      }
    },

    primeape(b, back) {
      const fur = HD_PAL("#fff5e6", "#ebd8be", "#cfb797", "#a68d6d", "#735e44");
      const limb= HD_PAL("#a87b59", "#855b3d", "#634028", "#452917", "#29160a");
      // Shaggy round furball body + anger vein!
      hdEllipse(b, 40, 40, 19, 18, fur);
      hdFillPoly(b, [[22,22],[26,12],[33,22]], fur); hdFillPoly(b, [[58,22],[54,12],[47,22]], fur);
      // Muscular brown arms & legs with iron shackles!
      hdTube(b, [[24,40],[12,30]], 5, 4, limb); hdEllipse(b, 10, 28, 6, 6, limb); b.rect(11, 31, 6, 3, "#4a5263");
      hdTube(b, [[56,40],[68,30]], 5, 4, limb); hdEllipse(b, 70, 28, 6, 6, limb); b.rect(63, 31, 6, 3, "#4a5263");
      hdTube(b, [[30,56],[26,68]], 5, 4, limb); b.rect(24, 62, 6, 3, "#4a5263");
      hdTube(b, [[50,56],[54,68]], 5, 4, limb); b.rect(50, 62, 6, 3, "#4a5263");
      if (!back) {
        hdEye(b, 30, 34, "#e83030", true); hdEye(b, 45, 34, "#e83030", true);
        hdEllipse(b, 40, 44, 5, 4, PINK); b.px(38, 44, "#141622"); b.px(42, 44, "#141622");
        // Iconic popping anger cross vein!
        b.line(48, 26, 52, 30, "#d92b3a"); b.line(52, 26, 48, 30, "#d92b3a");
      }
    },

    fearow(b, back) {
      const brn = HD_PAL("#d9a473", "#b87f4f", "#915e34", "#69401f", "#42250e");
      // Massive outstretched raptor wings!
      hdFillPoly(b, [[36,40],[4,16],[8,44],[30,48]], brn);
      hdFillPoly(b, [[44,40],[76,16],[72,44],[50,48]], brn);
      // Fanning tail feathers
      hdFillPoly(b, [[34,54],[46,54],[52,72],[28,72]], brn);
      // Body & ruffled tan neck collar
      hdEllipse(b, 40, 46, 11, 13, brn);
      hdEllipse(b, 40, 34, 12, 6, CREAM);
      // Long neck, red head crest & huge spear beak!
      hdTube(b, [[40,32],[40,18]], 5, 4, brn);
      hdFillPoly(b, [[36,14],[40,4],[46,14]], RED);
      hdEllipse(b, 40, 18, 7, 6, brn);
      if (!back) {
        hdFillPoly(b, [[35,19],[16,24],[36,24]], GOLD);
        hdEye(b, 35, 16, "#141622", true);
      }
    },

    raticate(b, back) {
      const fur = HD_PAL("#e8ba7d", "#cc9554", "#a87236", "#7d5020", "#523210");
      // Long fleshy rat tail
      hdTube(b, [[52,56],[68,48],[74,34]], 4, 2, CREAM);
      // Stocky body & legs
      hdEllipse(b, 28, 63, 7, 7, fur); hdEllipse(b, 48, 63, 7, 7, fur);
      hdEllipse(b, 39, 48, 16, 15, fur);
      if (!back) hdEllipse(b, 38, 52, 11, 10, CREAM);
      // Ears & head
      hdEllipse(b, 26, 22, 6, 6, fur); hdEllipse(b, 50, 22, 6, 6, fur);
      hdEllipse(b, 38, 32, 13, 11, fur);
      if (!back) {
        hdEye(b, 29, 28, "#d92b3a", true); hdEye(b, 43, 28, "#d92b3a", true);
        // Huge buck teeth & whiskers!
        b.rect(34, 38, 4, 6, "#ffffff"); b.rect(39, 38, 4, 6, "#ffffff");
        b.line(22, 34, 10, 31, "#3d2610"); b.line(22, 37, 10, 39, "#3d2610");
        b.line(54, 34, 66, 31, "#3d2610"); b.line(54, 37, 66, 39, "#3d2610");
      }
    },

    arbok(b, back) {
      const purp = HD_PAL("#c794e8", "#9c66c4", "#7844a1", "#542a78", "#351652");
      // Coiled cobra body!
      hdTube(b, [[24,66],[40,70],[58,64],[56,52],[38,54],[22,56],[40,48]], 8, 6, purp);
      // Wide flaring cobra hood!
      hdEllipse(b, 40, 30, 20, 18, purp);
      if (!back) {
        // Fearsome cobra hood face pattern!
        hdEllipse(b, 31, 32, 5, 4, RED); hdEllipse(b, 49, 32, 5, 4, RED);
        b.rect(30, 31, 3, 2, "#ffe066"); b.rect(48, 31, 3, 2, "#ffe066");
        b.line(30, 40, 50, 40, "#141622"); b.line(32, 41, 48, 41, "#ffe066");
      }
      // Viper head
      hdEllipse(b, 40, 18, 9, 7, purp);
      if (!back) {
        hdEye(b, 33, 15, "#ffe066", true); hdEye(b, 43, 15, "#ffe066", true);
        b.line(40, 24, 38, 29, "#e83030"); b.line(40, 24, 42, 29, "#e83030");
      }
    },

    pidgeotto(b, back) {
      const brn = HD_PAL("#e3ba8a", "#c49460", "#9e6f3e", "#754d26", "#4d2f14");
      // Spread wings & red-gold tail
      hdFillPoly(b, [[34,42],[8,24],[14,48],[32,50]], brn);
      hdFillPoly(b, [[46,42],[72,24],[66,48],[48,50]], brn);
      hdFillPoly(b, [[34,56],[46,56],[50,72],[30,72]], RED);
      // Body & cream breast
      hdEllipse(b, 40, 46, 12, 13, brn);
      if (!back) hdEllipse(b, 40, 48, 8, 10, CREAM);
      // Long sweeping pink-red head crest!
      hdFillPoly(b, [[34,20],[46,8],[56,16],[44,24]], PINK);
      hdEllipse(b, 38, 26, 9, 8, brn);
      if (!back) {
        hdFillPoly(b, [[34,28],[42,28],[38,34]], GOLD);
        hdEye(b, 32, 24, "#141622", true); hdEye(b, 42, 24, "#141622", true);
      }
    },

    rhydon(b, back) {
      const gry = HD_PAL("#d2dae6", "#a8b4c4", "#828fa1", "#5c687a", "#3a4352");
      // Thick armored tail
      hdTube(b, [[50,58],[66,54],[74,46]], 8, 4, gry);
      // Heavy legs & armored body
      hdEllipse(b, 26, 62, 9, 10, gry); hdEllipse(b, 50, 62, 9, 10, gry);
      hdEllipse(b, 38, 46, 19, 18, gry);
      if (!back) { hdEllipse(b, 38, 48, 12, 12, CREAM); b.line(28, 46, 48, 46, "#828fa1"); b.line(28, 52, 48, 52, "#828fa1"); }
      hdTube(b, [[22,42],[12,48]], 6, 5, gry); hdTube(b, [[54,42],[64,48]], 6, 5, gry);
      // Drill horn & crested rhino head!
      hdEllipse(b, 38, 25, 12, 11, gry);
      hdFillPoly(b, [[32,20],[18,12],[36,15]], WHITE);
      hdFillPoly(b, [[38,14],[44,6],[46,16]], gry);
      if (!back) {
        hdEye(b, 29, 22, "#e83030", true); hdEye(b, 42, 22, "#e83030", true);
      }
      hdClaws(b, 20, 70, 3, 4); hdClaws(b, 45, 70, 3, 4);
    },

    pinsir(b, back) {
      const brn = HD_PAL("#e3bc91", "#c29465", "#9c6f43", "#734d29", "#4a2e14");
      // Giant serrated stag-beetle pincers!
      hdFillPoly(b, [[30,26],[18,12],[26,6],[34,20]], WHITE);
      hdFillPoly(b, [[50,26],[62,12],[54,6],[46,20]], WHITE);
      // Spikes on pincers
      b.rect(24, 14, 4, 2, "#ffffff"); b.rect(52, 14, 4, 2, "#ffffff");
      // Oval beetle body & armored limbs
      hdEllipse(b, 30, 64, 6, 7, brn); hdEllipse(b, 50, 64, 6, 7, brn);
      hdEllipse(b, 40, 44, 17, 20, brn);
      hdTube(b, [[24,42],[12,48]], 5, 4, brn); hdTube(b, [[56,42],[68,48]], 5, 4, brn);
      if (!back) {
        hdEye(b, 30, 32, "#141622", true); hdEye(b, 46, 32, "#141622", true);
        // Vertical toothed mouth!
        b.rect(35, 38, 10, 12, "#ffffff");
        b.line(40, 38, 40, 50, "#141622");
        for (const ty of [41, 44, 47]) b.line(35, ty, 45, ty, "#141622");
      }
    },

    chansey(b, back) {
      // Hair-like side tendrils
      for (const dy of [-6, 0, 6]) {
        hdTube(b, [[22,34+dy],[10,36+dy]], 3, 2, PINK);
        hdTube(b, [[58,34+dy],[70,36+dy]], 3, 2, PINK);
      }
      // Egg-shaped pink body & stubby feet
      hdEllipse(b, 30, 66, 7, 5, HD_PAL("#e072a8","#b34d80","#8c3260","#631f42","#3d1027"));
      hdEllipse(b, 50, 66, 7, 5, HD_PAL("#e072a8","#b34d80","#8c3260","#631f42","#3d1027"));
      hdEllipse(b, 40, 44, 21, 23, PINK);
      hdEllipse(b, 20, 48, 5, 4, PINK); hdEllipse(b, 60, 48, 5, 4, PINK);
      if (!back) {
        // Pouch with lucky egg!
        hdEllipse(b, 40, 55, 11, 8, HD_PAL("#f7a3cb","#e072a8","#b34d80","#8c3260","#5c1c3d"));
        hdEllipse(b, 40, 50, 7, 8, WHITE);
        b.rect(32, 32, 3, 4, "#141622"); b.rect(45, 32, 3, 4, "#141622");
        b.line(37, 38, 43, 38, "#7a2c54");
      }
    },

    dragonair(b, back) {
      const blu = HD_PAL("#94d4ff", "#59a8eb", "#3580c7", "#1f5a99", "#103866");
      // Graceful S-curved serpentine body
      hdTube(b, [[28,68],[48,66],[58,56],[42,46],[26,38],[38,24]], 7, 6, blu);
      hdTube(b, [[48,66],[66,60],[72,48]], 5, 2, blu);
      // Glowing blue crystal orbs on neck & tail!
      hdEllipse(b, 35, 32, 4, 4, HD_PAL("#c2f5ff","#5cd6ff","#249ce6","#1464a8","#0a3866"));
      hdEllipse(b, 68, 54, 4, 4, HD_PAL("#c2f5ff","#5cd6ff","#249ce6","#1464a8","#0a3866"));
      // Angelic ear wings & forehead horn
      hdFillPoly(b, [[30,18],[18,10],[28,24]], WHITE);
      hdFillPoly(b, [[46,18],[58,10],[48,24]], WHITE);
      hdFillPoly(b, [[37,16],[39,9],[41,16]], WHITE);
      hdEllipse(b, 38, 22, 8, 7, blu);
      if (!back) {
        hdEye(b, 32, 20, "#141622", false); hdEye(b, 41, 20, "#141622", false);
      }
    },

    dratini(b, back) {
      const blu = HD_PAL("#a3dbff", "#66b2eb", "#3d8ac7", "#246399", "#143e66");
      // Cute coiled baby dragon!
      hdTube(b, [[22,62],[40,66],[58,60],[54,48],[36,48],[36,34]], 7, 6, blu);
      // White ear fins & round head
      hdFillPoly(b, [[28,24],[18,18],[28,30]], WHITE);
      hdFillPoly(b, [[44,24],[54,18],[44,30]], WHITE);
      hdEllipse(b, 36, 28, 10, 9, blu);
      if (!back) {
        hdEllipse(b, 36, 33, 6, 4, WHITE);
        hdEye(b, 29, 25, "#141622", false); hdEye(b, 40, 25, "#141622", false);
      }
    },

    tangela(b, back) {
      const vine = HD_PAL("#7ab5ff", "#4682d9", "#285eb0", "#183e7d", "#0c234d");
      // Red boots!
      hdEllipse(b, 30, 65, 7, 5, RED); hdEllipse(b, 50, 65, 7, 5, RED);
      // Tangled blue vine ball!
      hdEllipse(b, 40, 42, 22, 20, vine);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        hdEllipse(b, Math.round(40 + Math.cos(a) * 18), Math.round(42 + Math.sin(a) * 16), 6, 5, vine);
      }
      if (!back) {
        // Peering eyes in shadow!
        hdEllipse(b, 40, 40, 12, 7, DARK);
        hdEye(b, 31, 37, "#141622", false); hdEye(b, 44, 37, "#141622", false);
      }
    },

    dodrio(b, back) {
      const brn = HD_PAL("#e3b586", "#c28c59", "#9c6738", "#734720", "#4a2a0e");
      // Tall running legs & fluffy pink-white tail plumes
      hdTube(b, [[34,54],[28,70]], 3, 3, CREAM); hdTube(b, [[46,54],[52,70]], 3, 3, CREAM);
      hdFillPoly(b, [[52,44],[70,32],[68,48],[54,52]], PINK);
      // Plump ostrich body
      hdEllipse(b, 40, 48, 16, 12, brn);
      // THREE necks & crested heads!
      const heads = [[22,22],[40,16],[58,22]];
      for (const [hx, hy] of heads) {
        hdTube(b, [[40,40],[hx,hy+4]], 3, 3, DARK);
        hdFillPoly(b, [[hx-3,hy-5],[hx,hy-12],[hx+3,hy-5]], DARK);
        hdEllipse(b, hx, hy, 7, 6, brn);
        if (!back) {
          hdFillPoly(b, [[hx-4,hy+2],[hx-12,hy+4],[hx-3,hy+6]], CREAM);
          b.rect(hx-3, hy-2, 3, 3, "#141622"); b.px(hx-2, hy-1, "#ffffff");
        }
      }
    },

    doduo(b, back) {
      const brn = HD_PAL("#e3b586", "#c28c59", "#9c6738", "#734720", "#4a2a0e");
      hdTube(b, [[34,56],[30,70]], 3, 3, CREAM); hdTube(b, [[46,56],[50,70]], 3, 3, CREAM);
      hdEllipse(b, 40, 50, 15, 11, brn);
      for (const [hx, hy] of [[28,24],[52,24]]) {
        hdTube(b, [[40,42],[hx,hy+4]], 3, 3, brn);
        hdEllipse(b, hx, hy, 8, 7, brn);
        if (!back) {
          hdFillPoly(b, [[hx-4,hy+2],[hx-11,hy+4],[hx-3,hy+6]], CREAM);
          b.rect(hx-3, hy-2, 3, 3, "#141622"); b.px(hx-2, hy-1, "#ffffff");
        }
      }
    },

    magneton(b, back) {
      const stl = HD_PAL("#edf2f7", "#c4d0de", "#99a9bd", "#6d7d91", "#455263");
      const blu = HD_PAL("#8cb8f5", "#4c84d9", "#2c61b5", "#1b4080", "#0e2552");
      const units = [[40,24],[24,52],[56,52]];
      for (const [ux, uy] of units) {
        // Horseshoe magnets on sides!
        b.rect(ux-15, uy-6, 5, 12, "#99a9bd"); b.rect(ux-16, uy-6, 4, 4, "#e83030"); b.rect(ux-16, uy+2, 4, 4, "#3580c7");
        b.rect(ux+10, uy-6, 5, 12, "#99a9bd"); b.rect(ux+12, uy-6, 4, 4, "#3580c7"); b.rect(ux+12, uy+2, 4, 4, "#e83030");
        hdEllipse(b, ux, uy, 11, 11, stl);
        b.rect(ux-3, uy-15, 6, 4, "#99a9bd"); // top screw
        if (!back) {
          hdEllipse(b, ux, uy, 5, 5, WHITE);
          b.rect(ux-1, uy-1, 3, 3, "#141622");
        }
      }
    },

    electrode(b, back) {
      // Upside-down Poké Ball (white top, red bottom) with cheeky grin!
      hdEllipse(b, 40, 42, 24, 24, RED);
      // Top half white
      for (let y = 16; y <= 42; y++) for (let x = 14; x <= 66; x++) {
        const dx = (x - 40) / 24, dy = (y - 42) / 24;
        if (dx*dx + dy*dy <= 1.0) {
          const lit = -0.68 * dx - 0.72 * dy;
          b.px(x, y, lit > 0.5 ? WHITE.hi : lit > 0.1 ? WHITE.lt : lit > -0.3 ? WHITE.base : WHITE.sh);
        }
      }
      b.rect(17, 41, 46, 2, "#141622");
      if (!back) {
        hdEye(b, 27, 29, "#141622", true); hdEye(b, 48, 29, "#141622", true);
        // Huge smug grin!
        hdFillPoly(b, [[24,46],[56,46],[48,56],[32,56]], WHITE);
        b.line(32, 46, 32, 55, "#828fa1"); b.line(40, 46, 40, 56, "#828fa1"); b.line(48, 46, 48, 55, "#828fa1");
      }
    },
  };

  const BATCH_C = {
    caterpie(b, back) {
      const grn = HD_PAL("#a8f288", "#70cc52", "#4aa332", "#2f751e", "#1b4a0e");
      // Segmented caterpillar body!
      for (const [cx, cy, r] of [[56,56,7],[48,54,8],[38,52,9],[30,44,10]]) {
        hdEllipse(b, cx, cy, r, r, grn);
        if (!back) hdEllipse(b, cx, cy+2, Math.round(r*0.5), Math.round(r*0.4), CREAM);
      }
      hdEllipse(b, 64, 52, 4, 4, GOLD); // tail tip
      // Red Y-shaped antenna!
      b.line(28, 30, 22, 18, "#e83030"); b.line(29, 30, 23, 18, "#e83030");
      b.line(32, 30, 38, 18, "#e83030"); b.line(33, 30, 39, 18, "#e83030");
      hdEllipse(b, 28, 38, 11, 10, grn);
      if (!back) {
        hdEllipse(b, 23, 36, 4, 4, GOLD); b.rect(22, 35, 2, 2, "#141622");
        hdEllipse(b, 33, 36, 4, 4, GOLD); b.rect(32, 35, 2, 2, "#141622");
      }
    },

    metapod(b, back) {
      const grn = HD_PAL("#9cf078", "#64c746", "#429e2a", "#2a7018", "#18470c");
      // Crescent armored chrysalis!
      hdFillPoly(b, [[34,14],[48,18],[56,36],[54,58],[34,68],[24,52],[26,30]], grn);
      b.line(28, 32, 52, 38, "#18470c"); b.line(26, 48, 52, 52, "#18470c");
      if (!back) {
        hdEye(b, 29, 26, "#141622", true);
      }
    },

    weedle(b, back) {
      const tan = HD_PAL("#f0c891", "#d4a163", "#b07d43", "#855929", "#573714");
      for (const [cx, cy, r] of [[58,56,6],[50,54,7],[40,52,8],[32,46,9]]) hdEllipse(b, cx, cy, r, r, tan);
      hdFillPoly(b, [[62,54],[72,48],[64,58]], WHITE); // tail stinger
      hdFillPoly(b, [[28,28],[24,14],[34,26]], WHITE); // forehead stinger
      hdEllipse(b, 30, 36, 10, 9, tan);
      if (!back) {
        hdEllipse(b, 23, 39, 4, 3, PINK); // round pink nose
        b.rect(25, 33, 3, 3, "#141622"); b.rect(33, 33, 3, 3, "#141622");
      }
    },

    kakuna(b, back) {
      const yel = HD_PAL("#fff08a", "#e8c84a", "#c4a026", "#967514", "#634b08");
      hdFillPoly(b, [[30,16],[50,16],[56,36],[48,68],[32,68],[24,36]], yel);
      b.line(26, 36, 54, 36, "#634b08"); b.line(28, 48, 52, 48, "#634b08");
      if (!back) {
        b.rect(31, 26, 5, 3, "#141622"); b.rect(44, 26, 5, 3, "#141622");
        b.px(33, 27, "#ffffff"); b.px(46, 27, "#ffffff");
      }
    },

    pidgey(b, back) {
      const brn = HD_PAL("#e3bd91", "#c29463", "#9c6f41", "#734d28", "#4a2e14");
      hdFillPoly(b, [[48,52],[66,58],[58,64],[44,58]], brn);
      hdEllipse(b, 40, 48, 14, 12, brn);
      if (!back) hdEllipse(b, 36, 50, 9, 9, CREAM);
      hdEllipse(b, 44, 46, 10, 7, brn); // folded wing
      hdEllipse(b, 34, 30, 10, 9, brn);
      hdFillPoly(b, [[30,22],[36,16],[42,22]], CREAM);
      b.line(36, 60, 34, 68, "#d98a5b"); b.line(44, 60, 46, 68, "#d98a5b");
      if (!back) {
        hdFillPoly(b, [[24,32],[32,30],[32,36]], GOLD);
        b.rect(28, 28, 8, 3, "#141622"); b.px(31, 29, "#ffffff");
      }
    },

    rattata(b, back) {
      const purp = HD_PAL("#d4a6f2", "#aa75d4", "#8450b0", "#5e3385", "#3b1c59");
      // Curled tail
      hdTube(b, [[52,52],[66,46],[68,32],[58,28]], 4, 2, purp);
      hdEllipse(b, 40, 50, 15, 11, purp);
      if (!back) hdEllipse(b, 38, 54, 10, 7, CREAM);
      hdEllipse(b, 28, 60, 5, 4, CREAM); hdEllipse(b, 48, 60, 5, 4, CREAM);
      hdEllipse(b, 30, 34, 11, 10, purp);
      hdEllipse(b, 22, 24, 5, 6, purp); hdEllipse(b, 38, 24, 5, 6, purp);
      if (!back) {
        hdEye(b, 23, 31, "#d92b3a", false); hdEye(b, 33, 31, "#d92b3a", false);
        b.rect(27, 40, 4, 4, "#ffffff");
      }
    },

    spearow(b, back) {
      const brn = HD_PAL("#d9986b", "#b87144", "#8f5129", "#663517", "#401e0a");
      hdFillPoly(b, [[34,44],[12,26],[18,48],[34,50]], RED);
      hdFillPoly(b, [[46,44],[68,26],[62,48],[46,50]], RED);
      hdEllipse(b, 40, 48, 12, 11, brn);
      if (!back) hdEllipse(b, 40, 50, 8, 7, CREAM);
      hdEllipse(b, 38, 30, 9, 8, brn);
      b.line(36, 59, 34, 68, "#d98a5b"); b.line(44, 59, 46, 68, "#d98a5b");
      if (!back) {
        hdFillPoly(b, [[30,32],[20,34],[32,37]], GOLD);
        hdEye(b, 33, 27, "#141622", true);
      }
    },

    ekans(b, back) {
      const purp = HD_PAL("#cc99e8", "#a168c7", "#7d46a3", "#582c7a", "#381752");
      // Coiled purple snake + yellow rattle!
      hdTube(b, [[22,62],[40,68],[58,62],[56,50],[38,52],[26,46],[34,30]], 6, 5, purp);
      b.rect(30, 36, 8, 3, "#ffe066"); // yellow collar
      hdEllipse(b, 64, 54, 4, 4, GOLD); hdEllipse(b, 68, 48, 3, 3, GOLD); // rattle
      hdEllipse(b, 34, 26, 9, 7, purp);
      if (!back) {
        hdEye(b, 27, 23, "#ffe066", true); hdEye(b, 37, 23, "#ffe066", true);
      }
    },

    sandshrew(b, back) {
      const yel = HD_PAL("#fff099", "#f0cc59", "#cfa532", "#9e7919", "#694d0a");
      hdTube(b, [[50,56],[64,50]], 5, 2, yel);
      hdEllipse(b, 30, 62, 6, 7, yel); hdEllipse(b, 48, 62, 6, 7, yel);
      hdEllipse(b, 39, 46, 15, 16, yel);
      // Brick-like armadillo scales!
      b.line(26, 38, 52, 38, "#9e7919"); b.line(24, 46, 54, 46, "#9e7919"); b.line(26, 54, 52, 54, "#9e7919");
      if (!back) hdEllipse(b, 38, 50, 10, 10, WHITE);
      hdEllipse(b, 38, 29, 11, 10, yel);
      if (!back) {
        hdEye(b, 30, 26, "#141622", false); hdEye(b, 42, 26, "#141622", false);
      }
    },

    nidoranf(b, back) {
      const blu = HD_PAL("#c2e3ff", "#94c4f0", "#6ca1d4", "#4b7ba8", "#2d5278");
      hdEllipse(b, 40, 50, 15, 12, blu);
      hdEllipse(b, 30, 60, 5, 6, blu); hdEllipse(b, 50, 60, 5, 6, blu);
      hdFillPoly(b, [[20,18],[32,26],[26,34]], blu); hdFillPoly(b, [[52,18],[40,26],[46,34]], blu);
      hdEllipse(b, 36, 36, 11, 10, blu);
      if (!back) {
        hdEye(b, 28, 33, "#e83030", false); hdEye(b, 39, 33, "#e83030", false);
        b.rect(34, 41, 3, 3, "#ffffff");
      }
    },

    nidorina(b, back) {
      const blu = HD_PAL("#a8dcf5", "#76b8de", "#5092bd", "#346b91", "#1e4663");
      hdEllipse(b, 40, 48, 17, 15, blu);
      hdEllipse(b, 28, 62, 7, 8, blu); hdEllipse(b, 50, 62, 7, 8, blu);
      hdFillPoly(b, [[18,14],[32,24],[24,34]], blu); hdFillPoly(b, [[56,14],[42,24],[50,34]], blu);
      hdEllipse(b, 36, 32, 12, 11, blu);
      if (!back) {
        hdEllipse(b, 36, 52, 10, 9, CREAM);
        hdEye(b, 28, 29, "#e83030", false); hdEye(b, 40, 29, "#e83030", false);
      }
    },

    nidoranm(b, back) {
      const purp = HD_PAL("#e3a8f2", "#bd7ad4", "#9954b0", "#703685", "#4a1e59");
      hdEllipse(b, 40, 50, 15, 12, purp);
      hdEllipse(b, 30, 60, 5, 6, purp); hdEllipse(b, 50, 60, 5, 6, purp);
      hdFillPoly(b, [[20,16],[32,26],[26,34]], purp); hdFillPoly(b, [[54,16],[42,26],[48,34]], purp);
      hdFillPoly(b, [[34,26],[30,14],[38,26]], WHITE); // horn
      hdEllipse(b, 36, 36, 11, 10, purp);
      if (!back) {
        hdEye(b, 28, 33, "#e83030", true); hdEye(b, 39, 33, "#e83030", true);
      }
    },

    nidorino(b, back) {
      const purp = HD_PAL("#d999eb", "#b068c7", "#8c46a3", "#632c7a", "#401752");
      for (const [sx, sy] of [[42,24],[48,32],[54,40]]) hdFillPoly(b, [[sx-3,sy+4],[sx+4,sy-4],[sx+3,sy+6]], purp);
      hdEllipse(b, 40, 48, 18, 14, purp);
      hdEllipse(b, 26, 62, 6, 8, purp); hdEllipse(b, 52, 62, 6, 8, purp);
      hdFillPoly(b, [[16,14],[30,24],[24,34]], purp); hdFillPoly(b, [[54,14],[40,24],[46,34]], purp);
      hdFillPoly(b, [[28,28],[16,16],[32,24]], WHITE);
      hdEllipse(b, 34, 34, 12, 10, purp);
      if (!back) {
        hdEye(b, 26, 31, "#e83030", true); hdEye(b, 37, 31, "#e83030", true);
      }
    },

    clefairy(b, back) {
      hdFillPoly(b, [[20,18],[30,28],[24,34]], PINK); hdFillPoly(b, [[20,18],[24,22],[22,25]], DARK);
      hdFillPoly(b, [[60,18],[50,28],[56,34]], PINK); hdFillPoly(b, [[60,18],[56,22],[58,25]], DARK);
      hdEllipse(b, 40, 46, 17, 17, PINK);
      hdEllipse(b, 40, 27, 6, 5, PINK); // head curl
      hdEllipse(b, 30, 63, 6, 5, PINK); hdEllipse(b, 50, 63, 6, 5, PINK);
      if (!back) {
        b.rect(32, 39, 3, 4, "#141622"); b.rect(45, 39, 3, 4, "#141622");
        hdEllipse(b, 28, 45, 3, 2, RED); hdEllipse(b, 52, 45, 3, 2, RED);
      } else {
        hdEllipse(b, 40, 56, 6, 6, PINK);
      }
    },

    vulpix(b, back) {
      const fox = HD_PAL("#f5a673", "#d97843", "#b55224", "#853612", "#571f06");
      const curl= HD_PAL("#ffba78", "#eb8a3e", "#c9621e", "#96410d", "#632604");
      // Six curled tails!
      for (const [tx, ty] of [[56,30],[64,36],[66,46],[60,54],[52,26]]) hdEllipse(b, tx, ty, 6, 6, curl);
      hdEllipse(b, 38, 50, 13, 10, fox);
      hdTube(b, [[28,54],[26,68]], 4, 3, fox); hdTube(b, [[46,54],[48,68]], 4, 3, fox);
      hdFillPoly(b, [[20,18],[30,26],[24,32]], fox); hdFillPoly(b, [[44,18],[34,26],[40,32]], fox);
      hdEllipse(b, 32, 34, 10, 9, fox);
      hdEllipse(b, 32, 23, 5, 4, curl); // forehead curl
      if (!back) {
        hdEye(b, 25, 31, "#4a2c14", false); hdEye(b, 35, 31, "#4a2c14", false);
      }
    },

    jigglypuff(b, back) {
      hdFillPoly(b, [[20,18],[32,26],[24,34]], PINK); hdFillPoly(b, [[60,18],[48,26],[56,34]], PINK);
      hdEllipse(b, 40, 44, 20, 20, PINK);
      hdEllipse(b, 40, 25, 7, 5, PINK); // curl
      hdEllipse(b, 30, 64, 6, 4, PINK); hdEllipse(b, 50, 64, 6, 4, PINK);
      if (!back) {
        hdEllipse(b, 31, 40, 6, 6, HD_PAL("#9cf0ff","#4ec4d9","#2694ab","#15667a","#0b3d4a"));
        hdEllipse(b, 49, 40, 6, 6, HD_PAL("#9cf0ff","#4ec4d9","#2694ab","#15667a","#0b3d4a"));
        b.rect(29, 38, 2, 2, "#ffffff"); b.rect(47, 38, 2, 2, "#ffffff");
        b.line(38, 48, 42, 48, "#7a2c54");
      }
    },

    zubat(b, back) {
      const blu = HD_PAL("#94b8f7", "#628ce0", "#3e65bd", "#264691", "#142b61");
      const inn = HD_PAL("#d994eb", "#b062c7", "#873ea1", "#5e2575", "#3b134d");
      // Bat wings!
      hdFillPoly(b, [[34,38],[6,16],[12,48],[30,44]], inn); hdTube(b, [[34,36],[6,16]], 3, 2, blu);
      hdFillPoly(b, [[46,38],[74,16],[68,48],[50,44]], inn); hdTube(b, [[46,36],[74,16]], 3, 2, blu);
      // Forked tail streamers
      hdTube(b, [[37,50],[32,68]], 2, 2, blu); hdTube(b, [[43,50],[48,68]], 2, 2, blu);
      // Ears & body
      hdFillPoly(b, [[30,24],[26,12],[36,24]], blu); hdFillPoly(b, [[50,24],[54,12],[44,24]], blu);
      hdEllipse(b, 40, 38, 10, 12, blu);
      if (!back) {
        hdEllipse(b, 40, 40, 7, 5, DARK);
        b.px(35, 37, "#ffffff"); b.px(45, 37, "#ffffff"); // fangs, no eyes!
      }
    },

    golbat(b, back) {
      const blu = HD_PAL("#8cb8f5", "#5a88d9", "#3863b5", "#22438a", "#12285c");
      const inn = HD_PAL("#d48ce8", "#a85cc2", "#803a9c", "#582270", "#361147");
      hdFillPoly(b, [[30,38],[4,12],[10,50],[28,48]], inn); hdTube(b, [[30,36],[4,12]], 3, 2, blu);
      hdFillPoly(b, [[50,38],[76,12],[70,50],[52,48]], inn); hdTube(b, [[50,36],[76,12]], 3, 2, blu);
      hdFillPoly(b, [[30,22],[26,12],[36,22]], blu); hdFillPoly(b, [[50,22],[54,12],[44,22]], blu);
      hdEllipse(b, 40, 42, 16, 18, blu);
      if (!back) {
        // Giant gaping mouth with 4 fangs!
        hdEllipse(b, 40, 46, 12, 10, HD_PAL("#ff9eb8","#d94177","#9e2452","#691234","#3d081c"));
        b.rect(32, 38, 3, 4, "#ffffff"); b.rect(45, 38, 3, 4, "#ffffff");
        b.rect(33, 52, 3, 4, "#ffffff"); b.rect(44, 52, 3, 4, "#ffffff");
        hdEye(b, 30, 29, "#141622", true); hdEye(b, 46, 29, "#141622", true);
      }
    },

    oddish(b, back) {
      const blu = HD_PAL("#7a99d9", "#4f6eb5", "#324d8f", "#1e3366", "#101e40");
      const leaf= HD_PAL("#a8f288", "#6ec74c", "#489e2e", "#2c701a", "#17450b");
      // Lush leafy sprout on head!
      hdFillPoly(b, [[40,34],[20,12],[34,30]], leaf);
      hdFillPoly(b, [[40,34],[60,12],[46,30]], leaf);
      hdFillPoly(b, [[40,32],[40,8],[46,28]], leaf);
      hdEllipse(b, 32, 62, 5, 6, blu); hdEllipse(b, 48, 62, 5, 6, blu);
      hdEllipse(b, 40, 48, 15, 14, blu);
      if (!back) {
        hdEllipse(b, 33, 46, 3, 3, RED); hdEllipse(b, 47, 46, 3, 3, RED);
        b.line(38, 52, 42, 52, "#101e40");
      }
    },

    gloom(b, back) {
      const blu = HD_PAL("#8ca6db", "#5e7ab5", "#3f5991", "#283d6b", "#172545");
      const cap = HD_PAL("#ff9e70", "#d95b30", "#b03a18", "#7d230a", "#4d1203");
      const leaf= HD_PAL("#8cf068", "#58c443", "#38992b", "#226b1c", "#134210");
      hdFillPoly(b, [[24,34],[10,24],[28,40]], leaf); hdFillPoly(b, [[56,34],[70,24],[52,40]], leaf);
      // Bulbous orange-brown flower petals
      hdEllipse(b, 30, 26, 9, 8, cap); hdEllipse(b, 50, 26, 9, 8, cap); hdEllipse(b, 40, 20, 10, 8, cap);
      hdEllipse(b, 40, 48, 15, 14, blu);
      hdEllipse(b, 30, 62, 6, 6, blu); hdEllipse(b, 50, 62, 6, 6, blu);
      if (!back) {
        b.rect(31, 44, 5, 2, "#141622"); b.rect(44, 44, 5, 2, "#141622");
        hdEllipse(b, 44, 56, 3, 5, CREAM); // iconic drool drop!
      }
    },

    paras(b, back) {
      const bug = HD_PAL("#ffba78", "#e68a45", "#bf6222", "#8f4110", "#5c2505");
      // Two glowing mushrooms on back!
      hdEllipse(b, 30, 32, 9, 7, RED); hdEllipse(b, 50, 32, 9, 7, RED);
      b.rect(28, 30, 3, 2, "#ffe066"); b.rect(48, 30, 3, 2, "#ffe066");
      hdEllipse(b, 40, 48, 17, 12, bug);
      hdTube(b, [[24,52],[14,62]], 3, 2, bug); hdTube(b, [[56,52],[66,62]], 3, 2, bug);
      if (!back) {
        hdEllipse(b, 32, 46, 5, 5, WHITE); b.rect(31, 45, 2, 2, "#141622");
        hdEllipse(b, 48, 46, 5, 5, WHITE); b.rect(47, 45, 2, 2, "#141622");
      }
    },

    venonat(b, back) {
      const purp = HD_PAL("#9e82d9", "#7458b5", "#523991", "#38226b", "#211145");
      // Antennae
      b.line(34, 24, 24, 10, "#e6e9f2"); b.line(46, 24, 56, 10, "#e6e9f2");
      // Fluffy purple ball + big feet
      hdEllipse(b, 30, 64, 7, 5, HD_PAL("#d9a886","#b07d59","#875838","#5e391f","#381f0e"));
      hdEllipse(b, 50, 64, 7, 5, HD_PAL("#d9a886","#b07d59","#875838","#5e391f","#381f0e"));
      hdEllipse(b, 40, 44, 20, 19, purp);
      if (!back) {
        // Huge red compound eyes!
        hdEllipse(b, 31, 40, 6, 6, RED); hdEllipse(b, 49, 40, 6, 6, RED);
        b.px(29, 38, "#ffffff"); b.px(47, 38, "#ffffff");
        b.rect(37, 48, 6, 3, "#ffffff");
      }
    },

    diglett(b, back) {
      const mole = HD_PAL("#d9a682", "#b87e58", "#915b38", "#693c20", "#42220e");
      const dirt = HD_PAL("#9e8570", "#7d6450", "#5e4836", "#402f22", "#261a11");
      // Rocky dirt mound
      hdEllipse(b, 40, 62, 22, 8, dirt);
      hdEllipse(b, 26, 60, 6, 5, dirt); hdEllipse(b, 54, 60, 6, 5, dirt);
      // Cylindrical mole body
      hdFillPoly(b, [[28,32],[52,32],[54,60],[26,60]], mole);
      hdEllipse(b, 40, 32, 12, 11, mole);
      if (!back) {
        b.rect(33, 30, 3, 6, "#141622"); b.px(34, 31, "#ffffff");
        b.rect(44, 30, 3, 6, "#141622"); b.px(45, 31, "#ffffff");
        hdEllipse(b, 40, 40, 6, 4, PINK);
      }
    },

    meowth(b, back) {
      // Curled brown-tipped tail
      hdTube(b, [[50,54],[64,46],[66,34],[58,32]], 4, 3, CREAM);
      hdEllipse(b, 30, 62, 6, 7, CREAM); hdEllipse(b, 48, 62, 6, 7, CREAM);
      hdEllipse(b, 39, 48, 13, 13, CREAM);
      hdFillPoly(b, [[22,16],[32,24],[25,30]], DARK); hdFillPoly(b, [[56,16],[46,24],[53,30]], DARK);
      hdEllipse(b, 39, 30, 12, 10, CREAM);
      if (!back) {
        hdEllipse(b, 39, 21, 4, 5, GOLD); // iconic gold Koban coin!
        hdEye(b, 30, 28, "#141622", false); hdEye(b, 44, 28, "#141622", false);
        b.line(24, 32, 12, 30, "#141622"); b.line(24, 35, 12, 37, "#141622");
        b.line(54, 32, 66, 30, "#141622"); b.line(54, 35, 66, 37, "#141622");
      }
    },

    psyduck(b, back) {
      const yel = HD_PAL("#fff494", "#f5d74c", "#d9b42a", "#a88514", "#705508");
      hdEllipse(b, 30, 64, 7, 5, CREAM); hdEllipse(b, 50, 64, 7, 5, CREAM);
      hdEllipse(b, 40, 48, 16, 15, yel);
      // Hands holding headache head!
      hdTube(b, [[24,44],[18,30],[26,24]], 4, 3, yel);
      hdTube(b, [[56,44],[62,30],[54,24]], 4, 3, yel);
      hdEllipse(b, 40, 28, 12, 11, yel);
      // 3 black head hairs
      b.line(38, 17, 35, 10, "#141622"); b.line(40, 17, 40, 9, "#141622"); b.line(42, 17, 45, 10, "#141622");
      if (!back) {
        hdEllipse(b, 40, 34, 9, 5, CREAM); // big duck bill
        hdEllipse(b, 33, 25, 4, 4, WHITE); b.px(33, 25, "#141622");
        hdEllipse(b, 47, 25, 4, 4, WHITE); b.px(47, 25, "#141622");
      }
    },

    mankey(b, back) {
      const fur = HD_PAL("#fff2db", "#e8d2b0", "#c9ad84", "#9e8159", "#6e5536");
      const limb= HD_PAL("#c28e67", "#9e6b46", "#7a4c2d", "#573219", "#361c0b");
      hdTube(b, [[52,48],[68,38],[66,22]], 3, 2, fur);
      hdEllipse(b, 40, 42, 17, 16, fur);
      hdFillPoly(b, [[22,24],[26,14],[32,24]], fur); hdFillPoly(b, [[58,24],[54,14],[48,24]], fur);
      hdTube(b, [[24,42],[14,48]], 4, 3, limb); hdTube(b, [[56,42],[66,48]], 4, 3, limb);
      hdTube(b, [[32,56],[28,68]], 4, 3, limb); hdTube(b, [[48,56],[52,68]], 4, 3, limb);
      if (!back) {
        hdEye(b, 31, 36, "#e83030", true); hdEye(b, 45, 36, "#e83030", true);
        hdEllipse(b, 40, 44, 4, 3, PINK);
      }
    },

    growlithe(b, back) {
      const org = HD_PAL("#ffb466", "#f08535", "#d4621c", "#a34310", "#6b2806");
      hdEllipse(b, 60, 44, 8, 9, CREAM); // fluffy tail
      hdTube(b, [[28,54],[26,68]], 4, 3, org); hdTube(b, [[48,54],[50,68]], 4, 3, org);
      hdEllipse(b, 42, 48, 15, 11, org);
      b.line(38, 40, 36, 48, "#1f1d24"); b.line(46, 40, 44, 48, "#1f1d24"); // stripes
      hdEllipse(b, 32, 42, 11, 9, CREAM); // chest fluff
      hdEllipse(b, 30, 30, 11, 10, org);
      hdEllipse(b, 30, 19, 6, 4, CREAM); // head fluff
      hdFillPoly(b, [[18,22],[26,24],[22,30]], org); hdFillPoly(b, [[42,22],[34,24],[38,30]], org);
      if (!back) {
        hdEye(b, 23, 28, "#141622", false); hdEye(b, 34, 28, "#141622", false);
        b.rect(28, 34, 4, 2, "#141622");
      }
    },

    poliwag(b, back) {
      const blu = HD_PAL("#94c4ff", "#5c96e6", "#3a70c2", "#244e96", "#143066");
      // Translucent tadpole tail!
      hdFillPoly(b, [[52,48],[74,40],[74,56],[52,52]], WHITE);
      hdTube(b, [[50,48],[70,48]], 2, 1, blu);
      hdEllipse(b, 30, 62, 6, 4, blu); hdEllipse(b, 46, 62, 6, 4, blu);
      hdEllipse(b, 38, 44, 17, 17, blu);
      if (!back) {
        hdEllipse(b, 38, 48, 11, 10, WHITE);
        for (let t = 0; t < 3.4 * Math.PI; t += 0.16) {
          const r = t * 0.8;
          b.rect(Math.round(38 + Math.cos(t) * r), Math.round(48 + Math.sin(t) * r), 2, 2, "#141622");
        }
        hdEye(b, 29, 30, "#141622", false); hdEye(b, 43, 30, "#141622", false);
        hdEllipse(b, 38, 38, 4, 3, PINK);
      }
    },

    poliwhirl(b, back) {
      const blu = HD_PAL("#8cb8f5", "#5a8ee0", "#3a6cc2", "#264e96", "#163166");
      hdEllipse(b, 30, 64, 7, 6, blu); hdEllipse(b, 50, 64, 7, 6, blu);
      hdEllipse(b, 40, 44, 18, 18, blu);
      hdTube(b, [[22,42],[14,46]], 5, 4, blu); hdEllipse(b, 13, 48, 6, 6, WHITE);
      hdTube(b, [[58,42],[66,46]], 5, 4, blu); hdEllipse(b, 67, 48, 6, 6, WHITE);
      if (!back) {
        hdEllipse(b, 40, 48, 12, 11, WHITE);
        for (let t = 0; t < 3.6 * Math.PI; t += 0.15) {
          const r = t * 0.85;
          b.rect(Math.round(40 + Math.cos(t) * r), Math.round(48 + Math.sin(t) * r), 2, 2, "#141622");
        }
        hdEllipse(b, 32, 26, 5, 5, WHITE); b.rect(31, 25, 2, 3, "#141622");
        hdEllipse(b, 48, 26, 5, 5, WHITE); b.rect(47, 25, 2, 3, "#141622");
      }
    },

    abra(b, back) {
      const yel = HD_PAL("#fff48f", "#f2d24b", "#d4b02a", "#a38214", "#6e5308");
      const brn = HD_PAL("#b08059", "#8a5c3a", "#663f22", "#472913", "#291608");
      hdTube(b, [[48,56],[64,50],[68,38]], 5, 3, yel);
      hdEllipse(b, 30, 62, 6, 7, yel); hdEllipse(b, 48, 62, 6, 7, yel);
      hdEllipse(b, 39, 46, 13, 14, brn);
      hdFillPoly(b, [[24,14],[34,22],[28,28]], yel); hdFillPoly(b, [[54,14],[44,22],[50,28]], yel);
      hdEllipse(b, 39, 28, 11, 9, yel);
      if (!back) {
        b.rect(31, 27, 5, 2, "#141622"); b.rect(42, 27, 5, 2, "#141622"); // meditating closed eyes
      }
    },
  };

  window.PokemonArt.registerHDSprites(BATCH_B);
  window.PokemonArt.registerHDSprites(BATCH_C);

  const BATCH_D = {
    kadabra(b, back) {
      const yel = HD_PAL("#fff48f", "#f2d24b", "#d4b02a", "#a38214", "#6e5308");
      const brn = HD_PAL("#b08059", "#8a5c3a", "#663f22", "#472913", "#291608");
      // Thick banded tail
      hdTube(b, [[48,56],[66,52],[70,38]], 7, 4, yel);
      b.rect(56, 48, 5, 8, "#d92b3a");
      hdEllipse(b, 30, 62, 6, 8, yel); hdEllipse(b, 48, 62, 6, 8, yel);
      hdEllipse(b, 39, 46, 13, 14, brn);
      // Silver spoon held in right hand!
      hdTube(b, [[26,40],[14,44]], 4, 3, yel);
      b.rect(13, 28, 2, 16, "#c4d0de"); hdEllipse(b, 14, 24, 5, 7, WHITE);
      hdTube(b, [[52,40],[62,46]], 4, 3, yel);
      // Fox ears, star forehead & mustache
      hdFillPoly(b, [[24,10],[34,20],[28,26]], yel); hdFillPoly(b, [[54,10],[44,20],[50,26]], yel);
      hdEllipse(b, 39, 25, 11, 9, yel);
      if (!back) {
        b.rect(38, 19, 3, 3, "#e83030"); // red forehead star
        hdEye(b, 31, 23, "#141622", true); hdEye(b, 43, 23, "#141622", true);
        hdFillPoly(b, [[34,30],[22,38],[30,36]], yel); hdFillPoly(b, [[44,30],[56,38],[48,36]], yel);
      }
    },

    machop(b, back) {
      const skin = HD_PAL("#c2d6e8", "#94b0c9", "#7190ad", "#4f6e8c", "#324a63");
      hdTube(b, [[48,58],[62,56]], 4, 2, skin);
      hdEllipse(b, 30, 62, 6, 8, skin); hdEllipse(b, 48, 62, 6, 8, skin);
      hdEllipse(b, 39, 46, 13, 14, skin);
      hdTube(b, [[26,40],[16,46]], 5, 4, skin); hdTube(b, [[52,40],[62,46]], 5, 4, skin);
      for (const hx of [34, 39, 44]) hdFillPoly(b, [[hx-2,16],[hx,8],[hx+2,16]], skin);
      hdEllipse(b, 39, 26, 11, 10, skin);
      if (!back) {
        hdEye(b, 31, 23, "#e83030", true); hdEye(b, 43, 23, "#e83030", true);
      }
    },

    machoke(b, back) {
      const skin = HD_PAL("#b8cde0", "#8ca6bf", "#6d89a6", "#4e6885", "#32465e");
      hdEllipse(b, 30, 62, 7, 10, skin); hdEllipse(b, 50, 62, 7, 10, skin);
      hdEllipse(b, 40, 56, 14, 7, DARK);
      b.rect(27, 50, 26, 5, "#d4a62a"); b.rect(36, 49, 8, 7, "#ffe066"); b.rect(38, 51, 4, 3, "#cc2d35");
      hdEllipse(b, 40, 40, 15, 13, skin);
      hdTube(b, [[26,38],[12,26]], 6, 5, skin); hdEllipse(b, 12, 24, 6, 6, skin);
      hdTube(b, [[54,38],[68,26]], 6, 5, skin); hdEllipse(b, 68, 24, 6, 6, skin);
      b.line(20, 32, 16, 36, "#d92b3a"); b.line(60, 32, 64, 36, "#d92b3a"); // red arm stripes
      for (const hx of [35, 40, 45]) hdFillPoly(b, [[hx-2,14],[hx,6],[hx+2,14]], skin);
      hdEllipse(b, 40, 23, 10, 9, skin);
      if (!back) {
        hdEye(b, 33, 20, "#e83030", true); hdEye(b, 43, 20, "#e83030", true);
      }
    },

    bellsprout(b, back) {
      const yel = HD_PAL("#fff494", "#edd952", "#c9b32c", "#998516", "#665608");
      const leaf= HD_PAL("#9cf078", "#64c746", "#429e2a", "#2a7018", "#18470c");
      const stem= HD_PAL("#b89c78", "#8f7250", "#694e32", "#47331e", "#2b1c0e");
      // Root legs & slender vine stem
      hdTube(b, [[40,56],[30,68]], 3, 2, stem); hdTube(b, [[40,56],[50,68]], 3, 2, stem);
      hdTube(b, [[40,56],[44,44],[36,32]], 3, 3, stem);
      hdFillPoly(b, [[38,44],[16,38],[26,52]], leaf);
      hdFillPoly(b, [[44,42],[64,36],[54,50]], leaf);
      // Bell-shaped yellow bulb head!
      hdEllipse(b, 36, 24, 12, 11, yel);
      if (!back) {
        hdEllipse(b, 26, 28, 6, 5, PINK); hdEllipse(b, 26, 28, 3, 3, DARK);
        b.rect(34, 21, 3, 3, "#141622"); b.rect(41, 21, 3, 3, "#141622");
      }
    },

    weepinbell(b, back) {
      const yel = HD_PAL("#f7f28c", "#d9d14a", "#b5ad26", "#878014", "#595408");
      const leaf= HD_PAL("#9cf078", "#64c746", "#429e2a", "#2a7018", "#18470c");
      hdTube(b, [[40,18],[46,10],[54,14]], 3, 2, leaf); // hook stem
      hdFillPoly(b, [[22,40],[6,34],[14,50]], leaf);
      hdFillPoly(b, [[58,40],[74,34],[66,50]], leaf);
      hdEllipse(b, 40, 44, 19, 18, yel);
      if (!back) {
        hdEllipse(b, 40, 52, 14, 7, PINK); hdEllipse(b, 40, 52, 10, 4, DARK);
        hdEye(b, 29, 34, "#141622", false); hdEye(b, 47, 34, "#141622", false);
      }
    },

    tentacool(b, back) {
      const blu = HD_PAL("#94d4ff", "#5ca8e6", "#3a80c2", "#245b96", "#143866");
      hdTube(b, [[32,48],[24,62],[28,72]], 4, 2, blu);
      hdTube(b, [[48,48],[56,62],[52,72]], 4, 2, blu);
      hdEllipse(b, 40, 30, 17, 19, blu);
      hdEllipse(b, 26, 26, 6, 5, RED); hdEllipse(b, 54, 26, 6, 5, RED);
      hdEllipse(b, 40, 20, 4, 5, RED);
      if (!back) {
        b.rect(31, 38, 18, 6, "#181a24");
        b.rect(33, 40, 4, 3, "#ffe066"); b.rect(43, 40, 4, 3, "#ffe066");
      }
    },

    geodude(b, back) {
      const rock = HD_PAL("#cfc6b8", "#a89f91", "#857c6f", "#5e574c", "#3b362e");
      // Muscular floating rock arms!
      hdTube(b, [[24,42],[10,36],[12,24]], 6, 5, rock); hdEllipse(b, 12, 22, 6, 6, rock);
      hdTube(b, [[56,42],[70,36],[68,24]], 6, 5, rock); hdEllipse(b, 68, 22, 6, 6, rock);
      hdEllipse(b, 40, 42, 18, 17, rock);
      if (!back) {
        hdEye(b, 30, 36, "#141622", true); hdEye(b, 46, 36, "#141622", true);
        b.rect(34, 46, 12, 2, "#2e2923");
      }
    },

    graveler(b, back) {
      const rock = HD_PAL("#bfb6a8", "#999082", "#756d61", "#524c42", "#332f28");
      hdEllipse(b, 28, 64, 7, 6, rock); hdEllipse(b, 52, 64, 7, 6, rock);
      // Four rocky arms!
      hdTube(b, [[22,38],[10,28]], 6, 5, rock); hdTube(b, [[58,38],[70,28]], 6, 5, rock);
      hdTube(b, [[24,48],[14,54]], 5, 4, rock); hdTube(b, [[56,48],[66,54]], 5, 4, rock);
      hdEllipse(b, 40, 42, 21, 20, rock);
      if (!back) {
        hdEye(b, 30, 34, "#141622", true); hdEye(b, 46, 34, "#141622", true);
        b.rect(32, 46, 16, 3, "#2e2923");
      }
    },

    ponyta(b, back) {
      const coat = HD_PAL("#fffdf5", "#f7ecd5", "#e3d0ab", "#bba379", "#87704c");
      hdFlame(b, 60, 44, 1.1); hdFlame(b, 36, 26, 0.9);
      for (const lx of [28, 36, 48, 56]) { hdTube(b, [[lx,50],[lx,68]], 3, 3, coat); b.rect(lx-2, 67, 4, 3, "#2b2f3d"); }
      hdEllipse(b, 42, 46, 15, 9, coat);
      hdTube(b, [[30,42],[26,28]], 5, 4, coat);
      hdEllipse(b, 25, 26, 8, 6, coat);
      if (!back) hdEye(b, 21, 24, "#141622", false);
    },

    slowpoke(b, back) {
      // Long pink tail with cream tip
      hdTube(b, [[52,52],[68,48],[72,40]], 5, 3, PINK); hdEllipse(b, 72, 39, 4, 4, CREAM);
      hdEllipse(b, 28, 60, 6, 6, PINK); hdEllipse(b, 50, 60, 6, 6, PINK);
      hdEllipse(b, 42, 50, 18, 12, PINK);
      hdEllipse(b, 26, 40, 12, 10, PINK);
      hdEllipse(b, 19, 32, 4, 4, PINK); hdEllipse(b, 33, 32, 4, 4, PINK);
      if (!back) {
        hdEllipse(b, 24, 44, 9, 5, CREAM);
        hdEllipse(b, 20, 38, 4, 3, WHITE); b.px(20, 38, "#141622");
        hdEllipse(b, 30, 38, 4, 3, WHITE); b.px(30, 38, "#141622");
      }
    },

    magnemite(b, back) {
      const stl = HD_PAL("#edf2f7", "#c4d0de", "#99a9bd", "#6d7d91", "#455263");
      b.rect(14, 34, 8, 16, "#99a9bd"); b.rect(12, 34, 6, 5, "#e83030"); b.rect(12, 45, 6, 5, "#3580c7");
      b.rect(58, 34, 8, 16, "#99a9bd"); b.rect(62, 34, 6, 5, "#3580c7"); b.rect(62, 45, 6, 5, "#e83030");
      b.rect(36, 18, 8, 6, "#99a9bd");
      hdEllipse(b, 40, 42, 17, 17, stl);
      if (!back) {
        hdEllipse(b, 40, 42, 8, 8, WHITE);
        b.rect(38, 40, 4, 4, "#141622");
      }
    },

    farfetchd(b, back) {
      const brn = HD_PAL("#d9b38c", "#b88e65", "#916b45", "#694a2c", "#422c17");
      const leek= HD_PAL("#a8f288", "#6ec74c", "#489e2e", "#2c701a", "#17450b");
      hdEllipse(b, 40, 48, 15, 13, brn);
      if (!back) hdEllipse(b, 38, 50, 10, 9, CREAM);
      // Iconic green leek stalk!
      hdTube(b, [[52,50],[68,24]], 3, 3, leek); hdTube(b, [[52,50],[48,58]], 3, 3, WHITE);
      hdEllipse(b, 36, 30, 10, 9, brn);
      b.line(36, 61, 34, 69, "#f0a830"); b.line(44, 61, 46, 69, "#f0a830");
      if (!back) {
        b.line(30, 26, 42, 26, "#141622"); // black V-brow
        hdFillPoly(b, [[28,32],[18,34],[29,37]], GOLD);
        hdEye(b, 31, 28, "#141622", true);
      }
    },

    seel(b, back) {
      hdFillPoly(b, [[52,52],[72,42],[68,54],[72,64],[52,56]], WHITE);
      hdEllipse(b, 40, 50, 18, 12, WHITE);
      hdEllipse(b, 28, 34, 11, 10, WHITE);
      hdFillPoly(b, [[26,24],[28,16],[31,24]], WHITE); // small horn
      if (!back) {
        hdEye(b, 21, 31, "#141622", false); hdEye(b, 31, 31, "#141622", false);
        hdEllipse(b, 27, 40, 4, 3, RED); // cute tongue
      }
    },

    grimer(b, back) {
      const sludge = HD_PAL("#d4a3eb", "#ab70cc", "#854ba8", "#5f307d", "#3d1a54");
      hdEllipse(b, 40, 60, 24, 10, sludge);
      hdEllipse(b, 40, 44, 19, 17, sludge);
      hdTube(b, [[22,46],[12,38]], 6, 4, sludge); hdTube(b, [[58,46],[68,38]], 6, 4, sludge);
      if (!back) {
        hdEye(b, 30, 36, "#141622", false); hdEye(b, 46, 36, "#141622", false);
        hdEllipse(b, 40, 48, 10, 5, DARK);
      }
    },

    shellder(b, back) {
      const sh = HD_PAL("#b8a3e6", "#8c74c7", "#6952a3", "#49367a", "#2d1f52");
      hdEllipse(b, 40, 42, 20, 18, sh);
      hdFillPoly(b, [[26,26],[20,16],[32,24]], sh); hdFillPoly(b, [[54,26],[60,16],[48,24]], sh);
      if (!back) {
        hdEllipse(b, 40, 44, 13, 10, DARK);
        hdEye(b, 31, 40, "#141622", false); hdEye(b, 45, 40, "#141622", false);
        hdEllipse(b, 40, 56, 6, 7, PINK); // sticking-out pink tongue!
      }
    },

    gastly(b, back) {
      const gas = HD_PAL("#a878d9", "#7b4bb0", "#552c87", "#38185e", "#200b3b");
      // Swirling purple phantom gas aura!
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        hdEllipse(b, Math.round(40 + Math.cos(a) * 20), Math.round(42 + Math.sin(a) * 18), 9, 8, gas);
      }
      hdEllipse(b, 40, 42, 16, 16, DARK);
      if (!back) {
        hdFillPoly(b, [[26,34],[38,40],[28,44]], WHITE); b.px(32, 39, "#141622");
        hdFillPoly(b, [[54,34],[42,40],[52,44]], WHITE); b.px(48, 39, "#141622");
        hdEllipse(b, 40, 50, 9, 4, RED);
        b.px(34, 48, "#ffffff"); b.px(46, 48, "#ffffff");
      }
    },

    haunter(b, back) {
      const purp = HD_PAL("#b88ae6", "#8c5cc4", "#663a9e", "#462275", "#29104d");
      // Floating disembodied clawed hands!
      hdEllipse(b, 14, 48, 7, 7, purp); hdClaws(b, 10, 40, 3, 3);
      hdEllipse(b, 66, 48, 7, 7, purp); hdClaws(b, 62, 40, 3, 3);
      // Spiky spectral body
      hdFillPoly(b, [[18,34],[26,18],[40,14],[54,18],[62,34],[54,54],[40,68],[26,54]], purp);
      hdFillPoly(b, [[20,24],[8,16],[22,32]], purp); hdFillPoly(b, [[60,24],[72,16],[58,32]], purp);
      if (!back) {
        hdFillPoly(b, [[26,30],[38,36],[28,39]], WHITE); b.px(32, 35, "#141622");
        hdFillPoly(b, [[54,30],[42,36],[52,39]], WHITE); b.px(48, 35, "#141622");
        hdFillPoly(b, [[28,44],[52,44],[46,54],[34,54]], PINK);
      }
    },

    drowzee(b, back) {
      const yel = HD_PAL("#fff48f", "#f2d24b", "#d4b02a", "#a38214", "#6e5308");
      const brn = HD_PAL("#9e7354", "#7a5338", "#593922", "#3d2413", "#241308");
      hdEllipse(b, 30, 62, 7, 8, brn); hdEllipse(b, 50, 62, 7, 8, brn);
      hdEllipse(b, 40, 50, 17, 14, brn);
      hdEllipse(b, 40, 36, 16, 13, yel);
      hdTube(b, [[24,38],[14,44]], 5, 4, yel); hdTube(b, [[56,38],[66,44]], 5, 4, yel);
      hdEllipse(b, 40, 26, 11, 10, yel);
      if (!back) {
        hdTube(b, [[40,28],[34,36]], 5, 4, yel); // tapir trunk
        hdEye(b, 30, 22, "#141622", false); hdEye(b, 45, 22, "#141622", false);
      }
    },

    krabby(b, back) {
      const org = HD_PAL("#ffb480", "#f07a42", "#d45022", "#9e3410", "#661d05");
      for (const side of [-1, 1]) {
        hdTube(b, [[40+side*12,52],[40+side*24,62]], 3, 2, org);
        hdTube(b, [[40+side*10,56],[40+side*20,68]], 3, 2, org);
      }
      hdEllipse(b, 40, 48, 16, 12, org);
      if (!back) hdEllipse(b, 40, 53, 13, 7, CREAM);
      hdEllipse(b, 20, 34, 9, 10, org); hdEllipse(b, 60, 34, 9, 10, org);
      if (!back) {
        hdEye(b, 32, 42, "#141622", false); hdEye(b, 45, 42, "#141622", false);
      }
    },

    voltorb(b, back) {
      hdEllipse(b, 40, 42, 22, 22, WHITE);
      for (let y = 18; y <= 42; y++) for (let x = 16; x <= 64; x++) {
        const dx = (x - 40) / 22, dy = (y - 42) / 22;
        if (dx*dx + dy*dy <= 1.0) {
          const lit = -0.68 * dx - 0.72 * dy;
          b.px(x, y, lit > 0.5 ? RED.hi : lit > 0.1 ? RED.lt : lit > -0.3 ? RED.base : RED.sh);
        }
      }
      b.rect(19, 41, 42, 2, "#141622");
      if (!back) {
        hdEye(b, 28, 30, "#141622", true); hdEye(b, 47, 30, "#141622", true);
      }
    },

    exeggcute(b, back) {
      const eggs = [[26,48],[40,54],[54,48],[32,36],[48,36],[40,42]];
      for (const [ex, ey] of eggs) {
        hdEllipse(b, ex, ey, 9, 11, PINK);
        if (!back) {
          b.rect(ex-4, ey-2, 2, 3, "#141622"); b.rect(ex+2, ey-2, 2, 3, "#141622");
          b.line(ex-2, ey+3, ex+2, ey+3, "#7a2c54");
        }
      }
      // Cracked yolk on top egg
      hdEllipse(b, 48, 30, 5, 3, GOLD);
    },

    lickitung(b, back) {
      hdTube(b, [[52,54],[68,50]], 7, 4, PINK);
      hdEllipse(b, 28, 62, 8, 7, PINK); hdEllipse(b, 50, 62, 8, 7, PINK);
      hdEllipse(b, 39, 46, 18, 17, PINK);
      if (!back) { hdEllipse(b, 39, 48, 12, 10, CREAM); b.line(30, 46, 48, 46, "#bfa675"); }
      hdEllipse(b, 39, 28, 12, 10, PINK);
      if (!back) {
        hdEye(b, 31, 24, "#141622", false); hdEye(b, 44, 24, "#141622", false);
        // HUGE unrolling pink tongue!
        hdTube(b, [[39,34],[39,50],[46,60]], 6, 5, RED);
      }
    },

    koffing(b, back) {
      const purp = HD_PAL("#cc9ce8", "#a470c7", "#804ea3", "#5c347a", "#3b1d52");
      const gas  = HD_PAL("#f2f7b0", "#d9e382", "#b8c45c", "#8f9c3b", "#636e22");
      hdEllipse(b, 20, 20, 6, 5, gas); hdEllipse(b, 60, 22, 5, 5, gas);
      hdEllipse(b, 40, 42, 20, 20, purp);
      for (const [vx, vy] of [[24,28],[56,28],[22,52],[58,52],[40,22]]) hdEllipse(b, vx, vy, 4, 4, purp);
      if (!back) {
        hdEye(b, 30, 34, "#141622", false); hdEye(b, 46, 34, "#141622", false);
        b.rect(34, 44, 12, 3, "#3b1d52"); b.px(35, 45, "#ffffff"); b.px(44, 45, "#ffffff");
        b.rect(37, 50, 6, 4, "#fff099"); b.line(34, 54, 46, 50, "#fff099");
      }
    },

    rhyhorn(b, back) {
      const gry = HD_PAL("#d2dae6", "#a8b4c4", "#828fa1", "#5c687a", "#3a4352");
      for (const lx of [26, 36, 50, 58]) hdEllipse(b, lx, 60, 6, 8, gry);
      hdEllipse(b, 43, 46, 20, 14, gry);
      b.line(36, 34, 36, 58, "#455263"); b.line(50, 34, 50, 58, "#455263"); // armor plates
      hdEllipse(b, 26, 40, 12, 10, gry);
      hdFillPoly(b, [[18,36],[8,24],[24,32]], WHITE); // rhino horn
      if (!back) hdEye(b, 20, 36, "#141622", true);
    },

    horsea(b, back) {
      const blu = HD_PAL("#a3e6ff", "#66c2eb", "#3d9ac7", "#247299", "#144b66");
      hdFillPoly(b, [[46,42],[62,36],[60,48],[46,48]], WHITE); // dorsal fin
      hdTube(b, [[40,54],[36,66],[48,68],[48,60]], 5, 3, blu);
      hdEllipse(b, 40, 46, 11, 12, blu);
      if (!back) hdEllipse(b, 35, 48, 6, 8, CREAM);
      hdEllipse(b, 38, 30, 10, 9, blu);
      if (!back) {
        hdTube(b, [[28,32],[16,32]], 3, 2, blu);
        hdEye(b, 32, 27, "#e83030", false);
      }
    },

    goldeen(b, back) {
      hdFillPoly(b, [[50,44],[74,26],[68,44],[74,62],[50,50]], RED);
      hdFillPoly(b, [[34,32],[42,20],[50,34]], RED);
      hdEllipse(b, 38, 44, 17, 13, WHITE);
      hdEllipse(b, 42, 40, 8, 6, RED);
      hdFillPoly(b, [[24,36],[14,28],[28,34]], WHITE);
      if (!back) {
        hdEye(b, 25, 40, "#243b55", false);
        hdEllipse(b, 21, 46, 3, 2, PINK);
      }
    },

    mrmime(b, back) {
      const blu = HD_PAL("#94c4ff", "#5c94e6", "#3a6cc2", "#244b96", "#142e66");
      hdTube(b, [[34,54],[28,68]], 3, 3, PINK); hdEllipse(b, 26, 70, 6, 3, blu);
      hdTube(b, [[46,54],[52,68]], 3, 3, PINK); hdEllipse(b, 54, 70, 6, 3, blu);
      hdEllipse(b, 40, 44, 14, 14, WHITE);
      hdEllipse(b, 40, 44, 5, 5, RED); // chest dot
      hdEllipse(b, 24, 38, 6, 6, RED); hdEllipse(b, 56, 38, 6, 6, RED); // shoulder balls
      hdTube(b, [[22,40],[12,46]], 3, 3, PINK); hdEllipse(b, 10, 46, 5, 6, WHITE);
      hdTube(b, [[58,40],[68,46]], 3, 3, PINK); hdEllipse(b, 70, 46, 5, 6, WHITE);
      // Blue jester hair horns & round mime head!
      hdFillPoly(b, [[24,20],[12,12],[26,30]], blu); hdFillPoly(b, [[56,20],[68,12],[54,30]], blu);
      hdEllipse(b, 40, 26, 11, 10, PINK);
      if (!back) {
        hdEye(b, 32, 23, "#141622", false); hdEye(b, 44, 23, "#141622", false);
        hdEllipse(b, 32, 29, 3, 2, RED); hdEllipse(b, 48, 29, 3, 2, RED);
      }
    },

    magikarp(b, back) {
      const org = HD_PAL("#ffae66", "#f27830", "#d45019", "#9e330b", "#661c04");
      hdFillPoly(b, [[54,44],[74,26],[68,44],[74,62],[54,50]], WHITE);
      hdFillPoly(b, [[32,26],[40,12],[48,26]], GOLD); // crown dorsal fin!
      hdFillPoly(b, [[34,56],[40,68],[46,56]], GOLD);
      hdEllipse(b, 40, 42, 18, 15, org);
      if (!back) {
        hdEllipse(b, 26, 38, 5, 5, WHITE); b.rect(25, 37, 2, 2, "#141622");
        hdEllipse(b, 20, 46, 5, 4, PINK); // gaping derpy lips
        hdTube(b, [[24,48],[14,58]], 2, 1, GOLD); // whiskers
        hdTube(b, [[28,50],[24,62]], 2, 1, GOLD);
      }
    },

    omanyte(b, back) {
      const sh  = HD_PAL("#fff0c7", "#e3cba1", "#bfa378", "#947850", "#634e30");
      const blu = HD_PAL("#94d4f7", "#5caee0", "#3a87bd", "#246191", "#143d61");
      hdEllipse(b, 44, 34, 18, 17, sh);
      for (let t = 0; t < 3.0 * Math.PI; t += 0.16) {
        const r = t * 1.2;
        b.px(Math.round(46 + Math.cos(t) * r), Math.round(34 + Math.sin(t) * r), "#634e30");
      }
      for (const tx of [28, 36, 44, 52]) hdTube(b, [[tx,50],[tx-2,64]], 3, 2, blu);
      if (!back) {
        hdEllipse(b, 34, 46, 10, 8, blu);
        hdEye(b, 27, 42, "#141622", false); hdEye(b, 37, 42, "#141622", false);
      }
    },

    kabuto(b, back) {
      const sh = HD_PAL("#d4a77a", "#b38152", "#8f5f36", "#694120", "#42260f");
      // Horseshoe crab dome shell!
      hdEllipse(b, 40, 42, 24, 18, sh);
      hdFillPoly(b, [[18,46],[62,46],[58,58],[22,58]], DARK);
      for (const lx of [24, 34, 46, 56]) hdTube(b, [[lx,56],[lx,66]], 2, 2, sh);
      if (!back) {
        b.rect(31, 36, 4, 4, "#141622"); b.rect(45, 36, 4, 4, "#141622"); // top shell eyes
        b.rect(32, 50, 4, 3, "#e83030"); b.rect(44, 50, 4, 3, "#e83030"); // glowing red under-eyes!
      }
    },
  };

  window.PokemonArt.registerHDSprites(BATCH_D);

  const PASS3_GYARADOS = {
    gyarados(b, back) {
      const blu   = HD_PAL("#8ee0ff", "#49a8f2", "#2275cc", "#144b96", "#0a285c");
      const belly = HD_PAL("#fffdf2", "#f5e6ba", "#d9be82", "#ad8f54", "#735b2e");
      const fin   = HD_PAL("#ffffff", "#e3f2ff", "#b8d7f2", "#7fa8cf", "#4b719c");
      const maw   = HD_PAL("#ff8096", "#d9324b", "#9c1932", "#660c1f", "#380510");
      const ridge = HD_PAL("#fff4b8", "#e8c864", "#c49c37", "#8f6d1d", "#59410d");

      // Helper for ribbed/segmented serpentine coil with blue back + cream belly
      function drawCoilSeg(pts, r0, r1, bellyOffY = 3, bellyOffX = 0) {
        // Blue main body
        hdTube(b, pts, r0, r1, blu);
        // Cream segmented belly along underside
        const bPts = pts.map(([x, y]) => [x + bellyOffX, y + bellyOffY]);
        hdTube(b, bPts, Math.max(2, r0 - 3), Math.max(2, r1 - 3), belly);
        // Crisp dark scale dividers across belly
        for (let i = 0; i < pts.length - 1; i++) {
          const [x0, y0] = bPts[i], [x1, y1] = bPts[i + 1];
          const segs = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 5));
          for (let s = 1; s < segs; s++) {
            const t = s / segs;
            const mx = Math.round(x0 + (x1 - x0) * t);
            const my = Math.round(y0 + (y1 - y0) * t);
            const dx = x1 - x0, dy = y1 - y0, len = Math.max(1, Math.hypot(dx, dy));
            const nx = -dy / len, ny = dx / len;
            b.line(Math.round(mx - nx * 3), Math.round(my - ny * 3), Math.round(mx + nx * 3), Math.round(my + ny * 3), "#735b2e");
          }
        }
      }

      if (!back) {
        // --- FRONT: Imposing S-curve Sea Dragon ---
        // Fanned caudal tail fin at upper-right
        hdFillPoly(b, [[62,32],[76,12],[72,26],[78,28],[70,36],[76,44],[60,40]], fin);
        b.line(63, 34, 74, 16, "#4b719c");
        b.line(64, 36, 76, 28, "#4b719c");
        b.line(63, 38, 74, 42, "#4b719c");

        // Rear rising tail coil
        drawCoilSeg([[56,56],[66,46],[62,36]], 7, 4, 2, -2);
        // Dorsal white serrated fins along right coil
        hdFillPoly(b, [[63,46],[74,44],[66,54]], fin);
        hdFillPoly(b, [[56,58],[66,64],[52,64]], fin);

        // Thick lower sweeping S-coil across bottom
        drawCoilSeg([[16,58],[30,68],[48,66],[58,56]], 8, 7, 3, 0);
        // Mid rising neck-coil arching up to head
        drawCoilSeg([[48,44],[30,48],[18,56]], 8, 8, 3, 1);
        // Dorsal white spines along mid-coil & neck
        hdFillPoly(b, [[10,50],[4,42],[16,46]], fin);
        hdFillPoly(b, [[34,38],[44,30],[44,42]], fin);
        hdFillPoly(b, [[48,38],[58,32],[54,44]], fin);

        // Upper muscular neck rising into head
        drawCoilSeg([[34,26],[46,36],[48,44]], 9, 8, 3, -2);

        // Golden flank diamond scales along body
        for (const [dx, dy] of [[24,62],[38,63],[52,58],[38,44],[46,34]]) {
          hdFillPoly(b, [[dx-3,dy],[dx,dy-2],[dx+3,dy],[dx,dy+2]], ridge);
        }

        // Flaring cheek fin frills behind head!
        hdFillPoly(b, [[16,20],[3,10],[8,24],[4,30],[16,28]], fin);
        b.line(15, 22, 5, 13, "#4b719c"); b.line(15, 25, 6, 28, "#4b719c");
        hdFillPoly(b, [[38,18],[52,8],[48,22],[52,28],[40,26]], fin);
        b.line(40, 20, 50, 11, "#4b719c"); b.line(40, 23, 50, 26, "#4b719c");

        // Tall 3-pronged royal-blue & white head crown!
        hdFillPoly(b, [[21,15],[14,4],[26,12]], blu);
        hdFillPoly(b, [[26,13],[28,2],[32,13]], blu);
        hdFillPoly(b, [[32,14],[41,4],[36,16]], blu);
        b.line(28, 3, 28, 12, "#8ee0ff");

        // Upper skull & snout
        hdEllipse(b, 27, 19, 13, 8, blu);
        hdFillPoly(b, [[14,20],[40,20],[36,27],[18,27]], blu);

        // HUGE wide-open roaring crimson mouth with 4 sharp fangs!
        hdFillPoly(b, [[14,24],[38,24],[36,39],[16,39]], maw);
        hdEllipse(b, 26, 35, 7, 3, HD_PAL("#ffb8c6","#f06e88","#cc3d5c","#96203b","#5e0e22")); // tongue
        // Lower jaw rim
        hdFillPoly(b, [[14,37],[38,37],[34,43],[18,43]], blu);
        hdFillPoly(b, [[18,40],[34,40],[31,44],[21,44]], belly);
        // Gleaming white fangs (2 upper, 2 lower)
        hdFillPoly(b, [[17,24],[19,32],[22,24]], fin);
        hdFillPoly(b, [[31,24],[33,32],[36,24]], fin);
        hdFillPoly(b, [[18,38],[20,32],[22,38]], fin);
        hdFillPoly(b, [[31,38],[33,32],[35,38]], fin);

        // Heavy angry brow & piercing crimson/white eyes!
        b.rect(16, 17, 7, 4, "#141622"); b.rect(17, 18, 5, 2, "#ffffff"); b.rect(19, 18, 2, 2, "#e82c3a");
        b.line(15, 16, 23, 18, "#0a285c"); // angry slanted brow
        b.rect(30, 17, 7, 4, "#141622"); b.rect(31, 18, 5, 2, "#ffffff"); b.rect(32, 18, 2, 2, "#e82c3a");
        b.line(38, 16, 30, 18, "#0a285c");

        // Long sweeping whiskers/barbels!
        hdTube(b, [[14,26],[6,32],[4,42]], 2, 1, blu);
        hdTube(b, [[38,26],[46,32],[50,40]], 2, 1, blu);
        b.px(6, 32, "#ffffff"); b.px(46, 32, "#ffffff");
      } else {
        // --- BACK: Sweeping armored back, dorsal spines, flaring fins & tail ---
        // Fanned caudal tail fin at upper-left
        hdFillPoly(b, [[18,34],[4,14],[10,28],[3,32],[12,39],[6,47],[20,42]], fin);
        b.line(17, 36, 6, 18, "#4b719c");
        b.line(16, 38, 5, 32, "#4b719c");

        // Thick S-coil sweeping from left tail across bottom to right rising neck
        hdTube(b, [[18,40],[16,54],[30,66],[52,66],[64,54],[56,42],[44,32]], 5, 10, blu);
        // Subtle cream edge peeking along underside of coil
        hdTube(b, [[28,70],[48,70],[62,59]], 3, 3, belly);

        // Prominent serrated white dorsal spine fins along the entire back ridge!
        hdFillPoly(b, [[22,58],[14,66],[28,66]], fin);
        hdFillPoly(b, [[40,60],[44,50],[50,62]], fin);
        hdFillPoly(b, [[60,48],[72,44],[64,56]], fin);
        hdFillPoly(b, [[52,36],[64,30],[58,42]], fin);

        // Golden flank scales
        for (const [dx, dy] of [[24,58],[38,62],[56,56],[50,40]]) {
          hdFillPoly(b, [[dx-3,dy],[dx,dy-2],[dx+3,dy],[dx,dy+2]], ridge);
        }

        // Back of head with flaring cheek frills & 3-pronged crown!
        hdFillPoly(b, [[32,20],[18,10],[22,24],[18,30],[32,28]], fin);
        hdFillPoly(b, [[54,20],[68,10],[64,24],[68,30],[54,28]], fin);
        hdFillPoly(b, [[36,16],[30,4],[41,13]], blu);
        hdFillPoly(b, [[41,14],[43,2],[47,14]], blu);
        hdFillPoly(b, [[47,15],[56,4],[51,17]], blu);
        hdEllipse(b, 43, 24, 13, 11, blu);

        // Whiskers sweeping past cheeks
        hdTube(b, [[30,28],[20,34],[18,44]], 2, 1, blu);
        hdTube(b, [[56,28],[66,34],[68,44]], 2, 1, blu);
      }
    },
  };
  window.PokemonArt.registerHDSprites(PASS3_GYARADOS);

  const PASS3_SHARPEN32 = {
    nidoking(b, back) {
      const purp = HD_PAL("#d49ef5", "#a363cf", "#7e41ab", "#592a7d", "#361652");
      const ear  = HD_PAL("#7ef0ae", "#4ac782", "#2c995f", "#1a6b41", "#0e4227");
      // Massive sweeping dinosaur tail
      hdFillPoly(b, [[48,54],[74,46],[76,56],[54,66]], purp);
      hdFillPoly(b, [[64,46],[74,36],[72,48]], purp);
      // Jagged dorsal back spines!
      for (const [sx, sy] of [[44,12],[49,22],[53,33],[55,44]]) hdFillPoly(b, [[sx-4,sy+6],[sx+8,sy-2],[sx+1,sy+10]], purp);
      // Heavy kaiju legs & upright angled torso
      hdFillPoly(b, [[18,54],[32,54],[30,72],[16,72]], purp);
      hdFillPoly(b, [[44,54],[58,54],[60,72],[46,72]], purp);
      hdFillPoly(b, [[24,32],[50,32],[54,58],[20,58]], purp);
      if (!back) {
        hdFillPoly(b, [[27,38],[46,38],[48,58],[25,58]], CREAM);
        for (const ry of [43, 48, 53]) b.line(26, ry, 47, ry, "#9c8158");
      }
      // Muscular clawed arms raised in kaiju pose
      hdFillPoly(b, [[24,36],[10,32],[8,44],[20,44]], purp); hdClaws(b, 6, 36, 3, 2);
      hdFillPoly(b, [[48,36],[64,30],[66,42],[52,44]], purp); hdClaws(b, 64, 34, 2, 2);
      // Sweeping jagged ears with teal inner ear
      hdFillPoly(b, [[10,8],[28,18],[20,28]], purp); hdFillPoly(b, [[14,12],[25,19],[20,25]], ear);
      hdFillPoly(b, [[60,8],[42,18],[50,28]], purp); hdFillPoly(b, [[56,12],[45,19],[50,25]], ear);
      // Angular reptilian head & long ivory nasal horn!
      hdFillPoly(b, [[22,18],[48,18],[46,34],[20,34]], purp);
      hdFillPoly(b, [[24,22],[8,10],[30,17]], WHITE);
      if (!back) {
        hdEye(b, 24, 22, "#e83030", true); hdEye(b, 38, 22, "#e83030", true);
        b.rect(22, 30, 18, 3, "#361652"); b.px(24, 31, "#ffffff"); b.px(37, 31, "#ffffff");
      }
      hdClaws(b, 16, 71, 3, 4); hdClaws(b, 47, 71, 3, 4);
    },

    nidoqueen(b, back) {
      const blu = HD_PAL("#96dcf7", "#5eb5e0", "#3a8dba", "#24648c", "#133d5c");
      hdFillPoly(b, [[50,56],[74,50],[76,60],[54,66]], blu);
      hdFillPoly(b, [[19,54],[33,54],[31,72],[17,72]], blu);
      hdFillPoly(b, [[45,54],[59,54],[61,72],[47,72]], blu);
      hdFillPoly(b, [[24,32],[52,32],[56,58],[20,58]], blu);
      if (!back) {
        hdFillPoly(b, [[28,44],[48,44],[50,58],[26,58]], CREAM);
        hdFillPoly(b, [[26,35],[37,35],[35,43],[28,43]], CREAM);
        hdFillPoly(b, [[39,35],[50,35],[48,43],[41,43]], CREAM);
      } else {
        for (const [sx, sy] of [[38,18],[39,29],[40,40]]) hdFillPoly(b, [[sx-4,sy+5],[sx,sy-4],[sx+4,sy+5]], blu);
      }
      hdFillPoly(b, [[24,36],[10,40],[12,50],[22,46]], blu);
      hdFillPoly(b, [[52,36],[66,40],[64,50],[54,46]], blu);
      hdFillPoly(b, [[12,10],[28,20],[22,30]], blu); hdFillPoly(b, [[64,10],[48,20],[54,30]], blu);
      hdFillPoly(b, [[24,18],[52,18],[48,34],[28,34]], blu);
      if (!back) {
        hdFillPoly(b, [[28,27],[48,27],[45,33],[31,33]], CREAM);
        hdEye(b, 27, 22, "#243b55", false); hdEye(b, 43, 22, "#243b55", false);
      }
      hdClaws(b, 18, 71, 3, 4); hdClaws(b, 48, 71, 3, 4);
    },

    golem(b, back) {
      const rock = HD_PAL("#b8afa0", "#8f8678", "#6b6357", "#4d463d", "#2e2a24");
      const skin = HD_PAL("#e8dac0", "#c7b595", "#a18e70", "#78674c", "#4d402d");
      // Heavy lizard legs & wide stance
      hdFillPoly(b, [[16,56],[30,56],[26,72],[12,72]], skin);
      hdFillPoly(b, [[50,56],[64,56],[68,72],[54,72]], skin);
      // Angular faceted boulder shell (octagon!)
      hdFillPoly(b, [[28,16],[52,16],[66,30],[66,52],[52,64],[28,64],[14,52],[14,30]], rock);
      b.line(28, 16, 40, 30, "#2e2a24"); b.line(52, 16, 40, 30, "#2e2a24");
      b.line(14, 38, 40, 30, "#2e2a24"); b.line(66, 38, 40, 30, "#2e2a24");
      b.line(24, 56, 40, 48, "#2e2a24"); b.line(56, 56, 40, 48, "#2e2a24");
      // Muscular reptilian arms
      hdFillPoly(b, [[18,38],[4,46],[8,56],[20,48]], skin);
      hdFillPoly(b, [[62,38],[76,46],[72,56],[60,48]], skin);
      if (!back) {
        hdFillPoly(b, [[30,30],[50,30],[48,45],[32,45]], skin);
        hdEye(b, 32, 33, "#d92b3a", true); hdEye(b, 44, 33, "#d92b3a", true);
        b.rect(34, 41, 12, 2, "#2e2a24"); b.px(35, 42, "#ffffff"); b.px(44, 42, "#ffffff");
      }
      hdClaws(b, 13, 71, 3, 4); hdClaws(b, 55, 71, 3, 4);
    },

    graveler(b, back) {
      const rock = HD_PAL("#c9c0b2", "#9e9587", "#787064", "#544e44", "#332f28");
      hdFillPoly(b, [[20,58],[32,58],[30,72],[18,72]], rock);
      hdFillPoly(b, [[48,58],[60,58],[62,72],[50,72]], rock);
      // Four craggy rock arms!
      hdFillPoly(b, [[20,34],[4,18],[12,12],[26,28]], rock);
      hdFillPoly(b, [[60,34],[76,18],[68,12],[54,28]], rock);
      hdFillPoly(b, [[22,46],[10,52],[14,60],[26,54]], rock);
      hdFillPoly(b, [[58,46],[70,52],[66,60],[54,54]], rock);
      // Craggy hexagonal boulder body
      hdFillPoly(b, [[26,18],[54,18],[64,36],[58,60],[22,60],[16,36]], rock);
      b.line(22, 36, 40, 28, "#332f28"); b.line(58, 36, 40, 28, "#332f28");
      if (!back) {
        b.line(26, 30, 38, 34, "#2e2a24"); b.line(54, 30, 42, 34, "#2e2a24");
        hdEye(b, 29, 34, "#141622", true); hdEye(b, 46, 34, "#141622", true);
        b.rect(32, 46, 16, 4, "#2e2a24"); b.px(35, 47, "#ffffff"); b.px(44, 47, "#ffffff");
      }
    },

    geodude(b, back) {
      const rock = HD_PAL("#d4cbbd", "#aba294", "#857c6f", "#5e574c", "#3b362e");
      // Craggy floating biceps & clenched fists!
      hdFillPoly(b, [[22,40],[10,36],[6,22],[16,16],[20,28],[26,34]], rock);
      hdFillPoly(b, [[58,40],[70,36],[74,22],[64,16],[60,28],[54,34]], rock);
      hdFillPoly(b, [[26,24],[54,24],[62,40],[52,58],[28,58],[18,40]], rock);
      if (!back) {
        b.line(26, 33, 38, 36, "#3b362e"); b.line(54, 33, 42, 36, "#3b362e");
        hdEye(b, 29, 36, "#141622", true); hdEye(b, 46, 36, "#141622", true);
        b.rect(34, 47, 12, 2, "#3b362e");
      }
    },

    machop(b, back) {
      const skin = HD_PAL("#c8dced", "#97b5cf", "#7193b0", "#4f6f8f", "#304963");
      hdFillPoly(b, [[48,54],[66,58],[62,64],[46,60]], skin); // tail
      hdFillPoly(b, [[24,54],[36,54],[34,72],[22,72]], skin);
      hdFillPoly(b, [[44,54],[56,54],[58,72],[46,72]], skin);
      hdFillPoly(b, [[26,34],[54,34],[50,56],[30,56]], skin);
      // Martial arts pose arms
      hdFillPoly(b, [[26,36],[12,26],[18,20],[30,32]], skin);
      hdFillPoly(b, [[54,36],[68,44],[64,52],[50,44]], skin);
      // 3 head crests & angular head
      for (const hx of [34, 40, 46]) hdFillPoly(b, [[hx-2,16],[hx,6],[hx+2,16]], skin);
      hdFillPoly(b, [[28,16],[52,16],[50,32],[30,32]], skin);
      if (!back) {
        hdEye(b, 31, 21, "#e83030", true); hdEye(b, 44, 21, "#e83030", true);
      }
    },

    machoke(b, back) {
      const skin = HD_PAL("#c0d4e8", "#8faac4", "#6b8aa6", "#4b6885", "#2d445c");
      hdFillPoly(b, [[22,56],[36,56],[32,74],[18,74]], skin);
      hdFillPoly(b, [[44,56],[58,56],[62,74],[48,74]], skin);
      hdFillPoly(b, [[24,50],[56,50],[54,60],[26,60]], DARK);
      b.rect(25, 48, 30, 5, "#d4a62a"); b.rect(36, 47, 8, 7, "#ffe066"); b.rect(38, 49, 4, 3, "#cc2d35");
      // V-tapered bodybuilder torso!
      hdFillPoly(b, [[20,28],[60,28],[52,49],[28,49]], skin);
      // Flexing arms with red power-stripes
      hdFillPoly(b, [[22,30],[6,26],[8,12],[18,12],[16,24],[26,26]], skin);
      hdFillPoly(b, [[58,30],[74,26],[72,12],[62,12],[64,24],[54,26]], skin);
      b.line(12, 18, 16, 26, "#d92b3a"); b.line(68, 18, 64, 26, "#d92b3a");
      for (const hx of [35, 40, 45]) hdFillPoly(b, [[hx-2,13],[hx,4],[hx+2,13]], skin);
      hdFillPoly(b, [[30,13],[50,13],[48,27],[32,27]], skin);
      if (!back) {
        hdEye(b, 33, 17, "#e83030", true); hdEye(b, 43, 17, "#e83030", true);
      }
    },

    machamp(b, back) {
      const skin = HD_PAL("#c0d4e8", "#8faac4", "#6b8aa6", "#4b6885", "#2d445c");
      const crest= HD_PAL("#fff099", "#ebd060", "#cca93d", "#997a22", "#664e10");
      // Powerful planted legs + trunks + championship belt
      hdFillPoly(b, [[22,56],[36,56],[32,74],[18,74]], skin);
      hdFillPoly(b, [[44,56],[58,56],[62,74],[48,74]], skin);
      hdFillPoly(b, [[24,50],[56,50],[54,60],[26,60]], DARK);
      b.rect(25, 48, 30, 5, "#d4a62a"); b.rect(36, 47, 8, 7, "#ffe066"); b.rect(38, 49, 4, 3, "#cc2d35");
      // Broad V-shaped muscular torso
      hdFillPoly(b, [[22,28],[58,28],[52,49],[28,49]], skin);
      // FOUR articulated muscular arms (upper raised fists + lower martial guard)!
      hdFillPoly(b, [[24,30],[10,20],[6,8],[16,6],[18,18],[28,26]], skin);
      hdFillPoly(b, [[56,30],[70,20],[74,8],[64,6],[62,18],[52,26]], skin);
      hdFillPoly(b, [[24,38],[8,44],[6,56],[16,56],[18,46],[28,44]], skin);
      hdFillPoly(b, [[56,38],[72,44],[74,56],[64,56],[62,46],[52,44]], skin);
      for (const [fx, fy] of [[11,7],[69,7],[11,56],[69,56]]) hdEllipse(b, fx, fy, 5, 5, skin);
      // 3 gold head crests & fierce face
      for (const hx of [35, 40, 45]) hdFillPoly(b, [[hx-2,13],[hx,3],[hx+2,13]], crest);
      hdFillPoly(b, [[30,13],[50,13],[48,27],[32,27]], skin);
      if (!back) {
        hdEye(b, 33, 17, "#e83030", true); hdEye(b, 43, 17, "#e83030", true);
        hdFillPoly(b, [[34,23],[46,23],[44,27],[36,27]], CREAM);
      }
    },

    rhyhorn(b, back) {
      const gry = HD_PAL("#d8e0eb", "#adb9c9", "#8492a6", "#5c697d", "#384252");
      // Chunky armored rhino legs
      for (const lx of [20, 32, 48, 58]) hdFillPoly(b, [[lx-4,52],[lx+5,52],[lx+4,68],[lx-5,68]], gry);
      // Angular plated rhino body!
      hdFillPoly(b, [[20,34],[62,32],[68,48],[62,58],[22,58]], gry);
      b.line(34, 33, 34, 58, "#384252"); b.line(50, 33, 50, 58, "#384252");
      // Heavy angular head & sharp upward horn
      hdFillPoly(b, [[10,32],[32,26],[34,48],[12,48]], gry);
      hdFillPoly(b, [[14,32],[4,16],[22,28]], WHITE);
      if (!back) hdEye(b, 16, 34, "#141622", true);
    },

    rhydon(b, back) {
      const gry = HD_PAL("#d8e0eb", "#adb9c9", "#8492a6", "#5c697d", "#384252");
      // Sweeping segmented kaiju tail
      hdFillPoly(b, [[48,54],[74,44],[76,54],[54,66]], gry);
      b.line(60, 50, 62, 60, "#384252"); b.line(68, 47, 70, 56, "#384252");
      // Upright armored stance
      hdFillPoly(b, [[18,54],[32,54],[30,72],[16,72]], gry);
      hdFillPoly(b, [[44,54],[58,54],[60,72],[46,72]], gry);
      hdFillPoly(b, [[22,30],[52,30],[56,58],[20,58]], gry);
      if (!back) {
        hdFillPoly(b, [[26,38],[46,38],[48,56],[24,56]], CREAM);
        for (const ry of [43, 49]) b.line(25, ry, 47, ry, "#788496");
      } else {
        for (const sy of [22, 32, 42]) hdFillPoly(b, [[36,sy+6],[40,sy-4],[44,sy+6]], gry);
      }
      hdFillPoly(b, [[22,34],[8,40],[10,50],[22,46]], gry);
      hdFillPoly(b, [[52,34],[66,40],[64,50],[52,46]], gry);
      // Horned helmet head & spinning drill horn!
      hdFillPoly(b, [[24,16],[50,16],[48,32],[24,32]], gry);
      hdFillPoly(b, [[24,20],[6,10],[28,15]], WHITE);
      hdFillPoly(b, [[38,16],[46,4],[48,16]], gry);
      if (!back) {
        hdEye(b, 27, 21, "#e83030", true); hdEye(b, 41, 21, "#e83030", true);
      }
      hdClaws(b, 16, 71, 3, 4); hdClaws(b, 47, 71, 3, 4);
    },

    kangaskhan(b, back) {
      const brn = HD_PAL("#deb590", "#bd8e66", "#966944", "#6e492c", "#472c16");
      const joey= HD_PAL("#cca8e6", "#9e78bf", "#7b569c", "#583a75", "#38214f");
      hdFillPoly(b, [[50,54],[76,56],[74,66],[52,66]], brn); // heavy kangaroo tail
      hdFillPoly(b, [[18,54],[32,54],[28,72],[14,72]], brn);
      hdFillPoly(b, [[46,54],[60,54],[64,72],[50,72]], brn);
      hdFillPoly(b, [[22,32],[56,32],[60,58],[18,58]], brn);
      // Armored shoulder pauldrons & raised claws
      hdFillPoly(b, [[14,32],[26,30],[22,42],[12,40]], brn);
      hdFillPoly(b, [[64,32],[52,30],[56,42],[66,40]], brn);
      hdFillPoly(b, [[16,40],[8,48],[16,52],[22,44]], brn);
      hdFillPoly(b, [[62,40],[70,48],[62,52],[56,44]], brn);
      // Head with crest & ears
      hdFillPoly(b, [[26,16],[52,16],[50,32],[28,32]], brn);
      hdFillPoly(b, [[22,12],[30,18],[24,24]], brn); hdFillPoly(b, [[56,12],[48,18],[54,24]], brn);
      if (!back) {
        hdFillPoly(b, [[26,42],[52,42],[50,58],[28,58]], CREAM);
        // Baby joey peeking clearly from pouch!
        hdEllipse(b, 39, 44, 6, 6, joey);
        hdFillPoly(b, [[34,38],[36,34],[38,39]], joey); hdFillPoly(b, [[44,38],[42,34],[40,39]], joey);
        b.px(37, 43, "#141622"); b.px(41, 43, "#141622");
        hdEye(b, 31, 21, "#141622", false); hdEye(b, 44, 21, "#141622", false);
      }
      hdClaws(b, 15, 71, 3, 4); hdClaws(b, 51, 71, 3, 4);
    },

    tauros(b, back) {
      const hide = HD_PAL("#e3ae7b", "#bf8552", "#996236", "#70431f", "#47270e");
      const mane = HD_PAL("#8c6b54", "#6b4d3a", "#4f3626", "#362317", "#21130b");
      // 3 dramatic whipping tails with tufts
      for (const [tx, ty] of [[74,20],[76,38],[74,56]]) {
        hdTube(b, [[58,44],[68,Math.round((44+ty)/2)],[tx,ty]], 2, 1, hide);
        hdEllipse(b, tx, ty, 3, 2, mane);
      }
      // Charging bull legs & hooves
      hdFillPoly(b, [[20,52],[28,52],[24,70],[18,70]], hide); b.rect(18, 68, 6, 3, "#1f1d24");
      hdFillPoly(b, [[34,54],[42,54],[40,70],[34,70]], hide); b.rect(34, 68, 6, 3, "#1f1d24");
      hdFillPoly(b, [[50,52],[58,52],[62,70],[56,70]], hide); b.rect(56, 68, 6, 3, "#1f1d24");
      // Sleek muscular hindquarters & massive shaggy mane
      hdFillPoly(b, [[30,36],[60,36],[62,54],[28,54]], hide);
      hdFillPoly(b, [[14,24],[38,20],[42,48],[18,52],[10,38]], mane);
      // Sweeping curved silver bull horns!
      hdFillPoly(b, [[14,24],[4,8],[12,6],[20,20]], WHITE);
      hdFillPoly(b, [[34,24],[44,8],[36,6],[28,20]], WHITE);
      // Charging bull head
      hdFillPoly(b, [[14,26],[34,26],[30,42],[18,42]], hide);
      if (!back) {
        hdEye(b, 17, 30, "#141622", true); hdEye(b, 27, 30, "#141622", true);
        for (const [bx, by] of [[21,27],[24,25],[27,27]]) b.rect(bx, by, 2, 2, "#c4ccd9");
      }
    },

    primeape(b, back) {
      const fur = HD_PAL("#fff7e8", "#eddac0", "#d1b999", "#a88f6e", "#735e44");
      const limb= HD_PAL("#b0815d", "#8a5e3f", "#664128", "#452916", "#291509");
      // Spiky furious furball silhouette!
      hdEllipse(b, 40, 40, 18, 17, fur);
      for (const [fx, fy, tx, ty] of [[24,26,18,16],[56,26,62,16],[22,42,14,44],[58,42,66,44],[36,22,40,12]]) {
        hdFillPoly(b, [[fx-3,fy],[tx,ty],[fx+3,fy+4]], fur);
      }
      hdFillPoly(b, [[20,22],[24,10],[32,22]], fur); hdFillPoly(b, [[60,22],[56,10],[48,22]], fur);
      // Dynamic fighting-stance arms & legs with iron shackles!
      hdFillPoly(b, [[24,38],[10,28],[14,20],[28,32]], limb); hdEllipse(b, 10, 22, 6, 6, limb); b.rect(11, 26, 7, 3, "#4a5263");
      hdFillPoly(b, [[56,38],[70,28],[66,20],[52,32]], limb); hdEllipse(b, 70, 22, 6, 6, limb); b.rect(62, 26, 7, 3, "#4a5263");
      hdFillPoly(b, [[28,54],[20,70],[28,72],[34,56]], limb); b.rect(21, 63, 7, 3, "#4a5263");
      hdFillPoly(b, [[52,54],[60,70],[52,72],[46,56]], limb); b.rect(52, 63, 7, 3, "#4a5263");
      if (!back) {
        hdEye(b, 29, 34, "#e83030", true); hdEye(b, 46, 34, "#e83030", true);
        hdEllipse(b, 40, 44, 5, 4, PINK); b.px(38, 44, "#141622"); b.px(42, 44, "#141622");
        b.line(48, 25, 53, 30, "#d92b3a"); b.line(53, 25, 48, 30, "#d92b3a");
      }
    },

    mankey(b, back) {
      const fur = HD_PAL("#fff4de", "#ebd4b2", "#ccaf86", "#a1835a", "#6e5536");
      const limb= HD_PAL("#c7926b", "#a16d48", "#7d4e2d", "#573219", "#361c0b");
      hdTube(b, [[52,48],[68,36],[64,18],[56,16]], 3, 2, fur); // curled monkey tail
      hdEllipse(b, 40, 42, 16, 15, fur);
      hdFillPoly(b, [[20,24],[24,12],[32,24]], fur); hdFillPoly(b, [[60,24],[56,12],[48,24]], fur);
      hdFillPoly(b, [[24,40],[10,34],[12,42],[24,46]], limb);
      hdFillPoly(b, [[56,40],[70,48],[66,54],[54,46]], limb);
      hdFillPoly(b, [[30,54],[24,70],[30,70],[36,56]], limb);
      hdFillPoly(b, [[50,54],[56,70],[50,70],[44,56]], limb);
      if (!back) {
        hdEye(b, 30, 36, "#e83030", true); hdEye(b, 45, 36, "#e83030", true);
        hdEllipse(b, 40, 45, 4, 3, PINK);
      }
    },

    hitmonlee(b, back) {
      const tan = HD_PAL("#ebc79d", "#cca274", "#a87f52", "#7d5b36", "#52391f");
      // High-kick martial arts pose with coiled spring legs!
      hdTube(b, [[34,50],[24,62],[20,72]], 5, 4, tan);
      hdTube(b, [[46,48],[62,40],[74,30]], 5, 4, tan); // high kick!
      for (const [cx, cy] of [[25,59],[22,65],[56,42],[64,37]]) b.rect(cx-3, cy-1, 6, 3, "#f5f0e1");
      // Sleek almond fighter torso + coiled arms
      hdFillPoly(b, [[28,22],[40,14],[52,22],[54,44],[40,56],[26,44]], tan);
      hdTube(b, [[28,32],[12,38]], 4, 3, tan);
      hdTube(b, [[52,32],[64,26]], 4, 3, tan);
      if (!back) {
        b.rect(31, 27, 18, 6, "#141622");
        b.rect(33, 29, 4, 3, "#ffffff"); b.rect(43, 29, 4, 3, "#ffffff");
        b.px(35, 30, "#141622"); b.px(45, 30, "#141622");
      }
    },

    hitmonchan(b, back) {
      const brn  = HD_PAL("#deb08e", "#bd8662", "#966341", "#6e4429", "#472916");
      const tunic= HD_PAL("#f5dcf7", "#dcb3e0", "#bd8ac4", "#916199", "#633c6b");
      hdFillPoly(b, [[26,54],[36,54],[32,70],[22,70]], brn); hdEllipse(b, 26, 71, 6, 3, tunic);
      hdFillPoly(b, [[44,54],[54,54],[58,70],[48,70]], brn); hdEllipse(b, 54, 71, 6, 3, tunic);
      // Flared fighter tunic & angular shoulder pads
      hdFillPoly(b, [[26,32],[54,32],[60,56],[20,56]], tunic);
      hdFillPoly(b, [[16,30],[28,30],[24,40],[14,38]], tunic);
      hdFillPoly(b, [[64,30],[52,30],[56,40],[66,38]], tunic);
      // Guard & jab red boxing gloves!
      hdTube(b, [[20,38],[14,44]], 4, 4, brn); hdEllipse(b, 14, 44, 8, 7, RED);
      hdTube(b, [[60,38],[68,28]], 4, 4, brn); hdEllipse(b, 68, 26, 8, 7, RED);
      // Spiky crown head
      hdFillPoly(b, [[30,16],[50,16],[48,30],[32,30]], brn);
      for (const hx of [32, 37, 43, 48]) hdFillPoly(b, [[hx-2,16],[hx,6],[hx+2,16]], brn);
      if (!back) {
        hdEye(b, 33, 20, "#141622", true); hdEye(b, 43, 20, "#141622", true);
      }
    },

    poliwrath(b, back) {
      const blu = HD_PAL("#94c0fa", "#5d92e6", "#3a6ec4", "#244e96", "#143066");
      // Wide martial-arts frog stance!
      hdFillPoly(b, [[18,54],[34,54],[30,70],[14,70]], blu);
      hdFillPoly(b, [[46,54],[62,54],[66,70],[50,70]], blu);
      hdFillPoly(b, [[20,28],[60,28],[62,56],[18,56]], blu);
      // Huge muscular arms & clenched white boxing gloves!
      hdFillPoly(b, [[20,32],[6,36],[8,50],[20,44]], blu); hdEllipse(b, 10, 48, 8, 8, WHITE);
      hdFillPoly(b, [[60,32],[74,36],[72,50],[60,44]], blu); hdEllipse(b, 70, 48, 8, 8, WHITE);
      // Prominent raised frog eyes
      hdEllipse(b, 30, 22, 7, 6, blu); hdEllipse(b, 50, 22, 7, 6, blu);
      if (!back) {
        hdEllipse(b, 40, 45, 14, 12, WHITE);
        for (let t = 0; t < 3.8 * Math.PI; t += 0.14) {
          const r = t * 0.92;
          b.rect(Math.round(40 + Math.cos(t) * r), Math.round(45 + Math.sin(t) * r), 2, 2, "#141622");
        }
        hdEye(b, 27, 20, "#141622", true); hdEye(b, 47, 20, "#141622", true);
      }
    },

    golduck(b, back) {
      const blu = HD_PAL("#85cefa", "#50a4e0", "#2f7eba", "#1c588a", "#0f365c");
      hdFillPoly(b, [[48,54],[74,44],[70,56],[48,62]], blu); // long swimming tail
      hdFillPoly(b, [[28,54],[38,54],[32,70],[22,70]], blu);
      hdFillPoly(b, [[42,54],[52,54],[58,70],[48,70]], blu);
      hdFillPoly(b, [[14,71],[34,68],[32,74]], CREAM); hdFillPoly(b, [[66,71],[46,68],[48,74]], CREAM);
      // Sleek V-tapered athletic kappa torso & webbed claws
      hdFillPoly(b, [[28,30],[52,30],[48,56],[32,56]], blu);
      hdFillPoly(b, [[28,32],[12,42],[16,48],[30,40]], blu); hdFillPoly(b, [[8,46],[16,42],[14,52]], CREAM);
      hdFillPoly(b, [[52,32],[68,42],[64,48],[50,40]], blu); hdFillPoly(b, [[72,46],[64,42],[66,52]], CREAM);
      // 4 sharp head spikes
      for (const [hx, hy] of [[31,6],[38,4],[44,5],[50,8]]) hdFillPoly(b, [[40,18],[hx,hy],[hx+3,18]], blu);
      hdFillPoly(b, [[30,16],[50,16],[48,30],[32,30]], blu);
      if (!back) {
        hdEllipse(b, 40, 18, 3, 3, RED);
        hdFillPoly(b, [[33,24],[47,24],[40,34]], CREAM);
        hdEye(b, 32, 20, "#e83030", true); hdEye(b, 44, 20, "#e83030", true);
      }
    },

    slowbro(b, back) {
      const sh = HD_PAL("#ede5dc", "#ccc2b8", "#a69b90", "#7a7067", "#524a43");
      // Detailed spiral spiked Shellder clamped on tail!
      hdFillPoly(b, [[50,48],[68,42],[76,56],[66,68],[48,64]], sh);
      hdFillPoly(b, [[60,44],[68,34],[68,46]], sh); hdFillPoly(b, [[72,50],[78,56],[70,58]], sh);
      b.rect(58, 52, 3, 3, "#141622"); b.rect(65, 52, 3, 3, "#141622");
      // Heavy upright pink legs & pear-shaped body
      hdFillPoly(b, [[18,56],[32,56],[30,72],[16,72]], PINK);
      hdFillPoly(b, [[40,56],[54,56],[52,72],[38,72]], PINK);
      hdFillPoly(b, [[22,30],[48,30],[54,60],[16,60]], PINK);
      if (!back) {
        hdFillPoly(b, [[24,38],[46,38],[48,58],[22,58]], CREAM);
        for (const ry of [44, 50]) b.line(23, ry, 47, ry, "#bfa675");
      }
      hdFillPoly(b, [[22,36],[10,44],[14,50],[24,44]], PINK);
      hdFillPoly(b, [[48,36],[58,44],[54,50],[46,44]], PINK);
      hdFillPoly(b, [[24,16],[46,16],[46,32],[24,32]], PINK);
      hdEllipse(b, 24, 15, 4, 4, PINK); hdEllipse(b, 46, 15, 4, 4, PINK);
      if (!back) {
        hdFillPoly(b, [[26,25],[44,25],[42,32],[28,32]], CREAM);
        hdEye(b, 27, 20, "#141622", false); hdEye(b, 39, 20, "#141622", false);
      }
    },

    kingler(b, back) {
      const org = HD_PAL("#ffb485", "#f27944", "#d44d22", "#9e3110", "#661b05");
      // Articulated spiky crab legs
      for (const side of [-1, 1]) {
        hdTube(b, [[40+side*14,52],[40+side*28,58],[40+side*32,72]], 3, 2, org);
        hdTube(b, [[40+side*12,56],[40+side*22,66],[40+side*24,74]], 3, 2, org);
      }
      // Crown-spiked angular shell
      hdFillPoly(b, [[22,40],[58,40],[62,56],[18,56]], org);
      if (!back) hdFillPoly(b, [[22,50],[58,50],[54,60],[26,60]], CREAM);
      for (const cx of [28, 36, 44, 52]) hdFillPoly(b, [[cx-4,40],[cx,24],[cx+4,40]], org);
      // MASSIVE asymmetric serrated left crusher claw + smaller right pincer!
      hdFillPoly(b, [[6,16],[26,12],[32,32],[24,44],[4,38]], org);
      b.line(6, 28, 26, 30, "#661b05"); b.line(8, 29, 24, 31, "#fffaf0"); // jagged claw jaw!
      hdFillPoly(b, [[56,28],[74,24],[76,40],[60,44]], org);
      if (!back) {
        hdEye(b, 31, 42, "#141622", true); hdEye(b, 45, 42, "#141622", true);
      }
    },

    krabby(b, back) {
      const org = HD_PAL("#ffb885", "#f27e44", "#d45222", "#9e3410", "#661d05");
      for (const side of [-1, 1]) {
        hdTube(b, [[40+side*12,52],[40+side*24,60],[40+side*26,70]], 3, 2, org);
        hdTube(b, [[40+side*10,56],[40+side*18,68]], 3, 2, org);
      }
      hdFillPoly(b, [[24,40],[56,40],[58,56],[22,56]], org);
      if (!back) hdFillPoly(b, [[24,50],[56,50],[52,58],[28,58]], CREAM);
      // Raised twin pincers
      hdFillPoly(b, [[10,24],[26,22],[28,38],[14,40]], org); b.line(12, 31, 24, 32, "#661d05");
      hdFillPoly(b, [[54,22],[70,24],[66,40],[52,38]], org); b.line(56, 32, 68, 31, "#661d05");
      if (!back) {
        hdEye(b, 32, 42, "#141622", false); hdEye(b, 45, 42, "#141622", false);
      }
    },

    tentacruel(b, back) {
      const blu = HD_PAL("#94d8ff", "#5aaae6", "#3580c2", "#205a96", "#103566");
      // Sinuous whipping tentacles
      for (const [tx, mx, ex] of [[16,10,18],[24,20,26],[33,30,35],[47,50,45],[56,60,54],[64,70,62]]) {
        hdTube(b, [[tx,42],[mx,58],[ex,74]], 3, 2, blu);
      }
      // Armored bell dome with angular side rims
      hdFillPoly(b, [[16,22],[28,10],[52,10],[64,22],[66,38],[14,38]], blu);
      hdEllipse(b, 20, 24, 8, 6, RED); hdEllipse(b, 60, 24, 8, 6, RED);
      hdEllipse(b, 40, 26, 6, 4, RED);
      if (!back) {
        b.rect(26, 36, 28, 7, "#181a24");
        b.rect(30, 38, 6, 3, "#ffe066"); b.rect(44, 38, 6, 3, "#ffe066");
        hdFillPoly(b, [[35,43],[45,43],[40,51]], WHITE);
      }
    },

    dodrio(b, back) {
      const brn = HD_PAL("#e8ba8a", "#c48e5a", "#9e6838", "#734720", "#4a2a0e");
      // Striding ostrich legs + fanned pink tail feathers
      hdTube(b, [[34,52],[26,64],[20,72]], 3, 3, CREAM);
      hdTube(b, [[46,52],[54,64],[60,72]], 3, 3, CREAM);
      hdFillPoly(b, [[52,42],[74,28],[70,48],[54,52]], PINK);
      hdFillPoly(b, [[24,42],[56,42],[54,58],[26,58]], brn);
      // Three distinct curved black necks & crested fierce heads!
      const heads = [[18,22],[40,14],[62,22]];
      for (const [hx, hy] of heads) {
        hdTube(b, [[40,42],[Math.round((40+hx)/2),34],[hx,hy+5]], 3, 3, DARK);
        hdFillPoly(b, [[hx-3,hy-5],[hx,hy-13],[hx+3,hy-5]], DARK);
        hdFillPoly(b, [[hx-7,hy-5],[hx+7,hy-5],[hx+6,hy+5],[hx-6,hy+5]], brn);
        if (!back) {
          hdFillPoly(b, [[hx-5,hy+1],[hx-14,hy+3],[hx-4,hy+6]], CREAM);
          b.rect(hx-3, hy-2, 3, 3, "#141622"); b.px(hx-2, hy-1, "#ffffff");
        }
      }
    },

    doduo(b, back) {
      const brn = HD_PAL("#e8ba8a", "#c48e5a", "#9e6838", "#734720", "#4a2a0e");
      hdTube(b, [[34,54],[28,72]], 3, 3, CREAM); hdTube(b, [[46,54],[52,72]], 3, 3, CREAM);
      hdFillPoly(b, [[26,44],[54,44],[52,58],[28,58]], brn);
      for (const [hx, hy] of [[24,24],[56,24]]) {
        hdTube(b, [[40,44],[hx,hy+5]], 3, 3, brn);
        hdFillPoly(b, [[hx-7,hy-5],[hx+7,hy-5],[hx+6,hy+6],[hx-6,hy+6]], brn);
        if (!back) {
          hdFillPoly(b, [[hx-5,hy+1],[hx-13,hy+3],[hx-4,hy+6]], CREAM);
          b.rect(hx-3, hy-2, 3, 3, "#141622"); b.px(hx-2, hy-1, "#ffffff");
        }
      }
    },

    cubone(b, back) {
      const brn = HD_PAL("#deb082", "#ba8658", "#946238", "#6e4422", "#472910");
      hdFillPoly(b, [[48,56],[66,52],[62,62],[48,62]], brn);
      hdFillPoly(b, [[24,56],[34,56],[32,70],[22,70]], brn);
      hdFillPoly(b, [[44,56],[54,56],[56,70],[46,70]], brn);
      hdFillPoly(b, [[26,38],[52,38],[50,58],[28,58]], brn);
      if (!back) hdFillPoly(b, [[30,42],[46,42],[46,56],[30,56]], CREAM);
      // Bone club held ready!
      hdTube(b, [[50,46],[66,30]], 3, 3, WHITE);
      hdEllipse(b, 68, 28, 4, 4, WHITE); hdEllipse(b, 64, 26, 3, 3, WHITE);
      // Angular skull helmet with snout & horns!
      hdFillPoly(b, [[20,24],[34,16],[52,22],[48,38],[22,38]], WHITE);
      hdFillPoly(b, [[28,18],[24,8],[35,17]], WHITE); hdFillPoly(b, [[44,18],[50,8],[46,20]], WHITE);
      if (!back) {
        hdEye(b, 27, 26, "#141622", true); hdEye(b, 40, 26, "#141622", true);
        b.line(36, 18, 38, 25, "#8c96a8");
      }
    },

    marowak(b, back) {
      const brn = HD_PAL("#d9a678", "#b37f52", "#8c5c34", "#663f1f", "#40250e");
      hdFillPoly(b, [[48,54],[74,44],[70,56],[50,62]], brn);
      hdFillPoly(b, [[22,56],[34,56],[30,72],[18,72]], brn);
      hdFillPoly(b, [[44,56],[56,56],[60,72],[48,72]], brn);
      hdFillPoly(b, [[26,34],[52,34],[50,58],[28,58]], brn);
      if (!back) hdFillPoly(b, [[30,40],[46,40],[46,56],[30,56]], CREAM);
      // Large bone club raised overhead!
      hdTube(b, [[50,40],[68,18]], 3, 3, WHITE);
      hdEllipse(b, 70, 16, 5, 4, WHITE); hdEllipse(b, 65, 14, 4, 4, WHITE);
      // Sharp fused warrior skull!
      hdFillPoly(b, [[16,28],[34,14],[54,22],[46,36],[20,36]], WHITE);
      hdFillPoly(b, [[34,16],[32,6],[40,15]], WHITE); hdFillPoly(b, [[44,16],[52,6],[48,18]], WHITE);
      if (!back) {
        hdEye(b, 27, 24, "#141622", true); hdEye(b, 40, 24, "#141622", true);
      }
    },

    electabuzz(b, back) {
      const yel = HD_PAL("#fff48f", "#ffd93b", "#e6b417", "#b5850a", "#785304");
      hdTube(b, [[50,54],[68,46],[72,26]], 4, 3, yel);
      hdFillPoly(b, [[20,56],[34,56],[30,72],[18,72]], yel);
      hdFillPoly(b, [[46,56],[60,56],[62,72],[50,72]], yel);
      // Muscular feline-tiger torso with bold lightning stripes!
      hdFillPoly(b, [[24,30],[56,30],[54,56],[26,56]], yel);
      hdFillPoly(b, [[32,32],[46,32],[38,42],[48,42],[34,54]], "#181a24");
      // Slashing clawed arms
      hdFillPoly(b, [[24,34],[8,42],[12,52],[26,44]], yel);
      hdFillPoly(b, [[56,34],[72,42],[68,52],[54,44]], yel);
      // Twin antennae & fierce tiger head
      b.line(34, 16, 28, 6, "#181a24"); hdEllipse(b, 28, 6, 3, 3, "#181a24");
      b.line(46, 16, 52, 6, "#181a24"); hdEllipse(b, 52, 6, 3, 3, "#181a24");
      hdFillPoly(b, [[28,16],[52,16],[50,30],[30,30]], yel);
      if (!back) {
        hdEye(b, 31, 20, "#d92b3a", true); hdEye(b, 44, 20, "#d92b3a", true);
        b.rect(33, 27, 14, 2, "#181a24");
      }
    },

    magmar(b, back) {
      const red = HD_PAL("#ff9e70", "#f25f30", "#d43819", "#9e200b", "#661004");
      const yel = HD_PAL("#fff48f", "#ffd93b", "#e6b417", "#b5850a", "#785304");
      hdTube(b, [[50,56],[64,52]], 5, 3, red); hdFlame(b, 68, 44, 1.1);
      hdFillPoly(b, [[22,56],[34,56],[30,72],[18,72]], red);
      hdFillPoly(b, [[46,56],[58,56],[62,72],[50,72]], red);
      hdFillPoly(b, [[24,32],[56,32],[54,58],[26,58]], red);
      if (!back) hdFillPoly(b, [[30,36],[50,36],[48,56],[32,56]], yel);
      // Spiky yellow flame ruff!
      for (const fx of [24, 32, 48, 56]) hdFillPoly(b, [[fx-4,34],[fx,22],[fx+4,34]], yel);
      hdFillPoly(b, [[24,36],[8,44],[12,52],[26,44]], red);
      hdFillPoly(b, [[56,36],[72,44],[68,52],[54,44]], red);
      hdEllipse(b, 34, 14, 5, 6, red); hdEllipse(b, 46, 14, 5, 6, red);
      hdFillPoly(b, [[29,16],[51,16],[49,30],[31,30]], red);
      if (!back) {
        hdFillPoly(b, [[33,25],[47,25],[40,33]], yel);
        hdEye(b, 31, 20, "#141622", true); hdEye(b, 44, 20, "#141622", true);
      }
    },

    jynx(b, back) {
      const hair = HD_PAL("#fff7a8", "#f7e06d", "#dbbd3d", "#ad8f1f", "#735b0d");
      const face = HD_PAL("#9462b8", "#6d3e94", "#4f2673", "#361652", "#200b33");
      // Sweeping wavy blonde hair framing shoulders
      hdFillPoly(b, [[18,16],[62,16],[68,48],[56,56],[24,56],[12,48]], hair);
      // Flowing crimson opera gown with white trim
      hdFillPoly(b, [[24,40],[56,40],[68,74],[12,74]], RED);
      b.rect(14, 70, 52, 4, "#ffffff");
      // Expressive arms
      hdFillPoly(b, [[26,44],[10,50],[12,56],[28,50]], face);
      hdFillPoly(b, [[54,44],[70,50],[68,56],[52,50]], face);
      hdFillPoly(b, [[28,18],[52,18],[50,36],[30,36]], face);
      hdFillPoly(b, [[24,18],[40,10],[56,18],[40,22]], hair);
      if (!back) {
        hdEye(b, 32, 23, "#243b55", false); hdEye(b, 44, 23, "#243b55", false);
        hdEllipse(b, 40, 32, 6, 3, PINK);
      }
    },

    muk(b, back) {
      const sludge = HD_PAL("#cf9cf0", "#a366cc", "#7d42a6", "#59287d", "#381452");
      // Wide oozing sludge base with dripping lobes
      hdFillPoly(b, [[6,64],[16,52],[64,52],[74,64],[68,72],[12,72]], sludge);
      // Towering hulking slime torso + raised dripping claw arm!
      hdFillPoly(b, [[16,56],[22,26],[58,26],[64,56]], sludge);
      hdFillPoly(b, [[22,40],[6,30],[10,16],[22,22],[26,34]], sludge);
      hdFillPoly(b, [[58,42],[74,50],[72,62],[56,56]], sludge);
      if (!back) {
        hdEye(b, 28, 32, "#141622", true); hdEye(b, 46, 32, "#141622", true);
        hdFillPoly(b, [[26,44],[54,44],[50,54],[30,54]], HD_PAL("#ff9eb8","#d94177","#9e2452","#691234","#3d081c"));
      }
    },

    rattata(b, back) {
      const purp = HD_PAL("#d9acf7", "#ae78d9", "#8752b3", "#5f3387", "#3b1b59");
      // High curled rat tail
      hdTube(b, [[52,50],[68,44],[70,26],[58,22]], 4, 2, purp);
      // Crouched quadruped rodent body!
      hdFillPoly(b, [[22,42],[56,40],[58,56],[24,58]], purp);
      if (!back) hdFillPoly(b, [[26,50],[52,50],[50,58],[28,58]], CREAM);
      hdFillPoly(b, [[22,56],[30,56],[26,64],[18,64]], CREAM);
      hdFillPoly(b, [[48,56],[56,56],[54,64],[46,64]], CREAM);
      // Pointed snout head & round ears
      hdFillPoly(b, [[14,34],[28,24],[40,30],[36,44],[16,42]], purp);
      hdEllipse(b, 24, 22, 6, 6, purp); hdEllipse(b, 38, 22, 6, 6, purp);
      if (!back) {
        hdEye(b, 20, 30, "#d92b3a", false); hdEye(b, 31, 30, "#d92b3a", false);
        b.rect(22, 40, 4, 5, "#ffffff");
        b.line(14, 36, 4, 34, "#3b1b59"); b.line(14, 39, 4, 41, "#3b1b59");
      }
    },

    raticate(b, back) {
      const fur = HD_PAL("#edb878", "#cf9652", "#ab7334", "#7d501e", "#52320e");
      hdTube(b, [[52,54],[70,46],[76,30]], 4, 2, CREAM);
      // Stocky upright fierce rat stance!
      hdFillPoly(b, [[20,56],[32,56],[28,70],[16,70]], CREAM);
      hdFillPoly(b, [[44,56],[56,56],[60,70],[48,70]], CREAM);
      hdFillPoly(b, [[20,34],[54,34],[56,58],[20,58]], fur);
      if (!back) hdFillPoly(b, [[24,44],[48,44],[48,58],[24,58]], CREAM);
      // Pointed ears & wide whiskered snout!
      hdFillPoly(b, [[20,16],[30,24],[22,28]], fur); hdFillPoly(b, [[54,16],[44,24],[52,28]], fur);
      hdFillPoly(b, [[22,22],[52,22],[50,40],[24,40]], fur);
      if (!back) {
        hdEye(b, 27, 26, "#d92b3a", true); hdEye(b, 43, 26, "#d92b3a", true);
        // Giant prominent buck teeth & whiskers!
        b.rect(32, 37, 5, 8, "#ffffff"); b.rect(38, 37, 5, 8, "#ffffff");
        b.line(22, 32, 6, 28, "#3d2610"); b.line(22, 36, 6, 39, "#3d2610");
        b.line(52, 32, 68, 28, "#3d2610"); b.line(52, 36, 68, 39, "#3d2610");
      }
    },
  };
  window.PokemonArt.registerHDSprites(PASS3_SHARPEN32);
})();
