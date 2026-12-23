// Monster Capture — équilibrage des créatures (v1). Domaine « Balance
// Analysis » : lecture seule. Ne modifie jamais une créature ni une
// compétence ; aucune dépendance DOM. Lit les mêmes données que le combat
// (créature, loadout, compétences, marqueurs, registre de stats, règles
// d'énergie) et les réglages data/capture/capture-balance-config.v1.json.
//
// Méthode : simulation simplifiée à pas de 100 ms (énergie, préparations,
// recharges, usages max, conditions, buffs, marqueurs, zones, DoT,
// canalisations, salves) contre un adversaire de référence, en duel et en
// équipe, sur plusieurs fenêtres de temps. Chaque effet est converti en
// « PV-équivalents », puis comparé à la moyenne des créatures de l'univers.
const CH = { physical: "physical", physique: "physical", fire: "fire", feu: "fire", water: "water", eau: "water",
  earth: "earth", terre: "earth", air: "air", electric: "electric", electricite: "electric", light: "light",
  lumiere: "light", shadow: "shadow", ombre: "shadow", nature: "nature", ice: "ice", glace: "ice",
  poison: "poison", steel: "steel", acier: "steel", spirit: "spirit", esprit: "spirit", psy: "psy" };
export const canonicalBalanceChannelV1 = c => CH[String(c ?? "physical").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")] ?? String(c);

// Every stat effect is read from the game's own stat registry (one source of
// truth): damage % per channel, damage reduction, charge-time reduction.
function statRulesV1(registry, values) {
  const byId = {};
  for (const stat of registry?.stats ?? []) byId[stat.id] = stat;
  const points = id => Number(values?.[id]) || 0;
  const sum = fn => Object.values(byId).reduce((a, st) => a + points(st.id) * (fn(st) || 0), 0);
  return {
    byId, points,
    damagePct: ch => Object.values(byId).reduce((a, st) =>
      a + (st.damageChannel && canonicalBalanceChannelV1(st.damageChannel) === ch ? points(st.id) * (st.damagePctPerPoint || 0) : 0), 0),
    damageReduction: sum(st => st.damageReductionPctPerPoint),
    chargeReduction: sum(st => st.chargeTimeReductionPctPerPoint),
    // Generic per-point effects, read on EVERY stat of the registry (custom
    // stats included, e.g. « Ki » giving mana), exactly like the combat
    // projection (capture-stat-effects-v1): never by stat name.
    cooldownReduction: sum(st => st.cooldownReductionPctPerPoint),
    outgoingDamage: sum(st => st.outgoingDamagePctPerPoint),
    energyRegen: sum(st => st.energyRegenPerPoint),
    maxEnergy: sum(st => st.maxEnergyPerPoint),
    healPct: sum(st => st.healPctPerPoint),
    movementSpeed: sum(st => st.movementSpeedPctPerPoint)
  };
}

// ---------------------------------------------------------------------------
export function simulateCaptureCreatureBalanceV1({ creature, skillsById, markersById = {}, statRegistry, energyRules, config, incomingDps }) {
  const draft = creature.draft;
  const stats = creature.statValues?.values ?? {};
  const slots = creature.loadout?.slots ?? [];
  const skills = slots.map(s => ({ slot: s.id, def: skillsById[s.skillId] ?? null, id: s.skillId }));
  const missing = skills.filter(s => !s.def).map(s => s.id);
  const rarity = draft.capture?.rarity ?? "rare";
  const results = {};
  const notes = new Set();
  for (const [modeId, mode] of Object.entries(config.modes)) {
    results[modeId] = config.windowsMs.map(T =>
      simulate({ draft, stats, skills: skills.filter(s => s.def), markersById, config, mode, modeId, T, notes,
        rules: statRulesV1(statRegistry, stats), energyRules, REF: { ...config.reference, incomingDps, allyDps: incomingDps } }));
  }
  return { id: draft.id, name: draft.displayName, rarity, stats, missing, results, notes: [...notes] };
}

function simulate({ draft, stats, skills, markersById, config, mode, modeId, T, notes, rules, energyRules, REF }) {
  const A = config.assumptions, C = config.control;
  // The creature's own pool: stat points add to the maximum and to the
  // amount gained per tick (same as the combat adapter). A full start
  // (universe rule) fills the stat-boosted maximum.
  const EN = { ...energyRules, max: energyRules.max + rules.maxEnergy,
    chargeAmount: energyRules.chargeAmount + rules.energyRegen };
  EN.initial = energyRules.startFull ? EN.max : Math.min(EN.max, energyRules.initial);
  const step = 100;
  const hp = Number(draft.combat?.maxHp) || Number(stats.health) || 100;
  const baseDR = Math.min(90, rules.damageReduction);
  const speedPct = rules.chargeReduction;
  const defenseRule = Object.values(rules.byId).find(st => st.damageReductionPctPerPoint) ?? null;
  const drPerDefensePoint = defenseRule?.damageReductionPctPerPoint ?? 0.2;
  const approachPct = (draft.combat?.approachTimeModifierPct ?? 0) - rules.movementSpeed;
  const elemRes = (draft.resistances ?? []).map(r => Number(r.value) || 0);
  const avgRes = elemRes.length ? elemRes.reduce((a, b) => a + b, 0) / elemRes.length : 0;
  const enemyDR = REF.enemyDefense * drPerDefensePoint;

  const acc = { dmgMain: 0, dmgAoe: 0, dmgReserve: 0, heal: 0, healAllies: 0, control: 0, shield: 0,
    immunity: 0, mobility: 0, energyGained: 0, energyDrained: 0, allyBuff: 0, selfKo: false, energySpent: 0, energyTicks: 0, casts: {} };
  let energy = EN.initial;
  let energyAcc = 0;
  let busyUntil = 0;
  let koAt = null;
  const cd = new Map(), uses = new Map();
  const selfStatus = []; // {kind, pct, until, statId, points, onEvent}
  const enemyStatus = []; // {kind, pct, until, channel}
  const tMarkers = new Map(); // target markers id -> {stacks, until, nextTick}
  const sMarkers = new Map(); // self markers id -> stacks
  const timeline = []; // scheduled {at, fn}
  let damageTaken = 0;
  const activeEnemies = mode.activeEnemies, reserves = mode.enemyReserves;

  const statusActive = (list, kind, t) => list.filter(s => s.kind === kind && s.until > t);
  const outgoingPct = t => statusActive(selfStatus, "outgoing", t).reduce((a, s) => a + s.pct, 0);
  const elemBonus = (ch, t) => statusActive(selfStatus, "elem", t).filter(s => s.ch === ch).reduce((a, s) => a + s.pct, 0);
  const enemyVuln = (ch, t) => statusActive(enemyStatus, "vuln", t).filter(s => s.ch === ch).reduce((a, s) => a + s.pct, 0);
  const regenMult = t => 1 + statusActive(selfStatus, "regen", t).reduce((a, s) => a + s.pct, 0) / 100;
  const cdRate = t => Math.max(0.1, 1 + statusActive(selfStatus, "cdrate", t).reduce((a, s) => a + s.pct, 0) / 100);

  function dmgAmount(base, channel, skill, t, eff = {}) {
    const ch = canonicalBalanceChannelV1(channel ?? skill?.element ?? "physical");
    const mult = (1 + (rules.damagePct(ch) + elemBonus(ch, t)) / 100) * Math.max(0, 1 + (outgoingPct(t) + rules.outgoingDamage) / 100);
    const dr = enemyDR * (1 - (eff.ignoreDamageReductionPct ?? 0) / 100);
    return base * mult * (1 + enemyVuln(ch, t) / 100) * (1 - dr / 100);
  }
  function onHitTriggers(t, skill) {
    for (const s of statusActive(selfStatus, "trigger_dealt", t)) {
      for (const e of s.effects) {
        if (e.kind === "damage") acc.dmgMain += dmgAmount(e.amount, e.channel, skill, t);
        if (e.kind === "energy_restore") { energy = Math.min(EN.max, energy + e.amount); acc.energyGained += e.amount; }
      }
    }
  }
  function conditionOk(cond, t) {
    if (!cond) return true;
    if (cond.type === "marker") {
      const m = tMarkers.get(cond.value); return (m && m.until > t ? m.stacks : 0) >= (cond.minimum ?? 1);
    }
    if (cond.type === "source_status_id") return selfStatus.some(s => s.id === cond.value && s.until > t);
    if (cond.type === "status_kind_any") return enemyStatus.some(s => s.until > t && (cond.values ?? []).includes(s.rawKind));
    return true;
  }
  function addMarker(id, charges, onSelf, t, markerDef) {
    if (onSelf) {
      const max = markerDef?.maxStacks ?? 99;
      sMarkers.set(id, Math.min(max, (sMarkers.get(id) ?? 0) + charges)); return;
    }
    const lib = markersById[id] ?? {};
    const def = { ...lib, ...(markerDef ?? {}) };
    const cur = tMarkers.get(id);
    const prev = cur && cur.until > t ? cur.stacks : 0;
    const stacks = Math.min(def.maxStacks ?? 99, prev + charges);
    const until = def.permanent ? Infinity : t + (def.durationMs ?? lib.durationMs ?? 20000);
    tMarkers.set(id, { stacks, until, def, nextTick: cur?.nextTick ?? t + (def.periodic?.intervalMs ?? 5000) });
    if (def.onStackAdded?.effects) for (const e of def.onStackAdded.effects) applyEffect(e, null, t, { enemyTarget: true });
    const thr = def.onStackThreshold;
    if (thr && stacks >= thr.count) {
      for (const e of thr.effects ?? []) {
        if (e.kind === "knockout") { acc.dmgMain += REF.enemyHp * 0.5; notes.add("Exécution par cumul de marqueurs (" + id + ") atteignable"); }
        else applyEffect(e, null, t, { enemyTarget: true });
      }
      if (thr.consume === "reset") tMarkers.delete(id);
    }
  }
  function enemyCount(scope) {
    if (scope === "all_enemies") return activeEnemies;
    if (scope === "all_enemy_reserves") return reserves;
    return 1;
  }
  function addEnemyDamage(scope, amount) {
    if (scope === "all_enemy_reserves") { acc.dmgReserve += amount * reserves; return; }
    acc.dmgMain += amount;
    if (scope === "all_enemies" && activeEnemies > 1) acc.dmgAoe += amount * (activeEnemies - 1);
  }

  // scope helpers --------------------------------------------------------
  function isEnemyScope(scope, skill) {
    if (["all_enemies", "all_enemy_reserves"].includes(scope)) return true;
    if (["self", "all_allies", "all_ally_reserves"].includes(scope)) return false;
    // "target": depends on the skill's target relations.
    const rel = skill?.targetRelations ?? ["enemy"];
    return rel.includes("enemy");
  }

  // Mirrors status-effect-runtime-v1: a recast of the same status from the
  // same skill refreshes/replaces it, or stacks up to maxStacks (all stacks
  // take the new expiry), instead of adding uncapped modifiers.
  function pushSelf(status, skill, t, entry) {
    const key = (skill?.id ?? "") + "|" + (status.id ?? status.kind) + "|" + entry.kind;
    entry.key = key;
    const same = selfStatus.filter(s => s.key === key && s.until > t);
    if (same.length === 0) { selfStatus.push(entry); return; }
    if (status.stacking === "replace" || status.stacking === "refresh") {
      for (const s of same) selfStatus.splice(selfStatus.indexOf(s), 1);
      selfStatus.push(entry);
      return;
    }
    for (const s of same) s.until = entry.until;
    if (same.length < Math.max(1, Number(status.maxStacks) || 1)) selfStatus.push(entry);
  }

  function applyStatus(status, scope, skill, t, ctx) {
    const enemy = ctx.enemyTarget ?? isEnemyScope(scope, skill);
    const dur = Math.min(status.durationMs ?? 0, Math.max(0, T - t));
    const sec = dur / 1000;
    const k = status.kind;
    const count = enemy ? enemyCount(scope) : 1;
    const allyScope = scope === "all_allies" || scope === "all_ally_reserves";
    const allyN = scope === "all_allies" ? mode.activeAllies : scope === "all_ally_reserves" ? mode.allyReserves : 0;
    const presence = ctx.presence ?? 1;
    switch (k) {
      case "stun": if (enemy) acc.control += C.stun * REF.incomingDps * sec * count * presence; break;
      case "silence": if (enemy) acc.control += C.silence * REF.incomingDps * sec * count * presence; break;
      case "immobilize": if (enemy) { acc.control += C.immobilize * REF.incomingDps * sec * count * presence; enemyStatus.push({ kind: "cc", rawKind: k, until: t + dur }); } break;
      case "roster_lock": if (enemy && reserves) acc.control += C.rosterLock * REF.incomingDps * sec; break;
      case "heal_inversion": if (enemy) acc.control += C.healInversion * REF.incomingDps * sec * (modeId === "team" ? 1.5 : 1); break;
      case "incoming_effect_modifier": if (enemy) acc.control += C.incomingEffectPct * status.modifierPct * REF.incomingDps * sec; break;
      case "approach_time_modifier":
        if (enemy) { acc.control += C.approachSlowPerPct * status.modifierPct * REF.incomingDps * sec * count * presence; enemyStatus.push({ kind: "slow", rawKind: k, until: t + dur }); }
        else { const n = 1 + allyN; acc.mobility += -status.modifierPct * 0.004 * REF.incomingDps * sec * (allyScope ? allyN : 1); if (!allyScope) pushSelf(status, skill, t, { kind: "approach", pct: status.modifierPct, until: t + dur }); }
        break;
      case "outgoing_damage_modifier":
        if (enemy) { if (status.modifierPct < 0) acc.control += (-status.modifierPct / 100) * REF.incomingDps * sec * count * presence; }
        else if (allyScope) acc.allyBuff += (status.modifierPct / 100) * REF.allyDps * sec * allyN * presence;
        else pushSelf(status, skill, t, { kind: "outgoing", pct: status.modifierPct * presence, until: t + dur, id: status.id });
        break;
      case "stat_modifier": {
        const rule = rules.byId[status.statId] ?? null;
        if (!rule) { notes.add("Statistique inconnue dans un statut : " + status.statId); break; }
        const pts = status.modifierMode === "percent" ? rules.points(status.statId) * (status.percent ?? 0) / 100 : (status.deltaPoints ?? 0);
        const drPts = pts * (rule.damageReductionPctPerPoint || 0);
        const ctPts = pts * (rule.chargeTimeReductionPctPerPoint || 0);
        const dmgPts = rule.damageChannel ? pts * (rule.damagePctPerPoint || 0) : 0;
        if (drPts) {
          if (enemy) { if (drPts < 0) acc.control += Math.min(-drPts, REF.enemyDefense * drPerDefensePoint + 40) / 100 * 0.5 * REF.allyDps * sec; }
          else {
            const newDR = Math.min(100, baseDR + drPts);
            const extra = newDR >= 100 ? REF.incomingDps * sec : REF.incomingDps * sec * (newDR - baseDR) / 100;
            acc.shield += drPts > 0 ? extra * presence : extra;
          }
        }
        if (ctPts) {
          if (enemy) { acc.control += -ctPts * 0.004 * REF.incomingDps * sec; }
          else pushSelf(status, skill, t, { kind: "speed", points: ctPts, until: t + dur });
        }
        if (dmgPts) {
          if (enemy) { if (dmgPts < 0) acc.control += (-dmgPts / 100) * 0.5 * REF.incomingDps * sec; }
          else pushSelf(status, skill, t, { kind: "elem", ch: canonicalBalanceChannelV1(rule.damageChannel), pct: dmgPts * presence, until: t + dur });
        }
        break;
      }
      case "damage_over_time": {
        const iv = status.tickIntervalMs ?? 1000;
        const ticks = Math.floor(dur / iv);
        if (enemy) {
          const per = dmgAmount(status.amount ?? 0, status.channel, skill, t);
          addEnemyDamage(scope === "all_enemies" ? "all_enemies" : "target", per * ticks * presence);
        } else acc.heal -= (status.amount ?? 0) * ticks; // self DoT
        break;
      }
      case "heal_over_time": {
        const ticks = Math.floor(dur / (status.tickIntervalMs ?? 1000));
        const total = (status.amount ?? 0) * ticks * presence;
        if (allyScope) acc.healAllies += total * allyN; else acc.heal += total;
        break;
      }
      case "immunity": if (!enemy) { acc.immunity += REF.incomingDps * sec; pushSelf(status, skill, t, { kind: "immune", until: t + dur }); } break;
      case "damage_reflection": if (!enemy || skill?.targetRelations?.includes("self")) acc.dmgMain += REF.incomingDps * sec * (status.percent ?? 100) / 100 * 0.5; break;
      case "projectile_mirror": acc.shield += REF.incomingDps * sec * 0.4; acc.dmgMain += REF.incomingDps * sec * 0.2; break;
      case "auto_dodge": acc.mobility += REF.incomingDps * sec * 0.8; break;
      case "decoy": acc.mobility += REF.hit * 0.8; acc.dmgMain += (status.retaliationDamage ?? 0) * 0.6; break;
      case "energy_regen_modifier":
        if (allyScope) acc.allyBuff += (status.modifierPct / 100) * (sec / 1.8) * C.energyDrainValue * allyN * presence;
        else if (enemy) acc.control += (-status.modifierPct / 100) * (sec / 1.8) * C.energyDrainValue;
        else pushSelf(status, skill, t, { kind: "regen", pct: status.modifierPct * presence, until: t + dur });
        break;
      case "skill_cooldown_rate_modifier":
        if (enemy) acc.control += -status.modifierPct * C.cooldownSlowPerPct * REF.incomingDps * sec;
        else pushSelf(status, skill, t, { kind: "cdrate", pct: status.modifierPct, until: t + dur });
        break;
      case "incoming_damage_channel_modifier":
        if (enemy) enemyStatus.push({ kind: "vuln", ch: canonicalBalanceChannelV1(status.channel), pct: status.modifierPct * presence, until: t + dur });
        break;
      case "triggered_buff": {
        const ev = status.onEvent?.event;
        if (!enemy && ev === "damage_dealt") pushSelf(status, skill, t, { kind: "trigger_dealt", effects: status.onEvent.effects ?? [], until: t + dur });
        else if (!enemy && ev === "evaded") {
          const n = (dur / 10000) * A.evadeEventsPer10s;
          for (const e of status.onEvent.effects ?? []) {
            if (e.kind === "apply_marker") sMarkers.set(e.marker.id, Math.min(e.marker.maxStacks ?? 99, (sMarkers.get(e.marker.id) ?? 0) + Math.round(e.charges * n)));
            if (e.kind === "energy_restore") { energy = Math.min(EN.max, energy + e.amount * n); acc.energyGained += e.amount * n; }
          }
        } else if (enemy) {
          for (const e of status.onEvent?.effects ?? []) if (e.kind === "damage") acc.dmgMain += dmgAmount(e.amount, e.channel, skill, t) * A.triggeredOnEnemyChance;
        }
        break;
      }
      case "stack_counter": {
        if (!enemy) break;
        const cur = enemyStatus.find(s => s.kind === "counter" && s.id === status.id && s.until > t);
        const stacks = (cur?.stacks ?? 0) + 1;
        if (cur) { cur.stacks = stacks; cur.until = t + dur; } else enemyStatus.push({ kind: "counter", id: status.id, stacks, until: t + dur });
        const thr = status.onStackThreshold;
        if (thr && stacks >= thr.count) {
          for (const e of thr.effects ?? []) applyEffect(e, skill, t, { enemyTarget: true });
          const c2 = enemyStatus.find(s => s.kind === "counter" && s.id === status.id); if (c2) c2.stacks = 0;
        }
        break;
      }
      default: notes.add("Statut non évalué : " + k);
    }
  }

  function applyEffect(e, skill, t, ctx = {}) {
    if (e.condition && !conditionOk(e.condition, t)) return 0;
    const scope = e.targetScope ?? "target";
    const presence = ctx.presence ?? 1;
    switch (e.kind) {
      case "damage": {
        if (ctx.enemyTarget === false) return 0;
        const amt = dmgAmount(e.amount ?? 0, e.channel, skill, t, e) * presence;
        addEnemyDamage(scope, amt);
        return amt;
      }
      case "heal": {
        const amt = (e.amount ?? 0) * presence;
        if (scope === "all_allies") { acc.heal += amt; acc.healAllies += amt * mode.activeAllies; }
        else if (scope === "all_ally_reserves") acc.healAllies += amt * mode.allyReserves;
        else acc.heal += amt;
        return 0;
      }
      case "life_steal": return 0; // handled at skill level
      case "apply_status": applyStatus(e.status, scope, skill, t, ctx); return 0;
      case "apply_marker": {
        const self = scope === "self";
        const n = self ? 1 : enemyCount(scope);
        if (scope === "all_enemy_reserves") { // value reserve markers as delayed damage
          const lib = markersById[e.marker.id] ?? e.marker;
          if (lib.periodic?.kind === "damage") acc.dmgReserve += lib.periodic.amount * e.charges * reserves * 2;
          return 0;
        }
        addMarker(e.marker.id, (e.charges ?? 1) * (self ? 1 : presence), self, t, e.marker);
        if (scope === "all_enemies" && n > 1) {
          const lib = markersById[e.marker.id] ?? e.marker;
          if (lib.periodic?.kind === "damage") acc.dmgAoe += lib.periodic.amount * e.charges * (n - 1) * Math.floor(Math.min(lib.durationMs ?? 30000, T - t) / lib.periodic.intervalMs);
        }
        return 0;
      }
      case "consume_marker": {
        let consumed = 0;
        if (scope === "self") {
          const have = sMarkers.get(e.markerId) ?? 0;
          if (have < (e.minimum ?? 1)) return 0;
          consumed = e.count === "all" ? have : Math.min(have, e.count ?? have);
          sMarkers.set(e.markerId, have - consumed);
        } else {
          const ids = e.markerId === "*" ? [...tMarkers.keys()] : [e.markerId];
          for (const id of ids) {
            const m = tMarkers.get(id); if (!m || m.until <= t) continue;
            const c = e.count === "all" ? m.stacks : Math.min(m.stacks, e.count ?? m.stacks);
            consumed += c; m.stacks -= c; if (m.stacks <= 0) tMarkers.delete(id);
          }
          if (consumed < (e.minimum ?? 1)) return 0;
        }
        const times = e.perCharge === false ? 1 : (e.perCharge ? consumed : 1);
        let dealt = 0;
        for (const child of e.effects ?? []) {
          if (child.kind === "apply_status" && ["stun", "immobilize", "silence"].includes(child.status?.kind)) { applyEffect(child, skill, t, ctx); continue; }
          for (let i = 0; i < times; i++) dealt += applyEffect(child, skill, t, ctx);
        }
        return dealt;
      }
      case "persistent_zone": {
        const enemyZone = e.tickEffect && isEnemyScope(e.tickEffect.targetScope ?? scope, skill);
        const pres = enemyZone ? A.zonePresenceEnemy : A.zonePresenceAlly;
        const dur = Math.min(e.durationMs ?? 0, T - t);
        const tick = e.tickIntervalMs ?? 1000;
        const te = e.tickEffect;
        if (!te) return 0;
        const isStatus = te.kind === "apply_status";
        if (e.damageTrigger === "entry_only") { applyEffect(te, skill, t, { ...ctx, presence: 0.5 }); return 0; }
        if (isStatus && e.statusBehavior === "while_inside") {
          // status kept while inside: apply once with zone duration
          applyEffect({ ...te, status: { ...te.status, durationMs: dur } }, skill, t, { ...ctx, presence: pres });
          return 0;
        }
        if (isStatus && ["damage_over_time", "heal_over_time", "outgoing_damage_modifier", "incoming_damage_channel_modifier"].includes(te.status.kind)) {
          applyEffect({ ...te, status: { ...te.status, durationMs: dur } }, skill, t, { ...ctx, presence: pres });
          return 0;
        }
        const reinforce = e.reactivation === "reinforce" ? 1 : 1;
        for (let at = t + tick; at <= t + dur; at += tick) timeline.push({ at, fn: tt => applyEffect(te, skill, tt, { ...ctx, presence: pres * reinforce }) });
        return 0;
      }
      case "scheduled_effect": {
        const delay = e.trigger?.delayMs ?? 0;
        const chance = e.visualCue === "ground_mine" ? A.mineHitChance : 1;
        timeline.push({ at: t + delay, fn: tt => { for (const c of e.effects ?? []) applyEffect(c, skill, tt, { ...ctx, presence: (ctx.presence ?? 1) * chance }); } });
        return 0;
      }
      case "energy_drain": {
        const n = enemyCount(scope);
        acc.energyDrained += (e.amount ?? 0) * n * presence;
        acc.control += (e.amount ?? 0) * n * presence * C.energyDrainValue * 0.5;
        return 0;
      }
      case "energy_restore": energy = Math.min(EN.max, energy + e.amount); acc.energyGained += e.amount; return 0;
      case "cleanse": acc.shield += 5; return 0;
      case "knockout": if (scope === "self") { acc.selfKo = true; koAt = t; } return 0;
      case "force_reserve_switch": if (reserves) acc.control += C.forcedSwitch; return 0;
      case "ally_reserve_relay":
        if (mode.allyReserves) { acc.healAllies += e.healAmount ?? 0; acc.allyBuff += ((e.outgoingDamagePct ?? 0) / 100) * REF.allyDps * Math.min((e.durationMs ?? 0), T - t) / 1000; }
        return 0;
      case "summon_entity": {
        if (e.entityKind === "creature") { notes.add("Invocation de créature non évaluée"); return 0; }
        const hpPts = rules.points(e.statId) * (e.hpPerStatPoint ?? 1);
        acc.shield += hpPts;
        if (e.contactDamage) acc.dmgMain += e.contactDamage * Math.min(e.durationMs ?? 0, T - t) / (e.contactDamageIntervalMs ?? 1000) * 0.25;
        if (e.contactImmobilizeMs) acc.control += C.immobilize * REF.incomingDps * (e.contactImmobilizeMs / 1000) * 2;
        return 0;
      }
      default: notes.add("Effet non évalué : " + e.kind); return 0;
    }
  }

  // skill model ------------------------------------------------------------
  const ready = s => (cd.get(s.id) ?? 0) <= 0;
  const usesLeft = s => (s.def.maxUsesPerCombat ?? Infinity) - (uses.get(s.id) ?? 0);
  function requirementsOk(s, t) {
    const req = s.def.activationRequirements;
    const conds = req?.conditions ?? [];
    for (const c of conds) {
      if (c.type === "combat_elapsed_ms" && t < c.threshold) return false;
      if (c.type === "damage_taken" && damageTaken < c.threshold) return false;
      if (c.type === "allies_defeated" && (modeId !== "team" || t < 40000)) return false;
    }
    if (s.def.markerCost) {
      const mc = s.def.markerCost;
      if ((sMarkers.get(mc.markerId) ?? 0) < mc.count) return false;
    }
    if (s.def.effects?.some(e => e.kind === "knockout" && e.targetScope === "self") && (modeId === "duel" || t < T / 2)) return false;
    const effs = s.def.effects ?? [];
    const direct = effs.some(e => e.kind === "damage" || e.kind === "apply_status" || e.kind === "apply_marker" || e.kind === "persistent_zone" || e.kind === "scheduled_effect");
    const consumes = effs.filter(e => e.kind === "consume_marker" && e.targetScope !== "self");
    if (!direct && consumes.length && !consumes.some(e => e.markerId === "*" ? [...tMarkers.values()].some(m => m.until > t && m.stacks >= 1) : ((tMarkers.get(e.markerId)?.until ?? 0) > t && tMarkers.get(e.markerId).stacks >= Math.max(1, e.minimum ?? 1)))) return false;
    if (s.def.markerCost) {
      const rival = skills.find(o => o !== s && o.def.markerCost?.markerId === s.def.markerCost.markerId && sv.get(o.id) > sv.get(s.id) && usesLeft(o) > 0 && (cd.get(o.id) ?? 0) < 10000);
      if (rival) return false;
    }
    if (s.def.effects?.some(e => e.kind === "ally_reserve_relay") && !mode.allyReserves) return false;
    if (s.def.effects?.some(e => e.kind === "force_reserve_switch") && !reserves && !s.def.effects.some(e => e.kind !== "force_reserve_switch")) return false;
    return true;
  }
  function energyCost(s) {
    let c = s.def.energyCost ?? 0;
    if (s.def.channeling) c += (s.def.channeling.energyCostPerTick ?? 0) * (s.def.channeling.maxTicks ?? 1) * A.channelCompletion;
    if (s.def.chargedAttack) c = (s.def.energyCost ?? 1) * A.chargedAttackCharges;
    return c;
  }
  // Static priority value (used only by the AI to choose, not for scoring).
  function staticValue(s) {
    const d = s.def; let v = 0;
    const walk = (e, mult = 1) => {
      if (!e) return;
      if (e.kind === "damage") v += (e.amount ?? 0) * enemyCount(e.targetScope) * mult;
      if (e.kind === "heal") v += (e.amount ?? 0) * 0.8 * mult;
      if (e.kind === "apply_status") { const st = e.status; v += ({ stun: 3, immobilize: 1, silence: 2, outgoing_damage_modifier: 0.25, immunity: 0.8, stat_modifier: 0.05, damage_over_time: 0, heal_over_time: 0, triggered_buff: 1 }[st.kind] ?? 0.5) * ((st.durationMs ?? 0) / 1000) * mult; if (st.kind === "damage_over_time" || st.kind === "heal_over_time") v += (st.amount ?? 0) * (st.durationMs ?? 0) / (st.tickIntervalMs ?? 1000) * mult; }
      if (e.kind === "apply_marker") v += 6 * (e.charges ?? 1) * mult;
      if (e.kind === "consume_marker") (e.effects ?? []).forEach(c => walk(c, mult * 2));
      if (e.kind === "persistent_zone") walk(e.tickEffect, mult * (e.durationMs ?? 0) / (e.tickIntervalMs ?? 1000) * 0.3);
      if (e.kind === "scheduled_effect") (e.effects ?? []).forEach(c => walk(c, mult));
      if (e.kind === "summon_entity") v += 25;
      if (e.kind === "ally_reserve_relay") v += 60;
    };
    (d.effects ?? []).forEach(e => walk(e));
    if (!(d.effects ?? []).some(e => e.kind === "damage") && d.effect?.damage) v += d.effect.damage;
    if (d.channeling) (d.channeling.effects ?? []).forEach(e => walk(e, d.channeling.maxTicks ?? 1));
    if (d.contactHold) (d.contactHold.effects ?? []).forEach(e => walk(e, A.contactHoldTicks));
    if (d.salvo) v *= d.salvo.shots;
    if (d.stampede) v = (d.effect?.damage ?? 0) * d.stampede.passes * enemyCount("all_enemies");
    if (d.chargedAttack) v = d.chargedAttack.baseDamage + d.chargedAttack.bonusDamagePerCharge * A.chargedAttackCharges;
    if (d.evasionSiphon) v = d.evasionSiphon.baseDamage + d.evasionSiphon.perMaxChargeDamage * REF.enemyDodgeCharges + 8;
    if (d.echoCopy) v = A.echoValue;
    if (d.loadoutSlot === "ultimate" || s.slot === "slot-ultimate") v *= 1.5;
    return Math.max(v, 1);
  }
  const sv = new Map(skills.map(s => [s.id, staticValue(s)]));

  function castSkill(s, t) {
    const d = s.def;
    const hitChance = d.dodgeable === false ? 1 : A.dodgeableHitChance;
    const before = acc.dmgMain + acc.dmgAoe + acc.dmgReserve;
    const ctx = { presence: (d.form === "self" || d.category === "defensive" || d.category === "heal") ? 1 : 1 };
    let dealt = 0;
    const runEffects = (list, presence = 1) => {
      let local = 0;
      for (const e of list ?? []) {
        const isOff = ["damage", "apply_marker", "consume_marker", "energy_drain"].includes(e.kind) || (e.kind === "apply_status" && isEnemyScope(e.targetScope, d));
        local += applyEffect(e, d, t, { presence: presence * (isOff ? hitChance : 1) });
      }
      const ls = (list ?? []).find(e => e.kind === "life_steal");
      if (ls && (!ls.condition || conditionOk(ls.condition, t))) acc.heal += local * (ls.percent ?? 100) / 100;
      return local;
    };
    if (d.markerCost) sMarkers.set(d.markerCost.markerId, (sMarkers.get(d.markerCost.markerId) ?? 0) - d.markerCost.count);
    if (d.stampede) {
      const per = dmgAmount(d.effect?.damage ?? 0, null, d, t);
      for (let p = 0; p < d.stampede.passes; p++) addEnemyDamage("all_enemies", per * hitChance);
    } else if (d.chargedAttack) {
      const ca = d.chargedAttack; const n = A.chargedAttackCharges;
      addEnemyDamage("target", dmgAmount(ca.baseDamage + ca.bonusDamagePerCharge * n, null, d, t) * hitChance);
    } else if (d.evasionSiphon) {
      const es = d.evasionSiphon;
      addEnemyDamage("target", dmgAmount(es.baseDamage + es.perMaxChargeDamage * REF.enemyDodgeCharges, null, d, t) * hitChance);
      acc.mobility += REF.hit * (es.stealCharges ?? 1) * 0.8;
    } else if (d.echoCopy) {
      acc.dmgMain += A.echoValue;
    } else if (d.channeling) {
      const ch = d.channeling;
      const ticks = Math.round((ch.maxTicks ?? 1) * A.channelCompletion);
      runEffects(d.effects);
      for (let i = 0; i < ticks; i++) timeline.push({ at: t + (i + 1) * (ch.tickIntervalMs ?? 500), fn: tt => { runEffectsAt(ch.effects, tt, hitChance); } });
      if (ch.finalTickEffects && ticks >= (ch.maxTicks ?? 1) * A.channelCompletion) timeline.push({ at: t + ticks * (ch.tickIntervalMs ?? 500), fn: tt => runEffectsAt(ch.finalTickEffects, tt, hitChance) });
    } else if (d.contactHold) {
      runEffects(d.effects, 1);
      const ch = d.contactHold;
      for (let i = 0; i < A.contactHoldTicks; i++) timeline.push({ at: t + (i + 1) * (ch.tickIntervalMs ?? 1000), fn: tt => runEffectsAt(ch.effects, tt, hitChance) });
    } else {
      const shots = d.salvo?.shots ?? 1;
      for (let i = 0; i < shots; i++) runEffects(d.effects, 1);
      if (!(d.effects ?? []).some(e => e.kind === "damage" || e.kind === "consume_marker") && d.effect?.damage) {
        addEnemyDamage("target", dmgAmount(d.effect.damage, null, d, t) * hitChance);
      }
    }
    dealt = acc.dmgMain + acc.dmgAoe + acc.dmgReserve - before;
    if (dealt > 0) onHitTriggers(t, d);
    acc.casts[s.id] = (acc.casts[s.id] ?? 0) + 1;
  }
  function runEffectsAt(list, t, hitChance) {
    let local = 0;
    for (const e of list ?? []) local += applyEffect(e, null, t, { presence: hitChance });
    const ls = (list ?? []).find(e => e.kind === "life_steal");
    if (ls) acc.heal += local * (ls.percent ?? 100) / 100;
    if (local > 0) onHitTriggers(t, null);
  }

  // AI: target the best value/energy ready skill; wait for energy unless at cap.
  function pickSkill(t) {
    const cands = skills.filter(s => ready(s) && usesLeft(s) > 0 && requirementsOk(s, t));
    if (!cands.length) return null;
    const ratio = s => sv.get(s.id) / Math.max(0.5, energyCost(s));
    // Ultimates and big skills are worth saving for.
    cands.sort((a, b) => ratio(b) - ratio(a));
    const best = cands[0];
    // Combo: cast a ready self-buff that boosts (or unlocks) the best skill first.
    const needs = new Set();
    const scan = list => (list ?? []).forEach(e => { if (e.condition?.type === "source_status_id") needs.add(e.condition.value); });
    scan(best.def.effects);
    const dealsDamage = (best.def.effects ?? []).some(e => e.kind === "damage") || best.def.effect?.damage > 0 || best.def.stampede;
    const buff = cands.find(o => o !== best && (o.def.effects ?? []).some(e => e.kind === "apply_status" && !isEnemyScope(e.targetScope, o.def) &&
      (needs.has(e.status?.id) || (dealsDamage && e.status?.kind === "outgoing_damage_modifier" && e.status.modifierPct > 0))));
    if (buff && energyCost(buff) + energyCost(best) <= energy + 2) return energyCost(buff) <= energy ? buff : null;
    if (energyCost(best) <= energy) return best;
    const affordable = cands.filter(s => energyCost(s) <= energy);
    if (!affordable.length) return null;
    // If energy is near cap, spend; if the best can't be reached before window ends, spend.
    const timeToBest = (energyCost(best) - energy) * EN.chargeIntervalMs / regenMult(t);
    if (energy >= EN.max - 1 || t + timeToBest > T) return affordable[0];
    // Spending must not delay the best by more than its own value advantage.
    const alt = affordable[0];
    if (energyCost(alt) === 0) return alt;
    return null;
  }

  for (let t = 0; t <= T; t += step) {
    // scheduled things
    for (let i = timeline.length - 1; i >= 0; i--) if (timeline[i].at <= t) { const ev = timeline.splice(i, 1)[0]; if (ev.at <= T) ev.fn(ev.at); }
    // marker periodic
    for (const [id, m] of tMarkers) {
      if (m.until <= t) { tMarkers.delete(id); continue; }
      const p = m.def.periodic;
      if (p && t >= m.nextTick) {
        m.nextTick += p.intervalMs;
        const amt = dmgAmount(p.amount * m.stacks, p.channel, null, t);
        acc.dmgMain += amt;
        if (p.kind === "life_steal") acc.heal += amt * (p.percent ?? 100) / 100;
      }
    }
    damageTaken += REF.incomingDps * step / 1000 * (1 - baseDR / 100);
    if (koAt !== null) continue;
    // energy
    energyAcc += step * regenMult(t);
    while (energyAcc >= EN.chargeIntervalMs) { energyAcc -= EN.chargeIntervalMs; energy = Math.min(EN.max, energy + EN.chargeAmount); acc.energyTicks += 1; }
    // cooldowns
    for (const [k, v] of cd) cd.set(k, v - step * cdRate(t));
    if (t < busyUntil) continue;
    const s = pickSkill(t);
    if (!s) continue;
    const cost = energyCost(s);
    energy -= cost; acc.energySpent += cost;
    uses.set(s.id, (uses.get(s.id) ?? 0) + 1);
    const speedNow = speedPct + statusActive(selfStatus, "speed", t).reduce((a, x) => a + x.points, 0);
    const prep = (s.def.preparationMs ?? 0) * Math.max(0.2, 1 - speedNow / 100);
    const apprMod = approachPct + statusActive(selfStatus, "approach", t).reduce((a, x) => a + x.pct, 0);
    const travel = s.def.approachMode && s.def.approachMode !== "none" ? Math.max(s.def.travelMs ?? 0, REF.groundTravelMs) * Math.max(0.2, 1 + apprMod / 100) : Math.min(s.def.travelMs ?? 0, 800);
    const extra = s.def.channeling ? (s.def.channeling.maxTicks ?? 1) * (s.def.channeling.tickIntervalMs ?? 500) * A.channelCompletion : 0;
    const resolveAt = t + prep + travel;
    if (resolveAt <= T) {
      timeline.push({ at: resolveAt, fn: tt => castSkill(s, tt) });
    }
    busyUntil = resolveAt + (s.def.recoveryMs ?? 0) + extra;
    cd.set(s.id, (s.def.cooldownMs ?? 0) * Math.max(0, 1 - rules.cooldownReduction / 100) + prep + travel);
  }
  // Healing done % per point applies to what this creature heals.
  const healBonus = 1 + rules.healPct / 100;
  if (acc.heal > 0) acc.heal *= healBonus;
  acc.healAllies *= healBonus;

  // Components ----------------------------------------------------------------
  // Universe baseline (without this creature's stat bonus), so extra mana
  // from a stat shows up as more value, not as a bigger divisor.
  const baseEnergy = (energyRules.startFull ? energyRules.max : energyRules.initial) + T / EN.chargeIntervalMs;
  const energyAvailable = EN.initial + acc.energyTicks * EN.chargeAmount + acc.energyGained;
  const ehp = hp / (1 - baseDR / 100) / (1 - avgRes / 100);
  let resistance = ehp + acc.heal + acc.shield + acc.immunity;
  if (acc.selfKo) resistance -= hp * 0.5;
  // reaction
  const rx = draft.combat?.reaction ?? {};
  const charges = Math.min((rx.maxCharges ?? 0) + Math.floor(T / Math.max(1, rx.rechargeMs ?? 30000)), Math.ceil(T / 4000));
  const reactionValue = charges * REF.hit * ((rx.type === "dodge" ? 100 : (rx.damageReductionPct ?? 50)) / 100) * (rx.type === "dodge" ? 0.6 : 1);
  const approachValue = Math.max(-0.5, -approachPct / 100) * 0.1 * REF.incomingDps * T / 1000;
  const mobility = Math.max(0, reactionValue + acc.mobility + approachValue);
  // In team mode the extra damage an ally deals thanks to this creature is
  // team offense, and healing given to allies is team resistance.
  const offense = acc.dmgMain + acc.dmgAoe + acc.dmgReserve + acc.allyBuff;
  resistance += acc.healAllies;
  const control = Math.max(0, acc.control);
  const totalValue = offense + acc.heal + control;
  // value produced per point of BASE energy: energy gains, drains and cooldown
  // accelerations all raise it.
  const energyComp = (totalValue / Math.max(1, baseEnergy)) * (1 + acc.energyDrained / Math.max(1, baseEnergy));
  const synergy = Math.max(0, acc.allyBuff + acc.healAllies);
  return {
    T, mode: modeId,
    components: { offense, resistance, control, energy: energyComp, mobility, synergy },
    detail: { dmgMain: acc.dmgMain, dmgAoe: acc.dmgAoe, dmgReserve: acc.dmgReserve, heal: acc.heal, shield: acc.shield, immunity: acc.immunity, ehp, energySpent: acc.energySpent, energyAvailable, casts: acc.casts, selfKo: acc.selfKo }
  };
}

// ---------------------------------------------------------------------------
// Public API.
//
// The base is NOT frozen: it is rebuilt from the creatures already authored
// in the universe being edited. A universe whose monsters are all stronger
// gets a higher base, so "100" always means "a typical rare of THIS universe"
// (110 mythic, 120 legendary by default, editable in the config).

const COMPONENTS_V1 = Object.freeze(["offense", "resistance", "control", "energy", "mobility", "synergy"]);

export function normalizeCaptureBalanceConfigV1(value) {
  if (!value || value.schema !== "capture-balance-config-v1")
    throw new TypeError("Réglages d'équilibrage invalides (schema capture-balance-config-v1 attendu)");
  const num = (v, f) => { const n = Number(v); if (!Number.isFinite(n)) throw new RangeError(f + " doit être un nombre"); return n; };
  for (const r of ["rare", "mythic", "legendary"]) num(value.rarityTargets?.[r], "rarityTargets." + r);
  for (const c of COMPONENTS_V1) if (num(value.weights?.[c], "weights." + c) < 0) throw new RangeError("weights." + c + " doit être positif");
  if (!Array.isArray(value.windowsMs) || value.windowsMs.length !== value.windowWeights?.length)
    throw new RangeError("windowsMs et windowWeights doivent avoir la même longueur");
  num(value.tolerance, "tolerance");
  return value;
}

export function captureBalanceRarityTargetV1(config, rarity) {
  return Number(config.rarityTargets?.[rarity ?? "rare"]) || Number(config.rarityTargets.rare) || 100;
}

// Defaults apply only to absent values: an explicit 0 is a valid rule.
function finiteOr(value, fallback) {
  if (value === undefined || value === null || value === "") return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

// `startFull` (universe rule metadata.combatResourceV1.startFull): every
// fight starts with a full bar, so the simulation does too.
function energyRulesOf(combatRules) {
  const max = finiteOr(combatRules?.maxEnergy, 12);
  return {
    max,
    initial: combatRules?.startFull === true ? max : finiteOr(combatRules?.initialEnergy, 0),
    startFull: combatRules?.startFull === true,
    // Interval 0 = no automatic recovery, like the combat runtime.
    chargeAmount: finiteOr(combatRules?.energyChargeIntervalMs, 1800) === 0 ? 0 : finiteOr(combatRules?.energyChargeAmount, 1),
    chargeIntervalMs: Number(combatRules?.energyChargeIntervalMs) || 1800
  };
}

function usable(record) {
  return record?.draft && record?.statValues && (record.loadout?.slots ?? []).some(slot => slot.skillId);
}

// Builds the comparison base from the universe's authored creatures.
// `records`: [{draft, statValues, loadout}]; `skillsById`: id -> definition.
export function buildCaptureBalanceReferenceV1({ records, skillsById, markersById = {}, statRegistry, combatRules, config }) {
  normalizeCaptureBalanceConfigV1(config);
  const pool = (records ?? []).filter(usable);
  const energyRules = energyRulesOf(combatRules);
  if (pool.length < (config.minimumReferenceCreatures ?? 3))
    return Object.freeze({ ok: false, count: pool.length, reason: "Pas assez de créatures terminées dans cet univers pour établir une moyenne (minimum " + (config.minimumReferenceCreatures ?? 3) + ")." });
  // Pass 1: the universe's own incoming damage per second (rare-equivalent).
  const factor = r => captureBalanceRarityTargetV1(config, r.draft.capture?.rarity) / captureBalanceRarityTargetV1(config, "rare");
  const wi30 = Math.max(0, config.windowsMs.findIndex(T => T >= 30000));
  const T30 = config.windowsMs[wi30] / 1000;
  const pass1 = pool.map(r => simulateCaptureCreatureBalanceV1({ creature: r, skillsById, markersById, statRegistry, energyRules, config, incomingDps: 3.5 }));
  const dps = Math.max(0.5, pass1.reduce((a, e, i) => a + e.results.duel[wi30].detail.dmgMain / T30 / factor(pool[i]), 0) / pool.length);
  const incomingDps = Math.round(dps * 100) / 100;
  const evals = pool.map(r => simulateCaptureCreatureBalanceV1({ creature: r, skillsById, markersById, statRegistry, energyRules, config, incomingDps }));
  const base = {};
  for (const modeId of Object.keys(config.modes)) {
    base[modeId] = config.windowsMs.map((T, wi) => {
      const comps = {};
      for (const c of COMPONENTS_V1) {
        if (c === "synergy") { comps[c] = incomingDps * (T / 1000) * 0.3 * Math.max(1, config.modes[modeId].activeAllies); continue; }
        const vals = evals.map((e, i) => e.results[modeId][wi].components[c] / factor(pool[i])).sort((a, b) => a - b);
        const trim = Math.floor(vals.length * (config.trimPct ?? 0.1));
        const kept = vals.slice(trim, vals.length - trim);
        comps[c] = Math.max(kept.reduce((a, b) => a + b, 0) / Math.max(1, kept.length), 1e-6);
      }
      return comps;
    });
  }
  return Object.freeze({ ok: true, count: pool.length, ids: pool.map(r => r.draft.id), incomingDps, energyRules, base });
}

function scoreOf(sim, reference, config) {
  const byComp = Object.fromEntries(COMPONENTS_V1.map(c => [c, 0]));
  const byMode = {}, byWindow = {};
  let total = 0;
  for (const [modeId, mode] of Object.entries(config.modes)) {
    let modeScore = 0;
    config.windowsMs.forEach((T, wi) => {
      const comps = sim.results[modeId][wi].components;
      const ws = COMPONENTS_V1.filter(c => !(c === "synergy" && !mode.activeAllies && !mode.allyReserves)).map(c => [c, config.weights[c]]);
      const wsum = ws.reduce((a, [, w]) => a + w, 0) || 1;
      let s = 0;
      for (const [c, w0] of ws) {
        const pts = 100 * (w0 / wsum) * Math.min(config.componentCap ?? 3, comps[c] / reference.base[modeId][wi][c]);
        s += pts;
        byComp[c] += pts * config.windowWeights[wi] * mode.weight;
      }
      byWindow[modeId + "-" + T / 1000 + "s"] = Math.round(s);
      modeScore += s * config.windowWeights[wi];
    });
    byMode[modeId] = Math.round(modeScore);
    total += modeScore * mode.weight;
  }
  return { total, byComp, byMode, byWindow };
}

// Static checks over every equipped skill, independent of the simulated AI
// (a skill the AI rarely picks must still be reported).
function lintEquippedSkillsV1({ record, skillsById, statRegistry, energyRules }) {
  const notes = new Set();
  const rules = statRulesV1(statRegistry, record.statValues?.values ?? {});
  const baseDR = rules.damageReduction;
  const maxEnergy = energyRules.max + rules.maxEnergy;
  for (const slot of record.loadout?.slots ?? []) {
    const def = skillsById[slot.skillId];
    if (!slot.skillId) continue;
    if (!def) { notes.add("Capacité introuvable : " + slot.skillId); continue; }
    const name = def.name ?? def.id;
    if ((def.energyCost ?? 0) > maxEnergy) notes.add(name + " coûte " + def.energyCost + " énergie, plus que le maximum (" + maxEnergy + ") : jamais utilisable.");
    else if ((def.energyCost ?? 0) === maxEnergy) notes.add(name + " coûte toute la barre d'énergie (" + maxEnergy + ").");
    const enemyRel = (def.targetRelations ?? ["enemy"]).includes("enemy");
    const walk = list => (list ?? []).forEach(e => {
      const st = e.status;
      const scope = e.targetScope ?? "target";
      const onEnemy = ["all_enemies", "all_enemy_reserves"].includes(scope) || (scope === "target" && enemyRel);
      if (st?.kind === "stat_modifier") {
        const rule = rules.byId[st.statId];
        const pts = st.modifierMode === "percent" ? rules.points(st.statId) * (st.percent ?? 0) / 100 : (st.deltaPoints ?? 0);
        const dr = pts * (rule?.damageReductionPctPerPoint || 0);
        if (!onEnemy && dr > 0 && baseDR + dr >= 100)
          notes.add(name + " : Défense portée à 100 % de réduction (invulnérabilité) pendant " + Math.round((st.durationMs ?? 0) / 1000) + " s.");
        const helps = pts > 0 && ((rule?.chargeTimeReductionPctPerPoint || 0) > 0 || (rule?.damagePctPerPoint || 0) > 0 || (rule?.damageReductionPctPerPoint || 0) > 0);
        if (onEnemy && helps) notes.add(name + " : donne +" + pts + " " + (rule?.label ?? st.statId) + " à l'adversaire (effet inversé ?).");
      }
      if (st?.kind === "outgoing_damage_modifier" && onEnemy && st.modifierPct > 0) notes.add(name + " : augmente les dégâts de l'adversaire (effet inversé ?).");
      if (st?.kind === "immunity" && !onEnemy && (st.durationMs ?? 0) >= 10000) notes.add(name + " : immunité de " + Math.round(st.durationMs / 1000) + " s.");
      if (e.kind === "knockout" && scope === "self") notes.add(name + " : met la créature KO (utile seulement en équipe).");
      if (e.tickEffect) walk([e.tickEffect]);
      walk(e.effects);
    });
    walk(def.effects);
    if (def.channeling) walk(def.channeling.effects);
  }
  return notes;
}

// Live evaluation of one creature against the universe base.
// `withSkillWeights`: also measure how many points each equipped skill brings
// (score drop when that slot is emptied).
export function evaluateCaptureCreatureBalanceV1({ record, reference, skillsById, markersById = {}, statRegistry, config, withSkillWeights = false }) {
  normalizeCaptureBalanceConfigV1(config);
  if (!reference?.ok) return Object.freeze({ ok: false, reason: reference?.reason ?? "Base de comparaison indisponible." });
  if (!usable(record)) return Object.freeze({ ok: false, reason: "Équipe au moins une capacité pour calculer l'équilibrage." });
  const args = { skillsById, markersById, statRegistry, energyRules: reference.energyRules, config, incomingDps: reference.incomingDps };
  const sim = simulateCaptureCreatureBalanceV1({ creature: record, ...args });
  const s = scoreOf(sim, reference, config);
  const rarity = record.draft.capture?.rarity ?? "rare";
  const target = captureBalanceRarityTargetV1(config, rarity);
  const score = Math.round(s.total);
  const delta = score - target;
  const verdict = Math.abs(delta) <= config.tolerance ? "balanced" : delta > 0 ? "strong" : "weak";
  let skillWeights = [];
  if (withSkillWeights) {
    skillWeights = (record.loadout.slots ?? []).filter(slot => slot.skillId).map(slot => {
      const without = { ...record, loadout: { ...record.loadout, slots: record.loadout.slots.map(o => o === slot ? { ...o, skillId: null } : o) } };
      const other = usable(without) ? scoreOf(simulateCaptureCreatureBalanceV1({ creature: without, ...args }), reference, config).total : 0;
      const def = skillsById[slot.skillId];
      return Object.freeze({ slotId: slot.id, skillId: slot.skillId, name: def?.name ?? slot.skillId, points: Math.round(s.total - other) });
    }).sort((a, b) => b.points - a.points);
  }
  return Object.freeze({
    ok: true, score, target, delta, verdict, rarity, tolerance: config.tolerance,
    byComp: Object.fromEntries(Object.entries(s.byComp).map(([k, v]) => [k, Math.round(v)])),
    byMode: s.byMode, byWindow: s.byWindow,
    notes: [...new Set([...lintEquippedSkillsV1({ record, skillsById, statRegistry, energyRules: reference.energyRules }), ...sim.notes])], missingSkills: sim.missing, skillWeights,
    referenceCount: reference.count
  });
}
