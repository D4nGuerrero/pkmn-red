// Complete Gen 1 Turn-Based Battle Engine (Wild, Rival, Trainer & Brock Gym Leader)
window.Battle = (function() {
  let state = null;

  function stageMult(stage) {
    const s = Math.max(-6, Math.min(6, stage));
    return s >= 0 ? (2 + s) / 2 : 2 / (2 - s);
  }

  function resolveBiome(opts) {
    const mapId = (opts.game && opts.game.mapId) || "";
    const tName = (opts.trainer && opts.trainer.name || "").toUpperCase();
    const raw = opts.biome || "";
    if (mapId === "champion_room" || tName.includes("CHAMPION")) return "champion";
    if (mapId === "lorelei_room" || tName.includes("LORELEI")) return "e4_ice";
    if (mapId === "bruno_room" || tName.includes("BRUNO")) return "e4_fight";
    if (mapId === "agatha_room" || tName.includes("AGATHA")) return "e4_ghost";
    if (mapId === "lance_room" || tName.includes("LANCE")) return "e4_dragon";
    if (mapId.includes("cerulean_gym") || tName.includes("MISTY")) return "gym_water";
    if (mapId.includes("vermilion_gym") || tName.includes("SURGE")) return "gym_electric";
    if (mapId.includes("celadon_gym") || tName.includes("ERIKA")) return "gym_grass";
    if (mapId.includes("fuchsia_gym") || tName.includes("KOGA")) return "gym_poison";
    if (mapId.includes("saffron_gym") || tName.includes("SABRINA")) return "gym_psychic";
    if (mapId.includes("cinnabar_gym") || tName.includes("BLAINE")) return "gym_fire";
    if (mapId.includes("viridian_gym")) return "gym_ground";
    if (mapId.includes("pewter_gym") || tName.includes("BROCK") || raw === "gym") return "gym_rock";
    if (mapId.includes("pokemon_tower")) return "tower";
    if (mapId.includes("mt_moon") || mapId.includes("rock_tunnel") || mapId.includes("diglett") || mapId.includes("victory_road") || mapId.includes("cerulean_cave") || raw === "cave") return "cave";
    if (mapId.includes("seafoam") || mapId.includes("route_19") || mapId.includes("route_20") || mapId.includes("route_21") || (opts.game && opts.game.surfing) || raw === "water") return "water";
    if (mapId.includes("silph") || mapId.includes("hideout") || mapId.includes("ss_anne") || mapId.includes("mansion") || mapId.includes("power_plant") || mapId.includes("lab") || raw === "lab" || raw === "building") return "building";
    if (mapId.includes("forest") || mapId.includes("safari") || raw === "forest") return "forest";
    return raw || "grass";
  }

  function resolveTrainerPortrait(trainer) {
    if (!trainer) return null;
    if (trainer.portrait) return trainer.portrait;
    if (trainer.sprite) return trainer.sprite;
    const n = (trainer.name || "").toUpperCase();
    for (const [kw, id] of [
      ["BROCK","brock"],["MISTY","misty"],["SURGE","surge"],["ERIKA","erika"],
      ["KOGA","koga"],["SABRINA","sabrina"],["BLAINE","blaine"],["GIOVANNI","giovanni"],
      ["LORELEI","lorelei"],["BRUNO","bruno"],["AGATHA","agatha"],["LANCE","lance"],
      ["ROCKET","rocket"],["BLUE","blue"],["CHAMPION","blue"],["RIVAL","blue"],
      ["BUG","bug"],["SCIENTIST","scientist"],["CHANNELER","channeler"],["LASS","lass"],
      ["BEAUTY","beauty"],["YOUNGSTER","youngster"]
    ]) {
      if (n.includes(kw)) return id;
    }
    return "youngster";
  }

  function battleTrackFor(biome, kind) {
    if (biome === "champion") return "champion_battle";
    if (biome.startsWith("e4_") || biome.startsWith("gym_")) return "e4_battle";
    if (kind === "trainer" || kind === "rival") return "trainer_battle";
    return "battle";
  }
  function battleTrack() {
    if (!state) return "battle";
    return battleTrackFor(state.biome || "grass", state.kind);
  }
  function playJingle(name) {
    GameAudio.playMusic(name, {
      once: true,
      onEnd: () => {
        if (state) GameAudio.playMusic(battleTrack());
      },
    });
  }

  function start(opts) {
    // opts: { game, kind: "wild"|"trainer", trainer?, enemyParty: [mon...], biome: "grass"|"forest"|"gym"|"lab", onEnd(won) }
    const game = opts.game;
    const playerIdx = game.party.findIndex(m => m.hp > 0);
    if (playerIdx === -1) { opts.onEnd(false); return; }

    VFX.clear();
    const bBiome = resolveBiome(opts);
    const startMusic = () => {
      if (bBiome === "champion") GameAudio.playMusic("champion_battle");
      else if (bBiome.startsWith("e4_") || bBiome.startsWith("gym_")) GameAudio.playMusic("e4_battle");
      else if (opts.kind === "trainer" || opts.kind === "rival") GameAudio.playMusic("trainer_battle");
      else GameAudio.playMusic("battle");
    };

    const enemy = opts.enemyParty[0];
    game.markSeen(enemy.id);

    state = {
      game,
      kind: opts.kind,
      trainer: opts.trainer || null,
      biome: resolveBiome(opts),
      trainerPortrait: (opts.kind === "trainer" || opts.kind === "rival") ? resolveTrainerPortrait(opts.trainer) : null,
      trainerSlide: opts.kind === "trainer" ? 0 : 1,
      showTrainerIntro: opts.kind === "trainer",
      evoAnim: null,
      enemyParty: opts.enemyParty,
      enemyIdx: 0,
      playerIdx,
      pStages: { atk: 0, def: 0, spd: 0, spc: 0, acc: 0 },
      eStages: { atk: 0, def: 0, spd: 0, spc: 0, acc: 0 },
      pLeech: false,
      eLeech: false,
      phase: "intro", // intro | msg | menu | moves | bag | party | anim | catch | end
      introT: 0,
      menuIdx: 0,
      moveIdx: 0,
      bagIdx: 0,
      partyIdx: 0,
      msgQueue: [],
      curMsg: "",
      msgChars: 0,
      afterMsg: null,
      ballAnim: null,
      pDispHp: game.party[playerIdx].hp,
      eDispHp: enemy.hp,
      pLunge: 0,
      eLunge: 0,
      eHidden: false,
      onEnd: opts.onEnd
    };

    if (opts.musicDelay > 0) {
      const myBattle = state;
      setTimeout(() => {
        if (state && state === myBattle) startMusic();
      }, opts.musicDelay);
    } else {
      startMusic();
    }

    if (opts.kind === "wild") {
      queueMessages(["Wild " + enemy.name + " appeared!", "Go! " + game.party[playerIdx].name + "!"], () => { state.phase = "menu"; });
    } else {
      queueMessages([opts.trainer.name + " wants to fight!"], () => {
        state.showTrainerIntro = false;
        queueMessages([opts.trainer.name + " sent out " + enemy.name + "!", "Go! " + game.party[playerIdx].name + "!"], () => { state.phase = "menu"; });
      });
    }
  }

  function pMon() { return state.game.party[state.playerIdx]; }
  function eMon() { return state.enemyParty[state.enemyIdx]; }

  function queueMessages(lines, cb) {
    state.msgQueue = lines.slice();
    state.afterMsg = cb || null;
    nextMessage();
  }

  function nextMessage() {
    if (state.msgQueue.length === 0) {
      const cb = state.afterMsg;
      state.afterMsg = null;
      if (cb) cb();
      return;
    }
    state.curMsg = state.msgQueue.shift();
    state.msgChars = 0;
    state.phase = "msg";
  }

  // Authentic Gen 1 Damage Formula
  function calcDamage(attacker, defender, move, aStages, dStages) {
    const spA = GameData.SPECIES[attacker.id];
    const spD = GameData.SPECIES[defender.id];
    const isSpecial = GameData.SPECIAL_TYPES.has(move.type);
    const atkStat = Math.max(1, Math.floor((isSpecial ? attacker.spc : attacker.atk) * stageMult(isSpecial ? aStages.spc : aStages.atk)));
    const defStat = Math.max(1, Math.floor((isSpecial ? defender.spc : defender.def) * stageMult(isSpecial ? dStages.spc : dStages.def)));
    const critChance = Math.min(0.25, spA.spd / 512);
    const crit = Math.random() < critChance;
    const lvFactor = crit ? attacker.level * 2 : attacker.level;
    let dmg = Math.floor((Math.floor((2 * lvFactor / 5 + 2) * move.power * atkStat / defStat) / 50) + 2);
    if (attacker.status === "BRN" && !isSpecial) dmg = Math.max(1, Math.floor(dmg * 0.5));
    // STAB
    if (spA.types.includes(move.type)) dmg = Math.floor(dmg * 1.5);
    // Type effectiveness
    const eff = GameData.getEffectiveness(move.type, spD.types);
    dmg = Math.floor(dmg * eff);
    // Random variance (217..255 / 255)
    dmg = Math.floor(dmg * (217 + Math.floor(Math.random() * 39)) / 255);
    if (eff > 0 && dmg < 1) dmg = 1;
    return { dmg, eff, crit };
  }

  function executeTurn(playerAction) {
    // Choose enemy move
    const em = eMon();
    const avail = em.moves.filter(m => m.pp > 0);
    const eMoveSlot = avail.length ? avail[Math.floor(Math.random() * avail.length)] : { id: "tackle", pp: 1 };

    const pm = pMon();
    const pMove = playerAction.type === "move" ? GameData.MOVES[playerAction.slot.id] : null;
    const eMove = GameData.MOVES[eMoveSlot.id];

    const pSpd = pm.spd * stageMult(state.pStages.spd) * (pm.status === "PAR" ? 0.25 : 1);
    const eSpd = em.spd * stageMult(state.eStages.spd) * (em.status === "PAR" ? 0.25 : 1);
    const pPrio = pMove ? (pMove.priority || 0) : 10;
    const ePrio = eMove.priority || 0;

    const playerFirst = playerAction.type !== "move" || pPrio > ePrio || (pPrio === ePrio && pSpd >= eSpd);

    const steps = [];
    if (playerFirst) {
      steps.push(() => runPlayerAction(playerAction, () => {
        if (checkBattleEnd()) return;
        runEnemyMove(eMoveSlot, () => endOfTurnChecks());
      }));
    } else {
      steps.push(() => runEnemyMove(eMoveSlot, () => {
        if (checkBattleEnd()) return;
        runPlayerAction(playerAction, () => endOfTurnChecks());
      }));
    }
    steps[0]();
  }

  function runPlayerAction(action, next) {
    const pm = pMon();
    if (pm.hp <= 0) { next(); return; }
    if (action.type === "move") {
      runMove(true, pm, eMon(), action.slot, state.pStages, state.eStages, next);
    } else if (action.type === "item") {
      useBattleItem(action.itemId, next);
    } else if (action.type === "switch") {
      state.playerIdx = action.idx;
      state.pDispHp = pMon().hp;
      state.pStages = { atk: 0, def: 0, spd: 0, spc: 0, acc: 0 };
      state.pLeech = false;
      queueMessages(["Go! " + pMon().name + "!"], next);
    }
  }

  function runEnemyMove(slot, next) {
    const em = eMon();
    if (em.hp <= 0) { next(); return; }
    runMove(false, em, pMon(), slot, state.eStages, state.pStages, next);
  }

  function runMove(isPlayer, atk, def, slot, aStages, dStages, next) {
    if (atk.status === "PAR" && Math.random() < 0.25) {
      queueMessages([(isPlayer ? "" : "Enemy ") + atk.name + " is fully paralyzed!"], next);
      return;
    }
    const move = GameData.MOVES[slot.id];
    if (slot.id === "sing") playJingle("jigglypuff_song");
    if (slot.pp > 0) slot.pp--;
    const prefix = isPlayer ? "" : "Enemy ";
    const targetPrefix = isPlayer ? "Enemy " : "";

    queueMessages([prefix + atk.name + " used " + move.name + "!"], () => {
      // Accuracy check
      const accRoll = Math.random() * 100;
      const effAcc = move.acc * stageMult(aStages.acc);
      if (accRoll > effAcc) {
        queueMessages([prefix + atk.name + "'s attack missed!"], next);
        return;
      }

      const animOn = !window.GameOptions || window.GameOptions.battleAnim !== false;
      if (animOn) {
        if (isPlayer) state.pLunge = 1; else state.eLunge = 1;
        state.phase = "anim";
      }
      const runMoveEffect = () => {
        const msgs = [];
        if (move.power > 0) {
          const { dmg, eff, crit } = calcDamage(atk, def, move, aStages, dStages);
          if (eff === 0) {
            msgs.push("It doesn't affect " + targetPrefix + def.name + "...");
          } else {
            def.hp = Math.max(0, def.hp - dmg);
            if (eff > 1) { GameAudio.sfx("super"); msgs.push("It's super effective!"); }
            else if (eff < 1) { GameAudio.sfx("notvery"); msgs.push("It's not very effective..."); }
            if (crit) { msgs.push("Critical hit!"); if (VFX.SIGNATURE_VFX && VFX.SIGNATURE_VFX.has(move.vfx)) VFX.spawnRainbowCrit(isPlayer ? 230 : 84, isPlayer ? 62 : 124); }
          }
        }
        if (move.stat && def.hp > 0) {
          const tgt = move.stat.target === "self" ? aStages : dStages;
          const tgtName = move.stat.target === "self" ? (prefix + atk.name) : (targetPrefix + def.name);
          const statNames = { atk: "ATTACK", def: "DEFENSE", spd: "SPEED", acc: "ACCURACY" };
          tgt[move.stat.stat] = Math.max(-6, Math.min(6, tgt[move.stat.stat] + move.stat.delta));
          msgs.push(tgtName + "'s " + (statNames[move.stat.stat] || "STAT") + (move.stat.delta > 0 ? " rose!" : " fell!"));
        }
        if (move.leech && def.hp > 0) {
          if (isPlayer) state.eLeech = true; else state.pLeech = true;
          msgs.push(targetPrefix + def.name + " was seeded!");
        }
        if (move.status && def.hp > 0 && !def.status && Math.random() < move.status.chance) {
          def.status = move.status.type;
          const stText = { PSN: "was poisoned!", PAR: "was paralyzed!", BRN: "was burned!" }[def.status];
          msgs.push(targetPrefix + def.name + " " + stText);
        }
        if (msgs.length) queueMessages(msgs, next);
        else next();
      };
      if (animOn) VFX.playMove(move.vfx, isPlayer, runMoveEffect);
      else { GameAudio.sfx("hit"); runMoveEffect(); }
    });
  }

  function endOfTurnChecks() {
    if (checkBattleEnd()) return;
    const msgs = [];
    const pm = pMon(), em = eMon();
    if (pm.status === "PSN" || pm.status === "BRN") {
      const d = Math.max(1, Math.floor(pm.maxHp / 16));
      pm.hp = Math.max(0, pm.hp - d);
      msgs.push(pm.name + (pm.status === "PSN" ? " is hurt by poison!" : " is hurt by its burn!"));
    }
    if (em.hp > 0 && (em.status === "PSN" || em.status === "BRN")) {
      const d = Math.max(1, Math.floor(em.maxHp / 16));
      em.hp = Math.max(0, em.hp - d);
      msgs.push("Enemy " + em.name + (em.status === "PSN" ? " is hurt by poison!" : " is hurt by its burn!"));
    }
    if (state.eLeech && em.hp > 0 && pm.hp > 0) {
      const d = Math.max(1, Math.floor(em.maxHp / 16));
      em.hp = Math.max(0, em.hp - d);
      pm.hp = Math.min(pm.maxHp, pm.hp + d);
      msgs.push("LEECH SEED saps Enemy " + em.name + "!");
    }
    if (msgs.length) {
      queueMessages(msgs, () => {
        if (!checkBattleEnd()) state.phase = "menu";
      });
    } else {
      state.phase = "menu";
    }
  }


  const HM_MOVE_IDS = ["cut", "fly", "surf", "strength", "flash"];
  function mvName(id) { return (GameData.MOVES[id] && GameData.MOVES[id].name) || String(id).toUpperCase(); }

  function processPendingLearn(done) {
    if (!state.pendingLearn || !state.pendingLearn.length) { done(); return; }
    const job = state.pendingLearn.shift();
    const mon = job.mon;
    const nm = mvName(job.moveId);
    if (mon.moves.some(m => m.id === job.moveId)) { processPendingLearn(done); return; }
    if (mon.moves.length < 4) {
      const mv = GameData.MOVES[job.moveId];
      mon.moves.push({ id: job.moveId, pp: mv.pp, maxPp: mv.pp });
      queueMessages([mon.name + " learned " + nm + "!"], () => processPendingLearn(done));
      return;
    }
    const askAbandon = () => {
      state.forgetAsk = "abandon";
      queueMessages(["Abandon learning " + nm + "?"], () => { state.phase = "forget_yesno"; state.forgetYes = 0; });
    };
    const askDelete = () => {
      state.forgetAsk = "delete";
      queueMessages(["Delete an older move to make room for " + nm + "?"], () => { state.phase = "forget_yesno"; state.forgetYes = 0; });
    };
    state.forget = { mon, moveId: job.moveId, idx: 0, msg: "", done, askDelete, askAbandon };
    queueMessages([mon.name + " is trying to learn " + nm + "!", "But, " + mon.name + " can't learn more than 4 moves!"], askDelete);
  }

  function battleForgetPick(slot) {
    const f = state.forget;
    const nm = mvName(f.moveId);
    if (slot < 0) {
      state.forget = null;
      f.askAbandon();
      state.forget = f;
      return;
    }
    const oldId = f.mon.moves[slot].id;
    if (HM_MOVE_IDS.includes(oldId)) {
      GameAudio.sfx("bump");
      f.msg = "HM moves can't be deleted!";
      return;
    }
    const mv = GameData.MOVES[f.moveId];
    f.mon.moves[slot] = { id: f.moveId, pp: mv.pp, maxPp: mv.pp };
    const done = f.done;
    state.forget = null;
    GameAudio.sfx("levelup");
    queueMessages(["1, 2 and... Poof!", f.mon.name + " forgot " + mvName(oldId) + "!", "And...", f.mon.name + " learned " + nm + "!"], () => processPendingLearn(done));
  }

  function checkBattleEnd() {
    const em = eMon(), pm = pMon();
    if (em.hp <= 0) {
      GameAudio.sfx("faint");
      const sp = GameData.SPECIES[em.id];
      const trainerBonus = state.kind === "trainer" ? 1.5 : 1;
      const expGain = Math.max(12, Math.floor((sp.baseExp * em.level * trainerBonus) / 7));
      const lines = [(state.kind === "wild" ? "Wild " : "Enemy ") + em.name + " fainted!"];
      lines.push(pm.name + " gained " + expGain + " EXP. Points!");
      if (state.enemyIdx + 1 >= state.enemyParty.length) {
        const b = state.biome || "grass";
        if (b === "champion" || b.startsWith("e4_") || b.startsWith("gym_")) playJingle("victory_gym");
        else if (state.kind === "trainer" || state.kind === "rival") playJingle("victory_trainer");
        else playJingle("victory_wild");
      }

      // Apply EXP & Level ups!
      pm.exp += expGain;
      while (pm.level < 50 && pm.exp >= GameData.expForLevel(pm.level + 1)) {
        pm.level++;
        GameData.recalcStats(pm, false);
        lines.push(pm.name + " grew to level " + pm.level + "!");
        playJingle("jingle_levelup");
        // Check new moves
        const psp = GameData.SPECIES[pm.id];
        for (const [lv, mId] of psp.learnset) {
          if (lv === pm.level && !pm.moves.some(m => m.id === mId)) {
            const mv = GameData.MOVES[mId];
            if (pm.moves.length < 4) {
              pm.moves.push({ id: mId, pp: mv.pp, maxPp: mv.pp });
              lines.push(pm.name + " learned " + mv.name + "!");
            } else {
              state.pendingLearn = state.pendingLearn || [];
              state.pendingLearn.push({ mon: pm, moveId: mId });
            }
          }
        }
        // Check evolution! Queue animated evolution sequence
        if (psp.evolve && pm.level >= psp.evolve.level) {
          const fromId = pm.id;
          const fromName = pm.name;
          const toId = psp.evolve.to;
          pm.id = toId;
          pm.name = GameData.SPECIES[toId].name;
          GameData.recalcStats(pm, false);
          state.game.markCaught(toId);
          state.pendingEvo = { fromId, fromName, toId, toName: pm.name };
        }
      }

      const afterExp = () => {
        if (state.enemyIdx + 1 < state.enemyParty.length) {
          state.enemyIdx++;
          state.eDispHp = eMon().hp;
          state.eStages = { atk: 0, def: 0, spd: 0, spc: 0, acc: 0 };
          state.eLeech = false;
          state.game.markSeen(eMon().id);
          queueMessages([state.trainer.name + " sent out " + eMon().name + "!"], () => {
            state.phase = "menu";
          });
        } else {
          const winLines = [];
          if (state.kind === "trainer") {
            winLines.push(state.game.playerName + " defeated " + state.trainer.name + "!");
            if (state.trainer.loseText) winLines.push(state.trainer.name + ": " + state.trainer.loseText);
            if (state.trainer.prize) {
              state.game.money += state.trainer.prize;
              winLines.push(state.game.playerName + " got ¥" + state.trainer.prize + " for winning!");
            }
          }
          if (winLines.length) queueMessages(winLines, () => finishBattle(true));
          else finishBattle(true);
        }
      };
      queueMessages(lines, () => {
        const continueAfterLearn = () => {
        if (state.pendingEvo) {
          const ev = state.pendingEvo;
          state.pendingEvo = null;
          state.evoAnim = { ...ev, t: 0, dur: 3.4, done: false };
          state.phase = "evo";
          state.afterEvo = afterExp;
          GameAudio.playMusic("evolution");
        } else {
          afterExp();
        }
        };
        processPendingLearn(continueAfterLearn);
      });
      return true;
    }

    if (pm.hp <= 0) {
      GameAudio.sfx("faint");
      const nextAlive = state.game.party.findIndex(m => m.hp > 0);
      if (nextAlive !== -1) {
        queueMessages([pm.name + " fainted!"], () => {
          state.playerIdx = nextAlive;
          state.pDispHp = pMon().hp;
          state.pStages = { atk: 0, def: 0, spd: 0, spc: 0, acc: 0 };
          state.pLeech = false;
          queueMessages(["Go! " + pMon().name + "!"], () => { state.phase = "menu"; });
        });
      } else {
        queueMessages([pm.name + " fainted!", state.game.playerName + " is out of useable POKéMON!", state.game.playerName + " blacked out!"], () => {
          finishBattle(false);
        });
      }
      return true;
    }
    return false;
  }

  function useBattleItem(itemId, next) {
    const item = GameData.ITEMS[itemId];
    const pm = pMon();
    if (item.kind === "ball") {
      if (state.kind !== "wild") {
        queueMessages(["The trainer blocked the BALL! Don't be a thief!"], () => { state.phase = "menu"; });
        return;
      }
      state.game.consumeItem(itemId);
      GameAudio.sfx("ball");
      const em = eMon();
      const sp = GameData.SPECIES[em.id];
      // Gen 1 inspired catch probability (generous & fun when weakened)
      const hpFactor = (3 * em.maxHp - 2 * em.hp) / (3 * em.maxHp);
      const statusBonus = em.status ? 1.4 : 1.0;
      const ballBonus = item.bonus || 1.0;
      const prob = Math.min(0.96, (sp.catchRate / 255) * hpFactor * statusBonus * ballBonus * 1.15);
      const caught = Math.random() < prob;
      const shakes = caught ? 3 : Math.min(2, Math.floor(Math.random() * 3));
      state.phase = "catch";
      state.ballAnim = { t: 0, shakes, doneShakes: 0, caught, next };
      return;
    }

    state.game.consumeItem(itemId);
    if (item.kind === "heal") {
      const before = pm.hp;
      pm.hp = Math.min(pm.maxHp, pm.hp + item.amount);
      GameAudio.sfx("heal");
      queueMessages([state.game.playerName + " used " + item.name + "!", pm.name + " recovered " + (pm.hp - before) + " HP!"], next);
    } else if (item.kind === "cure") {
      if (pm.status === item.status) {
        pm.status = null;
        GameAudio.sfx("heal");
        queueMessages([state.game.playerName + " used " + item.name + "!", pm.name + " was cured!"], next);
      } else {
        queueMessages([state.game.playerName + " used " + item.name + ", but it had no effect!"], next);
      }
    }
  }

  function finishBattle(won) {
    const cb = state.onEnd;
    state = null;
    VFX.clear();
    if (cb) cb(won);
  }

  function update(dt) {
    if (!state) return;
    VFX.updateBattle(dt);
    if (!state.showTrainerIntro && state.phase !== "evo") VFX.updateBattleStatus(dt, pMon(), eMon(), state.pLeech, state.eLeech);

    // Trainer portrait slide animation
    if (state.kind === "trainer") {
      const target = state.showTrainerIntro ? 0 : 1;
      state.trainerSlide += (target - state.trainerSlide) * Math.min(1, dt * 8);
    }

    // Evolution animation timer
    if (state.phase === "evo" && state.evoAnim) {
      state.evoAnim.t += dt;
      if (state.evoAnim.t >= state.evoAnim.dur && !state.evoAnim.done) {
        state.evoAnim.done = true;
        GameAudio.sfx("levelup");
      }
      return;
    }

    // Smooth HP bar interpolation
    const pm = pMon(), em = eMon();
    if (state.pDispHp > pm.hp) state.pDispHp = Math.max(pm.hp, state.pDispHp - dt * 45);
    else if (state.pDispHp < pm.hp) state.pDispHp = Math.min(pm.hp, state.pDispHp + dt * 45);
    if (state.eDispHp > em.hp) state.eDispHp = Math.max(em.hp, state.eDispHp - dt * 45);
    else if (state.eDispHp < em.hp) state.eDispHp = Math.min(em.hp, state.eDispHp + dt * 45);

    if (state.pLunge > 0) state.pLunge = Math.max(0, state.pLunge - dt * 5);
    if (state.eLunge > 0) state.eLunge = Math.max(0, state.eLunge - dt * 5);

    if (state.phase === "evo" && state.evoAnim) {
      if ((key === "KeyZ" || key === "Space" || key === "Enter") && state.evoAnim.t > 2.6) {
        GameAudio.sfx("confirm");
        const cb = state.afterEvo;
        state.evoAnim = null;
        state.afterEvo = null;
        GameAudio.playMusic(battleTrack());
        if (cb) cb();
      }
      return;
    }
    if (state.phase === "msg") {
      state.msgChars = Math.min(state.curMsg.length, state.msgChars + dt * (window.GameOptions.lyricText ? 36 : 65));
    }

    if (state.phase === "catch" && state.ballAnim) {
      const ba = state.ballAnim;
      ba.t += dt;
      if (ba.t > 0.65) state.eHidden = true;
      const shakeTime = ba.t - 0.85;
      if (shakeTime > 0) {
        const sCount = Math.floor(shakeTime / 0.55);
        if (sCount > ba.doneShakes && ba.doneShakes < ba.shakes) {
          ba.doneShakes++;
          GameAudio.sfx("shake");
        }
        if (shakeTime > (ba.shakes + 1) * 0.55) {
          const caught = ba.caught;
          const next = ba.next;
          state.ballAnim = null;
          if (caught) {
            playJingle("jingle_caught");
            const captured = eMon();
            state.game.markCaught(captured.id);
            const lines = ["Gotcha! " + captured.name + " was caught!"];
            if (state.game.party.length < 6) {
              state.game.party.push(captured);
            } else {
              state.game.pcBox.push(captured);
              lines.push(captured.name + " was transferred to BILL's PC!");
            }
            queueMessages(lines, () => finishBattle(true));
          } else {
            state.eHidden = false;
            queueMessages(["Oh no! The POKéMON broke free!"], next);
          }
        }
      }
    }
  }

  function handleKey(key) {
    if (!state) return;
    if (state.phase === "anim" || state.phase === "catch") return;

    const isA = key === "KeyZ" || key === "Space" || key === "Enter";
    const isB = key === "KeyX" || key === "Escape" || key === "Backspace";

    if (state.phase === "msg") {
      if (isA || isB) {
        if (state.msgChars < state.curMsg.length) {
          state.msgChars = state.curMsg.length;
        } else {
          GameAudio.sfx("blip");
          nextMessage();
        }
      }
      return;
    }

    if (state.phase === "forget_yesno") {
      const f = state.forget;
      if (key === "ArrowUp" || key === "ArrowDown" || key === "KeyW" || key === "KeyS") { state.forgetYes = 1 - state.forgetYes; GameAudio.sfx("blip"); return; }
      if (isB) {
        GameAudio.sfx("cancel");
        if (state.forgetAsk === "delete") f.askAbandon();
        else f.askDelete();
        return;
      }
      if (isA) {
        GameAudio.sfx("confirm");
        const yes = state.forgetYes === 0;
        if (state.forgetAsk === "delete") {
          if (yes) { state.phase = "forget_pick"; f.idx = 0; f.msg = ""; }
          else f.askAbandon();
        } else {
          if (yes) {
            const mon = f.mon, done = f.done;
            state.forget = null;
            queueMessages([mon.name + " did not learn " + mvName(f.moveId) + "!"], () => processPendingLearn(done));
          } else f.askDelete();
        }
      }
      return;
    }
    if (state.phase === "forget_pick") {
      const f = state.forget;
      const n = f.mon.moves.length;
      if (key === "ArrowUp" || key === "KeyW") { f.idx = (f.idx + n - 1) % n; f.msg = ""; GameAudio.sfx("blip"); }
      else if (key === "ArrowDown" || key === "KeyS") { f.idx = (f.idx + 1) % n; f.msg = ""; GameAudio.sfx("blip"); }
      else if (isA) battleForgetPick(f.idx);
      else if (isB) { GameAudio.sfx("cancel"); battleForgetPick(-1); }
      return;
    }

    if (state.phase === "menu") {
      if (key === "ArrowRight" || key === "KeyD") { state.menuIdx = state.menuIdx ^ 1; GameAudio.sfx("blip"); }
      if (key === "ArrowLeft"  || key === "KeyA") { state.menuIdx = state.menuIdx ^ 1; GameAudio.sfx("blip"); }
      if (key === "ArrowDown"  || key === "KeyS") { state.menuIdx = state.menuIdx ^ 2; GameAudio.sfx("blip"); }
      if (key === "ArrowUp"    || key === "KeyW") { state.menuIdx = state.menuIdx ^ 2; GameAudio.sfx("blip"); }
      if (isA) {
        GameAudio.sfx("confirm");
        if (state.menuIdx === 0) { state.phase = "moves"; state.moveIdx = 0; }
        else if (state.menuIdx === 1) { state.phase = "bag"; state.bagIdx = 0; }
        else if (state.menuIdx === 2) { state.phase = "party"; state.partyIdx = 0; }
        else if (state.menuIdx === 3) {
          if (state.kind === "trainer") {
            queueMessages(["No! There's no running from a trainer battle!"], () => { state.phase = "menu"; });
          } else {
            queueMessages(["Got away safely!"], () => finishBattle(true));
          }
        }
      }
      return;
    }

    if (state.phase === "moves") {
      const moves = pMon().moves;
      if (key === "ArrowUp" || key === "KeyW") { state.moveIdx = (state.moveIdx + moves.length - 1) % moves.length; GameAudio.sfx("blip"); }
      if (key === "ArrowDown" || key === "KeyS") { state.moveIdx = (state.moveIdx + 1) % moves.length; GameAudio.sfx("blip"); }
      if (isB) { GameAudio.sfx("cancel"); state.phase = "menu"; return; }
      if (isA) {
        const slot = moves[state.moveIdx];
        if (slot.pp <= 0) { GameAudio.sfx("bump"); return; }
        GameAudio.sfx("confirm");
        executeTurn({ type: "move", slot });
      }
      return;
    }

    if (state.phase === "bag") {
      const usable = state.game.getBagList().filter(e => ["ball", "heal", "cure"].includes(GameData.ITEMS[e.id].kind));
      if (isB || usable.length === 0) { GameAudio.sfx("cancel"); state.phase = "menu"; return; }
      if (key === "ArrowUp" || key === "KeyW") { state.bagIdx = (state.bagIdx + usable.length - 1) % usable.length; GameAudio.sfx("blip"); }
      if (key === "ArrowDown" || key === "KeyS") { state.bagIdx = (state.bagIdx + 1) % usable.length; GameAudio.sfx("blip"); }
      if (isA) {
        GameAudio.sfx("confirm");
        executeTurn({ type: "item", itemId: usable[state.bagIdx].id });
      }
      return;
    }

    if (state.phase === "party") {
      const party = state.game.party;
      if (isB) { GameAudio.sfx("cancel"); state.phase = "menu"; return; }
      if (key === "ArrowUp" || key === "KeyW") { state.partyIdx = (state.partyIdx + party.length - 1) % party.length; GameAudio.sfx("blip"); }
      if (key === "ArrowDown" || key === "KeyS") { state.partyIdx = (state.partyIdx + 1) % party.length; GameAudio.sfx("blip"); }
      if (isA) {
        if (state.partyIdx === state.playerIdx || party[state.partyIdx].hp <= 0) {
          GameAudio.sfx("bump"); return;
        }
        GameAudio.sfx("confirm");
        executeTurn({ type: "switch", idx: state.partyIdx });
      }
    }
  }

  // Every background a battle can have, for the sprite browser.
  const SCENES = ["grass", "indoor", "forest", "cave", "water", "tower", "building",
    "gym_rock", "gym_water", "gym_electric", "gym_grass", "gym_poison", "gym_psychic", "gym_fire", "gym_ground",
    "e4_ice", "e4_fight", "e4_ghost", "e4_dragon", "champion"];

  function drawBackground(ctx, biome, time) {
    const t = time || 0;
    // Helper: dithered horizontal band transition
    const ditherRow = (y, col) => {
      ctx.fillStyle = col;
      for (let x = 0; x < 320; x += 4) ctx.fillRect(x + ((y & 1) ? 2 : 0), y, 2, 1);
    };

    if (biome === "forest") {
      // Deep Viridian Forest clearing with layered canopy, trunks, dappled sunbeams & ferns
      ctx.fillStyle = "#122e1d"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#1a4229"; ctx.fillRect(0, 32, 320, 72);
      ctx.fillStyle = "#265c36"; ctx.fillRect(0, 92, 320, 82);
      ctx.fillStyle = "#347544"; ctx.fillRect(0, 108, 320, 66);
      // Distant tree trunks
      for (const tx of [12, 54, 104, 168, 224, 276, 304]) {
        ctx.fillStyle = "#2b1f18"; ctx.fillRect(tx, 14, 10, 84);
        ctx.fillStyle = "#453224"; ctx.fillRect(tx + 2, 14, 3, 84);
      }
      // Layered pixel canopy foliage
      for (let x = -8; x < 328; x += 22) {
        const cy = 18 + ((x * 7) % 14);
        ctx.fillStyle = "#163822"; ctx.fillRect(x, 0, 26, cy + 12);
        ctx.fillStyle = "#245934"; ctx.fillRect(x + 2, cy, 20, 12);
        ctx.fillStyle = "#3a8048"; ctx.fillRect(x + 5, cy + 2, 12, 5);
      }
      // Animated dappled sunbeams
      const sway = Math.round(Math.sin(t * 0.7) * 3);
      ctx.fillStyle = "rgba(255,248,184,0.08)";
      for (const bx of [48, 138, 222]) {
        for (let y = 0; y < 168; y += 4) ctx.fillRect(bx + sway + Math.floor(y * 0.12), y, 22, 4);
      }
      // Forest floor tufts
      ctx.fillStyle = "#1d4a2b";
      for (let i = 0; i < 18; i++) ctx.fillRect((i * 37 + 11) % 312, 106 + ((i * 19) % 58), 5, 2);
    } else if (biome === "cave") {
      // Cavern with rocky strata, ceiling stalactites, glowing mineral flecks & pebbled ground
      ctx.fillStyle = "#1b1824"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#2c2638"; ctx.fillRect(0, 36, 320, 68);
      ctx.fillStyle = "#3f374d"; ctx.fillRect(0, 90, 320, 84);
      ctx.fillStyle = "#524961"; ctx.fillRect(0, 104, 320, 70);
      // Stalactites along ceiling
      for (let x = 0; x < 320; x += 16) {
        const h = 14 + ((x * 13) % 24);
        ctx.fillStyle = "#12101a"; ctx.fillRect(x, 0, 14, h);
        ctx.fillStyle = "#2b2538"; ctx.fillRect(x + 2, 0, 6, h - 3);
        ctx.fillStyle = "#463e59"; ctx.fillRect(x + 3, 0, 2, h - 6);
      }
      // Background rocky crags & mineral crystals
      for (const [rx, rw, rh] of [[18,36,42],[92,28,34],[248,44,48]]) {
        ctx.fillStyle = "#241f30"; ctx.fillRect(rx, 94 - rh, rw, rh);
        ctx.fillStyle = "#383147"; ctx.fillRect(rx + 4, 94 - rh + 4, rw - 12, rh - 6);
      }
      // Glowing mineral crystals & occasional water drip!
      const glow = 0.5 + 0.5 * Math.sin(t * 2.5);
      ctx.fillStyle = glow > 0.5 ? "#7ce0ff" : "#4ea8d4";
      for (const [cx, cy] of [[34,64],[144,48],[266,58],[288,76]]) ctx.fillRect(cx, cy, 3, 3);
      const dripY = Math.floor((t * 46) % 108);
      ctx.fillStyle = "#8cd8ff"; ctx.fillRect(114, 24 + dripY, 2, 4);
      // Pebbles
      ctx.fillStyle = "#352e42";
      for (let i = 0; i < 16; i++) ctx.fillRect((i * 41 + 9) % 310, 108 + ((i * 23) % 56), 4, 2);
    } else if (biome === "water") {
      // Sunlit Kanto Ocean with horizon islands, shimmering animated wave crests & sea foam
      ctx.fillStyle = "#4da6e8"; ctx.fillRect(0, 0, 320, 52);
      ctx.fillStyle = "#7cc6f7"; ctx.fillRect(0, 42, 320, 30);
      ctx.fillStyle = "#c4ebff"; ctx.fillRect(0, 68, 320, 16);
      // Fluffy clouds
      ctx.fillStyle = "#ffffff";
      const cx = Math.floor((t * 4) % 360) - 40;
      ctx.fillRect((cx + 320) % 340 - 20, 16, 40, 8); ctx.fillRect((cx + 328) % 340 - 20, 11, 22, 5);
      ctx.fillRect((cx + 180) % 340 - 20, 26, 34, 7);
      // Distant island silhouette
      ctx.fillStyle = "#488c78"; ctx.fillRect(22, 74, 48, 10); ctx.fillRect(32, 68, 28, 6);
      // Deep ocean & animated wave ripples
      ctx.fillStyle = "#226db5"; ctx.fillRect(0, 82, 320, 92);
      ctx.fillStyle = "#2e84d4"; ctx.fillRect(0, 98, 320, 76);
      ctx.fillStyle = "#8cd8ff";
      for (let row = 0; row < 6; row++) {
        const wy = 90 + row * 13;
        const shift = Math.round(Math.sin(t * 2 + row) * 6);
        for (let wx = 12; wx < 310; wx += 44) {
          ctx.fillRect(wx + shift + (row % 2) * 18, wy, 14, 2);
        }
      }
    } else if (biome === "tower") {
      // Lavender Pokémon Tower: eerie indigo mist, stone pillars, floating ghostly wisps
      ctx.fillStyle = "#191329"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#261d3d"; ctx.fillRect(0, 48, 320, 64);
      ctx.fillStyle = "#362b52"; ctx.fillRect(0, 98, 320, 76);
      for (const px of [24, 150, 274]) {
        ctx.fillStyle = "#1f1833"; ctx.fillRect(px, 0, 20, 104);
        ctx.fillStyle = "#3c3159"; ctx.fillRect(px + 3, 0, 5, 104);
      }
      // Drifting eerie fog band & wisps
      const fogX = Math.floor((t * 10) % 320);
      ctx.fillStyle = "rgba(180,150,240,0.10)";
      ctx.fillRect(0, 86, 320, 18);
      ctx.fillRect((fogX) % 320 - 60, 78, 110, 12);
      for (let i = 0; i < 5; i++) {
        const wx = (i * 68 + Math.round(Math.sin(t * 1.5 + i) * 10) + 20) % 310;
        const wy = 28 + i * 11 + Math.round(Math.cos(t * 2 + i) * 4);
        ctx.fillStyle = "#c8a2ff"; ctx.fillRect(wx, wy, 3, 3);
      }
    } else if (biome.startsWith("gym_")) {
      // Distinct per-Gym themed arenas with brick walls, pillars, wall banners & tiled floors!
      const GYM_THEMES = {
        gym_rock:     { wall: "#4a4640", mid: "#666057", floor: "#8c8475", pillar: "#38342f", hi: "#a89f8e", accent: "#c49a52" },
        gym_water:    { wall: "#1d4f7a", mid: "#2a74ad", floor: "#4ca3db", pillar: "#163b5c", hi: "#8cd8ff", accent: "#38d9f0" },
        gym_electric: { wall: "#38362a", mid: "#545036", floor: "#787148", pillar: "#26241c", hi: "#d9c252", accent: "#ffe042" },
        gym_grass:    { wall: "#234f34", mid: "#347548", floor: "#529e62", pillar: "#193b26", hi: "#8ad991", accent: "#ff7a98" },
        gym_poison:   { wall: "#3b234d", mid: "#573473", floor: "#724b91", pillar: "#291738", hi: "#b380d9", accent: "#d94ca8" },
        gym_psychic:  { wall: "#4a2442", mid: "#733868", floor: "#99528a", pillar: "#33172e", hi: "#e894d8", accent: "#ffe066" },
        gym_fire:     { wall: "#52211d", mid: "#7d3228", floor: "#a84a36", pillar: "#3b1512", hi: "#f08454", accent: "#ffd94a" },
        gym_ground:   { wall: "#4a3828", mid: "#6e543a", floor: "#947452", pillar: "#36281c", hi: "#c4a378", accent: "#45b058" },
      };
      const th = GYM_THEMES[biome] || GYM_THEMES.gym_rock;
      ctx.fillStyle = th.wall; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = th.mid; ctx.fillRect(0, 52, 320, 52);
      ctx.fillStyle = th.floor; ctx.fillRect(0, 100, 320, 74);
      // Subtle floor tile grid
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      for (let fy = 108; fy < 174; fy += 16) ctx.fillRect(0, fy, 320, 1);
      for (let fx = 0; fx < 320; fx += 32) ctx.fillRect(fx, 100, 1, 74);
      // Architectural pillars with highlights & wall banners
      for (const px of [18, 276]) {
        ctx.fillStyle = th.pillar; ctx.fillRect(px, 0, 26, 104);
        ctx.fillStyle = th.hi; ctx.fillRect(px + 4, 0, 5, 104);
        ctx.fillStyle = th.accent; ctx.fillRect(px + 2, 14, 22, 4); ctx.fillRect(px + 2, 92, 22, 4);
      }
      // Center gym crest banner
      ctx.fillStyle = th.pillar; ctx.fillRect(142, 8, 36, 44);
      ctx.fillStyle = th.accent; ctx.fillRect(146, 12, 28, 34);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(156, 22, 8, 8);
      // Water gym shimmer or Fire gym torch glow
      if (biome === "gym_water") {
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        const sh = Math.round(Math.sin(t * 2.5) * 6);
        for (let wx = 40; wx < 280; wx += 48) ctx.fillRect(wx + sh, 118, 18, 2);
      } else if (biome === "gym_fire") {
        const fl = Math.floor(t * 8) % 2;
        for (const tx of [68, 248]) {
          ctx.fillStyle = "#ff6e2b"; ctx.fillRect(tx, 34 - fl, 6, 8 + fl);
          ctx.fillStyle = "#ffe066"; ctx.fillRect(tx + 1, 36, 4, 4);
        }
      }
    } else if (biome === "e4_ice") {
      // Lorelei's Frost Chamber
      ctx.fillStyle = "#1d3b5c"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#346a9c"; ctx.fillRect(0, 44, 320, 62);
      ctx.fillStyle = "#8cd2f5"; ctx.fillRect(0, 98, 320, 76);
      ctx.fillStyle = "#c4eeff"; ctx.fillRect(0, 102, 320, 6);
      for (const px of [20, 274]) {
        ctx.fillStyle = "#529cd4"; ctx.fillRect(px, 0, 26, 104);
        ctx.fillStyle = "#d9f6ff"; ctx.fillRect(px + 4, 0, 6, 104);
      }
      // Drifting snowflakes
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 12; i++) {
        const sx = (i * 29 + Math.floor(t * 14)) % 320;
        const sy = (i * 19 + Math.floor(t * 22)) % 150;
        ctx.fillRect(sx, sy, 2, 2);
      }
    } else if (biome === "e4_fight") {
      // Bruno's Volcanic Rock Chamber
      ctx.fillStyle = "#2b1917"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#4d2b24"; ctx.fillRect(0, 48, 320, 58);
      ctx.fillStyle = "#6e463a"; ctx.fillRect(0, 98, 320, 76);
      const glow = Math.floor(t * 4) % 2 ? "#ff6e2b" : "#ff943b";
      ctx.fillStyle = glow; ctx.fillRect(0, 94, 320, 4);
      for (const px of [24, 272]) { ctx.fillStyle = "#3b231e"; ctx.fillRect(px, 0, 24, 102); ctx.fillStyle = "#8c5c4d"; ctx.fillRect(px + 3, 0, 5, 102); }
    } else if (biome === "e4_ghost") {
      // Agatha's Spectral Chamber
      ctx.fillStyle = "#160f24"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#2b1d45"; ctx.fillRect(0, 44, 320, 62);
      ctx.fillStyle = "#3f2e63"; ctx.fillRect(0, 98, 320, 76);
      for (const px of [22, 274]) { ctx.fillStyle = "#1f1433"; ctx.fillRect(px, 0, 24, 104); ctx.fillStyle = "#6e52a3"; ctx.fillRect(px + 4, 0, 4, 104); }
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = "#c98cff";
        ctx.fillRect((i * 53 + Math.round(Math.sin(t * 2 + i) * 12) + 20) % 310, 24 + i * 12, 3, 3);
      }
    } else if (biome === "e4_dragon") {
      // Lance's Crimson & Gold Dragon Hall
      ctx.fillStyle = "#36121a"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#5c1f2b"; ctx.fillRect(0, 46, 320, 58);
      ctx.fillStyle = "#822d3a"; ctx.fillRect(0, 98, 320, 76);
      ctx.fillStyle = "#e8be38"; ctx.fillRect(0, 96, 320, 3);
      for (const px of [20, 274]) {
        ctx.fillStyle = "#260c12"; ctx.fillRect(px, 0, 26, 104);
        ctx.fillStyle = "#e8be38"; ctx.fillRect(px + 2, 16, 22, 3); ctx.fillRect(px + 2, 86, 22, 3);
        ctx.fillStyle = "#9e3c4c"; ctx.fillRect(px + 5, 0, 5, 104);
      }
    } else if (biome === "champion") {
      // Indigo Plateau Champion Chamber: Royal Navy & Gold with Spotlight Beams!
      ctx.fillStyle = "#121a36"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#1e2e5c"; ctx.fillRect(0, 44, 320, 60);
      ctx.fillStyle = "#2b4280"; ctx.fillRect(0, 98, 320, 76);
      // Checkered marble floor
      ctx.fillStyle = "#3a569e";
      for (let fy = 102; fy < 174; fy += 16) for (let fx = ((fy / 16) & 1) * 24; fx < 320; fx += 48) ctx.fillRect(fx, fy, 24, 16);
      // Golden trim & pillars
      ctx.fillStyle = "#ffd94a"; ctx.fillRect(0, 97, 320, 3);
      for (const px of [18, 276]) {
        ctx.fillStyle = "#151f40"; ctx.fillRect(px, 0, 26, 104);
        ctx.fillStyle = "#ffd94a"; ctx.fillRect(px + 2, 12, 22, 4); ctx.fillRect(px + 2, 90, 22, 4);
      }
      // Spotlight beams
      ctx.fillStyle = "rgba(255,244,184,0.09)";
      ctx.fillRect(72, 0, 48, 174); ctx.fillRect(202, 0, 48, 174);
    } else if (biome === "building" || biome === "lab") {
      // Clean Interior / Lab / Silph Co. / S.S. Anne
      ctx.fillStyle = "#a3b8d4"; ctx.fillRect(0, 0, 320, 174);
      ctx.fillStyle = "#c4d4eb"; ctx.fillRect(0, 56, 320, 48);
      ctx.fillStyle = "#e3eaf5"; ctx.fillRect(0, 98, 320, 76);
      // Wall paneling & windows
      ctx.fillStyle = "#7a91b3"; ctx.fillRect(0, 96, 320, 3);
      for (const wx of [34, 134, 234]) {
        ctx.fillStyle = "#5c7499"; ctx.fillRect(wx, 14, 52, 34);
        ctx.fillStyle = "#9cd4fa"; ctx.fillRect(wx + 3, 17, 46, 28);
        ctx.fillStyle = "#d9f2ff"; ctx.fillRect(wx + 6, 20, 12, 20);
      }
      ctx.fillStyle = "rgba(40,60,90,0.08)";
      for (let fx = 0; fx < 320; fx += 32) ctx.fillRect(fx, 100, 1, 74);
    } else {
      // Sunny Kanto Sky, Drifting Pixel Clouds, Rolling Mountains, Distant Trees & Wildflower Meadow!
      ctx.fillStyle = "#4fa4eb"; ctx.fillRect(0, 0, 320, 47);
      // Smooth 4-row pixel dither from deep sky blue into the horizon haze
      ctx.fillStyle = "#78bdf5";
      for (let dx = 0; dx < 320; dx += 8) ctx.fillRect(dx, 44, 2, 1);
      for (let dx = 0; dx < 320; dx += 4) ctx.fillRect(dx + 2, 45, 2, 1);
      for (let dx = 0; dx < 320; dx += 8) ctx.fillRect(dx, 46, 6, 1);
      ctx.fillRect(0, 47, 320, 26);
      ctx.fillStyle = "#bde4ff"; ctx.fillRect(0, 70, 320, 22);
      // Drifting fluffy pixel clouds
      const drift = Math.floor((t * 3.5) % 360);
      const drawCloud = (bx, by, w) => {
        const cx = ((bx + drift) % 360) - 40;
        ctx.fillStyle = "#dceeff"; ctx.fillRect(cx + 2, by + 6, w - 4, 4);
        ctx.fillStyle = "#ffffff"; ctx.fillRect(cx, by + 2, w, 6);
        ctx.fillRect(cx + 6, by - 3, w - 14, 5);
      };
      drawCloud(28, 16, 42); drawCloud(186, 24, 50); drawCloud(284, 12, 34);
      // Distant Kanto mountain ridge
      ctx.fillStyle = "#629c82";
      for (let x = 0; x < 320; x += 6) {
        const h = 10 + Math.round(Math.sin(x * 0.025) * 8 + Math.cos(x * 0.06) * 5);
        ctx.fillRect(x, 88 - h, 6, h);
      }
      // Distant tree line & rolling hills
      ctx.fillStyle = "#3f8c44"; ctx.fillRect(0, 84, 320, 18);
      for (let x = 0; x < 320; x += 14) {
        ctx.fillStyle = "#2d7035"; ctx.fillRect(x, 78 + ((x * 5) % 6), 12, 10);
      }
      ctx.fillStyle = "#5cb852"; ctx.fillRect(0, 98, 320, 24);
      ctx.fillStyle = "#72cf5d"; ctx.fillRect(0, 114, 320, 60);
      // Grass blades & subtle wildflowers
      ctx.fillStyle = "#489e42";
      for (let i = 0; i < 20; i++) ctx.fillRect((i * 31 + 7) % 312, 104 + ((i * 17) % 62), 4, 2);
      ctx.fillStyle = "#fff280"; ctx.fillRect(26, 120, 2, 2); ctx.fillRect(284, 110, 2, 2);
      ctx.fillStyle = "#ff85a2"; ctx.fillRect(164, 114, 2, 2);
    }

    // Crisp multi-tone shaded battle pads matching each environment!
    const PAD_COLS = {
      forest:       ["#194225", "#3d8549", "#5ca864"],
      cave:         ["#2c2638", "#615773", "#7e7394"],
      water:        ["#1a548c", "#52a8e0", "#9ee0ff"],
      tower:        ["#221938", "#503f78", "#735ea3"],
      building:     ["#7e94b5", "#c2d2e8", "#eef4fc"],
      lab:          ["#7e94b5", "#c2d2e8", "#eef4fc"],
      e4_ice:       ["#2a6291", "#a3e0ff", "#e0f7ff"],
      e4_fight:     ["#3b231e", "#8c5c4d", "#b5816e"],
      e4_ghost:     ["#22153b", "#5c448c", "#866bbf"],
      e4_dragon:    ["#471620", "#a63d4e", "#d46a7a"],
      champion:     ["#1a2b59", "#4f72c4", "#89abfa"],
      gym_water:    ["#164b75", "#5cb8eb", "#a8e4ff"],
      gym_fire:     ["#521f18", "#bf5e43", "#eb906c"],
      gym_electric: ["#383422", "#8f854d", "#c2b66e"],
      gym_grass:    ["#1e4d2c", "#52a65f", "#86d48d"],
      gym_poison:   ["#301b42", "#784f99", "#a97acc"],
      gym_psychic:  ["#421c3b", "#a65996", "#d988c8"],
      gym_ground:   ["#423121", "#a6845e", "#cfb08a"],
    };
    const [cDark, cBase, cHi] = PAD_COLS[biome] || (biome.startsWith("gym_") ? ["#47423b", "#968e80", "#b8b0a0"] : ["#3b7d36", "#87d667", "#b0ed8c"]);
    const drawPad = (cx, cy, rx, ry) => {
      for (let dy = -ry; dy <= ry; dy++) {
        const w = Math.round(rx * Math.sqrt(1 - (dy * dy) / (ry * ry + 0.1)));
        ctx.fillStyle = cDark;
        ctx.fillRect(cx - w, cy + dy + 2, w * 2, 1);
        ctx.fillStyle = cBase;
        ctx.fillRect(cx - w + 2, cy + dy, Math.max(0, w * 2 - 4), 1);
        if (dy < 0 && w > 8) {
          ctx.fillStyle = cHi;
          ctx.fillRect(cx - w + 6, cy + dy, Math.max(0, w * 2 - 14), 1);
        }
      }
    };
    drawPad(230, 86, 56, 14);
    drawPad(84, 152, 66, 16);
  }

  function drawEvolutionOverlay(ctx, time) {
    const ev = state.evoAnim;
    const p = Math.min(1, ev.t / ev.dur);
    // Deep starry indigo backdrop
    ctx.fillStyle = "#0e1429"; ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = "#182347"; ctx.fillRect(0, 24, 320, 146);
    // Rising pixel light motes
    for (let i = 0; i < 24; i++) {
      const mx = (i * 43 + 17) % 316;
      const my = 170 - Math.floor(((ev.t * (28 + (i % 4) * 12) + i * 23) % 166));
      ctx.fillStyle = i % 3 === 0 ? "#ffe066" : "#8ce0ff";
      ctx.fillRect(mx, my, 2, 2);
    }
    // Radiant platform circle
    const pulse = Math.round(Math.sin(time * 8) * 3);
    for (let dy = -12; dy <= 12; dy++) {
      const w = Math.round((44 + pulse) * Math.sqrt(1 - (dy * dy) / 148));
      ctx.fillStyle = "rgba(120,210,255,0.28)";
      ctx.fillRect(160 - w, 132 + dy, w * 2, 1);
    }

    // Accelerating crossfade between pre-evo and evolved sprite!
    let showNew = p >= 0.78;
    let whiteFlash = false;
    if (p > 0.15 && p < 0.78) {
      const freq = 3 + (p - 0.15) * 24;
      const wave = Math.sin(ev.t * freq * Math.PI);
      showNew = wave > 0;
      whiteFlash = Math.abs(wave) > 0.55;
    }
    const spr = PokemonArt.getBattleSprite(showNew ? ev.toId : ev.fromId, false, time);
    ctx.drawImage(spr, 120, 48, 80, 80);
    if (whiteFlash) {
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.fillRect(120, 48, 80, 80);
    }
    // Climax starburst flash!
    if (p > 0.72 && p < 0.88) {
      const a = 1 - Math.abs(p - 0.80) / 0.08;
      ctx.fillStyle = "rgba(255,255,240," + Math.max(0, Math.min(0.92, a)).toFixed(2) + ")";
      ctx.fillRect(0, 0, 320, 174);
    }
    // Celebration sparkles after climax
    if (p >= 0.82) {
      for (let i = 0; i < 8; i++) {
        const ang = time * 2.4 + i * (Math.PI / 4);
        const rad = 42 + Math.sin(time * 5 + i) * 6;
        ctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#ffffff";
        ctx.fillRect(Math.round(160 + Math.cos(ang) * rad), Math.round(88 + Math.sin(ang) * rad * 0.75), 3, 3);
      }
    }

    // Bottom dialog box
    ctx.fillStyle = "#0e121f"; ctx.fillRect(0, 170, 320, 70);
    const msg = p < 0.80
      ? ("What? " + ev.fromName + " is evolving!")
      : ("Congratulations! Your " + ev.fromName + " evolved into " + ev.toName + "!");
    if (window.GameOptions.lyricText) {
      const since = p < 0.80 ? ev.t : ev.t - ev.dur * 0.80; // seconds since this message began
      LyricText.show(msg, Math.min(msg.length, since * 36), { x: 8, y: 173, w: 304, h: 63 }, ev.t > 2.6);
      return;
    }
    Pixel.drawBox(ctx, 4, 172, 312, 64, { bg: "#1c2336", borderOuter: "#0e121f", borderMid: "#526b96", borderLight: "#9ab3db", accent: "#ffe066" });
    Pixel.wrapText(msg, 46).slice(0, 3).forEach((ln, i) => {
      Pixel.drawText(ctx, ln, 16, 184 + i * 14, "#f5f7ff", 1, "#0d111c");
    });
    if (ev.t > 2.6 && Math.floor(time * 4) % 2 === 0) {
      Pixel.drawText(ctx, ">", 296, 218, "#ffe066", 1);
    }
  }

  function draw(ctx, time) {
    if (!state) return;
    if (state.phase === "evo" && state.evoAnim) {
      drawEvolutionOverlay(ctx, time);
      return;
    }

    const [sx, sy] = VFX.getShakeOffset();
    ctx.save();
    ctx.translate(sx, sy);

    const scene = Art.scene(state.biome);
    if (scene) ctx.drawImage(scene, 0, 0);
    else drawBackground(ctx, state.biome, time);

    const pm = pMon(), em = eMon();
    // Subtle idle breathing bob + gentle horizontal sway
    const bobP = Math.round(Math.sin(time * 3.6) * 1.6);
    const bobE = Math.round(Math.sin(time * 4.1 + 1.1) * 1.6);

    // Trainer Portrait slide-in during trainer battle intro!
    if (state.kind === "trainer" && state.trainerPortrait && state.trainerSlide < 0.98) {
      const pImg = Sprites.getPortrait(state.trainerPortrait);
      const tx = Math.round(198 + state.trainerSlide * 140);
      ctx.drawImage(pImg, tx, 14, 68, 80);
    }

    // Enemy Pokémon (shown once trainer slides off, or immediately in wild battles)
    const showEnemyMon = !state.eHidden && em.hp > 0 && !(state.kind === "trainer" && state.trainerSlide < 0.55);
    if (showEnemyMon) {
      const eSpr = PokemonArt.getBattleSprite(em.id, false, time);
      const ex = 190 - Math.round(state.eLunge * 14);
      const ey = 16 + bobE + Math.round(state.eLunge * 8);
      ctx.drawImage(eSpr, ex, ey, 80, 80);
    }

    // Poké Ball catching animation
    if (state.ballAnim) {
      const ba = state.ballAnim;
      let bx = 222, by = 68, frame = 0;
      if (ba.t < 0.65) {
        const p = ba.t / 0.65;
        bx = Math.round(80 + (222 - 80) * p);
        by = Math.round(130 + (62 - 130) * p - Math.sin(p * Math.PI) * 56);
      } else {
        const st = ba.t - 0.85;
        if (st > 0) {
          const ph = (st % 0.55) / 0.55;
          frame = ph < 0.25 ? 1 : ph < 0.5 ? 2 : 0;
          if (ba.caught && ba.doneShakes >= 3) frame = 3;
        }
      }
      ctx.drawImage(PokemonArt.getPokeball(frame), bx, by, 16, 16);
    }

    // Player Pokémon (2x crisp integer scale = 80x80)
    if (pm.hp > 0) {
      const pSpr = PokemonArt.getBattleSprite(pm.id, true, time);
      const px = 44 + Math.round(state.pLunge * 14);
      const py = 82 + bobP - Math.round(state.pLunge * 8);
      ctx.drawImage(pSpr, px, py, 80, 80);
    }

    // Battle VFX layer
    VFX.drawBattle(ctx);

    // Enemy HUD Box (top-left — hidden while opposing trainer intro portrait is still on platform)
    if (showEnemyMon || state.ballAnim) {
      Pixel.drawBox(ctx, 8, 8, 146, 40, { bg: "#f7f5eb", accent: "#d95b5b" });
      Pixel.drawText(ctx, em.name, 16, 14, "#1e2438", 1);
      Pixel.drawText(ctx, "Lv" + em.level, 114, 14, "#1e2438", 1);
      if (em.status) Pixel.drawStatusPill(ctx, em.status, 86, 12);
      Pixel.drawText(ctx, "HP", 16, 26, "#d95b5b", 1);
      Pixel.drawHpBar(ctx, 32, 27, 110, state.eDispHp / em.maxHp);
      if (state.kind === "trainer") {
        for (let i = 0; i < state.enemyParty.length; i++) {
          Pixel.drawMiniPokeball(ctx, 16 + i * 9, 36, state.enemyParty[i].hp > 0);
        }
      }
    }

    // Player HUD Box (mid-right)
    Pixel.drawBox(ctx, 164, 112, 148, 54, { bg: "#f7f5eb", accent: "#3b7dd8" });
    Pixel.drawText(ctx, pm.name, 172, 118, "#1e2438", 1);
    Pixel.drawText(ctx, "Lv" + pm.level, 274, 118, "#1e2438", 1);
    if (pm.status) Pixel.drawStatusPill(ctx, pm.status, 246, 116);
    Pixel.drawText(ctx, "HP", 172, 130, "#d95b5b", 1);
    Pixel.drawHpBar(ctx, 188, 131, 114, state.pDispHp / pm.maxHp);
    Pixel.drawText(ctx, Math.ceil(state.pDispHp) + "/" + pm.maxHp, 248, 140, "#1e2438", 1);

    // Beveled EXP bar
    const curLvExp = GameData.expForLevel(pm.level);
    const nextLvExp = GameData.expForLevel(pm.level + 1);
    const expRatio = Math.max(0, Math.min(1, (pm.exp - curLvExp) / Math.max(1, nextLvExp - curLvExp)));
    Pixel.drawExpBar(ctx, 192, 154, 110, expRatio);
    Pixel.drawText(ctx, "EXP", 170, 152, "#3b7dd8", 1);

    ctx.restore();

    // Animated menu cursor bounce
    const curDx = Math.round(Math.sin(time * 8) * 1.5);

    // Bottom Battle Dialog / Command Bar (y = 170..240)
    ctx.fillStyle = "#0e121f"; ctx.fillRect(0, 170, 320, 70);
    const talking = ["msg", "anim", "catch", "forget_yesno"].includes(state.phase);
    const lyrics = talking && window.GameOptions.lyricText;
    if (!lyrics) Pixel.drawBox(ctx, 4, 172, 312, 64, { bg: "#1c2336", borderOuter: "#0e121f", borderMid: "#526b96", borderLight: "#9ab3db", accent: "#e8545e" });

    if (lyrics) {
      if (state.curMsg) LyricText.show(
        state.curMsg, state.msgChars, { x: 8, y: 173, w: 304, h: 63 },
        state.phase === "msg" && state.msgChars >= state.curMsg.length,
      );
    } else if (talking) {
      const shown = state.curMsg.slice(0, Math.floor(state.msgChars));
      const lines = Pixel.wrapText(shown, 47);
      lines.slice(0, 3).forEach((ln, i) => {
        Pixel.drawText(ctx, ln, 16, 184 + i * 14, "#f5f7ff", 1, "#0d111c");
      });
      if (state.phase === "msg" && state.msgChars >= state.curMsg.length && Math.floor(time * 4) % 2 === 0) {
        Pixel.drawText(ctx, ">", 296, 218, "#ffe066", 1);
      }
    } else if (state.phase === "menu") {
      Pixel.drawText(ctx, "What will", 16, 186, "#f5f7ff", 1);
      Pixel.drawText(ctx, pm.name + " do?", 16, 202, "#ffe066", 1);
      Pixel.drawBox(ctx, 164, 174, 150, 60, { bg: "#f7f5eb", accent: "#3b7dd8" });
      const opts = ["FIGHT", "BAG", "POKéMON", "RUN"];
      opts.forEach((o, i) => {
        const ox = 180 + (i % 2) * 68;
        const oy = 186 + Math.floor(i / 2) * 20;
        if (state.menuIdx === i) Pixel.drawText(ctx, ">", ox - 10 + curDx, oy, "#d93644", 1);
        Pixel.drawText(ctx, o, ox, oy, state.menuIdx === i ? "#c92831" : "#1e2438", 1);
      });
    } else if (state.phase === "moves") {
      Pixel.drawBox(ctx, 6, 174, 198, 60, { bg: "#f7f5eb", accent: "#d95b5b" });
      pm.moves.forEach((slot, i) => {
        const mv = GameData.MOVES[slot.id];
        const oy = 181 + i * 12;
        if (state.moveIdx === i) {
          ctx.fillStyle = "rgba(217,54,68,0.10)";
          ctx.fillRect(11, oy - 2, 186, 11);
          Pixel.drawText(ctx, ">", 14 + curDx, oy, "#d93644", 1);
        }
        Pixel.drawText(ctx, mv.name, 24, oy, state.moveIdx === i ? "#b82430" : "#1e2438", 1);
      });
      const selSlot = pm.moves[state.moveIdx];
      const selMv = GameData.MOVES[selSlot.id];
      Pixel.drawBox(ctx, 206, 174, 108, 60, { bg: "#f7f5eb", accent: "#4c638c" });
      Pixel.drawTypeBadge(ctx, selMv.type, 216, 182, 88);
      const ppCol = selSlot.pp === 0 ? "#d93644" : selSlot.pp <= Math.ceil(selSlot.maxPp * 0.25) ? "#c48414" : "#1e2438";
      Pixel.drawText(ctx, "PP " + selSlot.pp + "/" + selSlot.maxPp, 218, 201, ppCol, 1);
      Pixel.drawText(ctx, "PWR " + (selMv.power || "--"), 218, 216, "#4c566a", 1);
    } else if (state.phase === "bag") {
      const usable = state.game.getBagList().filter(e => ["ball", "heal", "cure"].includes(GameData.ITEMS[e.id].kind));
      Pixel.drawBox(ctx, 10, 174, 300, 60, { bg: "#f7f5eb", accent: "#3b7dd8" });
      if (usable.length === 0) {
        Pixel.drawText(ctx, "No useable items in BAG! (Press X)", 24, 198, "#1e2438", 1);
      } else {
        usable.slice(0, 4).forEach((e, i) => {
          const it = GameData.ITEMS[e.id];
          const oy = 181 + i * 12;
          if (state.bagIdx === i) Pixel.drawText(ctx, ">", 18 + curDx, oy, "#d93644", 1);
          if (PokemonArt.getItemIcon) ctx.drawImage(PokemonArt.getItemIcon(e.id), 28, oy - 2, 11, 11);
          Pixel.drawText(ctx, it.name + " x" + e.qty, 42, oy, "#1e2438", 1);
        });
      }
    } else if (state.phase === "forget_pick" && state.forget) {
      const f = state.forget;
      Pixel.drawBox(ctx, 150, 48, 162, 112, { bg: "#f7f5eb", accent: "#3b7dd8" });
      f.mon.moves.forEach((slot, i) => {
        const y = 58 + i * 24;
        Pixel.drawText(ctx, (i === f.idx ? ">" : " ") + mvName(slot.id), 160, y, i === f.idx ? "#2255a8" : "#1e2438", 1);
      });
      Pixel.drawBox(ctx, 6, 174, 308, 60, { bg: "#f7f5eb", accent: "#3b7dd8" });
      Pixel.drawText(ctx, f.msg || "Which move should be forgotten?", 16, 188, f.msg ? "#c53030" : "#1e2438", 1);
      Pixel.drawText(ctx, "New move: " + mvName(f.moveId), 16, 206, "#2255a8", 1);
    } else if (state.phase === "party") {
      Pixel.drawBox(ctx, 10, 174, 300, 60, { bg: "#f7f5eb", accent: "#42a858" });
      state.game.party.slice(0, 4).forEach((m, i) => {
        const oy = 181 + i * 12;
        if (state.partyIdx === i) Pixel.drawText(ctx, ">", 18 + curDx, oy, "#d93644", 1);
        Pixel.drawText(ctx, m.name + " Lv" + m.level + "  " + m.hp + "/" + m.maxHp, 28, oy, m.hp > 0 ? "#1e2438" : "#a83232", 1);
      });
    }
    drawForgetYesNo(ctx);
  }

  // drawn after the dialog so the YES/NO box stays visible
  function drawForgetYesNo(ctx) {
    if (!state || state.phase !== "forget_yesno") return;
    Pixel.drawBox(ctx, 248, 116, 64, 52, { bg: "#f7f5eb", accent: "#3b7dd8" });
    ["YES", "NO"].forEach((o, i) => {
      Pixel.drawText(ctx, (state.forgetYes === i ? ">" : " ") + o, 258, 128 + i * 18, "#1e2438", 1);
    });
  }

  function isActive() { return !!state; }

  return { start, update, draw, handleKey, isActive, getState: () => state, SCENES, drawBackground };
})();
