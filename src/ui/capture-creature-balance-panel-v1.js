// Panneau « Équilibrage » de l'éditeur de créature (Demo UI uniquement).
// Il n'a aucune autorité : il lit l'état de l'éditeur via des fonctions
// fournies, demande le calcul au domaine Balance Analysis
// (src/core/balance) et affiche le résultat. Il ne modifie jamais une
// créature. Les seuls réglages qu'il possède (cibles, tolérance, poids)
// sont des réglages d'univers, enregistrés dans les métadonnées de la base.
import {
  buildCaptureBalanceReferenceV1,
  evaluateCaptureCreatureBalanceV1,
  normalizeCaptureBalanceConfigV1
} from "../core/balance/capture-balance-evaluator-v1.js";

const COMPONENT_LABELS_V1 = Object.freeze({
  offense: "Puissance offensive",
  resistance: "Résistance, PV, soins",
  control: "Contrôle",
  energy: "Énergie et recharges",
  mobility: "Mobilité, esquive, blocage",
  synergy: "Synergies d'équipe"
});
const RARITY_LABELS_V1 = Object.freeze({ rare: "Rare", mythic: "Mythique", legendary: "Légendaire" });
const VERDICT_LABELS_V1 = Object.freeze({
  balanced: "Équilibrée",
  strong: "Au-dessus de la moyenne",
  weak: "En dessous de la moyenne"
});

// Universe settings stored in metadata: only these fields are overridable.
export function normalizeCaptureBalanceSettingsV1(value) {
  if (value == null) return null;
  if (typeof value !== "object" || Array.isArray(value)) throw new TypeError("balanceSettingsV1 doit être un objet");
  const out = {};
  const num = v => (Number.isFinite(Number(v)) && Number(v) >= 0 ? Number(v) : null);
  if (value.rarityTargets) {
    out.rarityTargets = {};
    for (const r of ["rare", "mythic", "legendary"]) { const n = num(value.rarityTargets[r]); if (n !== null) out.rarityTargets[r] = n; }
  }
  if (num(value.tolerance) !== null) out.tolerance = num(value.tolerance);
  if (value.weights) {
    out.weights = {};
    for (const c of Object.keys(COMPONENT_LABELS_V1)) { const n = num(value.weights[c]); if (n !== null) out.weights[c] = n; }
  }
  return out;
}

export function captureBalanceEffectiveConfigV1(baseConfig, settings) {
  const s = normalizeCaptureBalanceSettingsV1(settings) ?? {};
  return normalizeCaptureBalanceConfigV1({
    ...baseConfig,
    rarityTargets: { ...baseConfig.rarityTargets, ...(s.rarityTargets ?? {}) },
    tolerance: s.tolerance ?? baseConfig.tolerance,
    weights: { ...baseConfig.weights, ...(s.weights ?? {}) }
  });
}

function el(tag, props = {}, text) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "dataset") Object.assign(node.dataset, v);
    else node.setAttribute(k, v);
  }
  if (text !== undefined) node.textContent = text;
  return node;
}

function sameRefs(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
  return true;
}

/**
 * host: the [data-creature-balance] element.
 * readState(): {record, referenceRecords, skillsById, markersById,
 *   statRegistry, combatRules, universeLabel} — every value from the editor.
 * readSettings()/writeSettings(settings): universe overrides (metadata).
 */
export function mountCaptureCreatureBalancePanelV1({ host, badgeHost = null, baseConfig, readState, readSettings, writeSettings, debounceMs = 250 }) {
  if (!host) return Object.freeze({ refresh() {}, refreshNow() {} });
  let timer = null;
  let cache = { refs: null, config: null, rulesKey: null, reference: null };

  host.textContent = "";
  const summary = el("div", { class: "balance-summary", "data-balance-summary": "" });
  const gauge = el("div", { class: "balance-gauge", "aria-hidden": "true" });
  const gaugeFill = el("span", { class: "balance-gauge-mark" });
  const gaugeBand = el("span", { class: "balance-gauge-band" });
  gauge.append(gaugeBand, gaugeFill);
  const base = el("p", { class: "note", "data-balance-base": "" });
  const comps = el("ul", { class: "balance-components", "data-balance-components": "" });
  const modes = el("p", { class: "note", "data-balance-modes": "" });
  const skills = el("ol", { class: "balance-skills", "data-balance-skills": "" });
  const skillsTitle = el("p", { class: "balance-subtitle" }, "Poids de chaque capacité équipée (points perdus si on la retire)");
  const alerts = el("ul", { class: "balance-alerts", "data-balance-alerts": "" });
  const settings = el("details", { class: "balance-settings", "data-global-editor-control": "" });
  settings.append(el("summary", {}, "Réglages de l'équilibrage de cet univers"));
  const settingsNote = el("p", { class: "note" }, "La moyenne est toujours celle des créatures déjà créées dans cet univers. Ici tu choisis les cibles par rareté, la marge tolérée et le poids de chaque critère.");
  settings.append(settingsNote);
  const grid = el("div", { class: "grid two" });
  settings.append(grid);
  const inputs = {};
  const addInput = (key, label, step = "1") => {
    const input = el("input", { type: "number", min: "0", step, "data-balance-setting": key });
    const wrap = el("label", {}, label);
    wrap.append(input);
    grid.append(wrap);
    inputs[key] = input;
    input.addEventListener("change", onSettingsChange);
  };
  addInput("target-rare", "Cible Rare");
  addInput("target-mythic", "Cible Mythique");
  addInput("target-legendary", "Cible Légendaire");
  addInput("tolerance", "Marge tolérée (±)");
  for (const [c, label] of Object.entries(COMPONENT_LABELS_V1)) addInput("weight-" + c, "Poids " + label + " (%)");
  const reset = el("button", { type: "button", class: "secondary-action", "data-balance-settings-reset": "" }, "Revenir aux réglages par défaut");
  reset.addEventListener("click", () => { writeSettings(null); syncInputs(); refreshNow(); });
  settings.append(reset);
  host.append(summary, gauge, base, comps, modes, skillsTitle, skills, alerts, settings);

  function effectiveConfig() {
    return captureBalanceEffectiveConfigV1(baseConfig, readSettings());
  }
  function syncInputs() {
    const cfg = effectiveConfig();
    inputs["target-rare"].value = cfg.rarityTargets.rare;
    inputs["target-mythic"].value = cfg.rarityTargets.mythic;
    inputs["target-legendary"].value = cfg.rarityTargets.legendary;
    inputs.tolerance.value = cfg.tolerance;
    for (const c of Object.keys(COMPONENT_LABELS_V1)) inputs["weight-" + c].value = Math.round(cfg.weights[c] * 1000) / 10;
  }
  function onSettingsChange() {
    const weights = {};
    for (const c of Object.keys(COMPONENT_LABELS_V1)) weights[c] = Number(inputs["weight-" + c].value) / 100;
    writeSettings(normalizeCaptureBalanceSettingsV1({
      rarityTargets: { rare: inputs["target-rare"].value, mythic: inputs["target-mythic"].value, legendary: inputs["target-legendary"].value },
      tolerance: inputs.tolerance.value,
      weights
    }));
    refreshNow();
  }

  function referenceFor(state, config) {
    const refs = [...state.referenceRecords, state.statRegistry, ...Object.values(state.skillsById)];
    const rulesKey = JSON.stringify(state.combatRules ?? null);
    if (cache.reference && cache.config === config && cache.rulesKey === rulesKey && sameRefs(cache.refs, refs)) return cache.reference;
    const reference = buildCaptureBalanceReferenceV1({
      records: state.referenceRecords, skillsById: state.skillsById, markersById: state.markersById,
      statRegistry: state.statRegistry, combatRules: state.combatRules, config
    });
    cache = { refs, config, rulesKey, reference };
    return reference;
  }

  let lastConfigKey = null, lastConfig = null;
  function render() {
    timer = null;
    let state;
    try { state = readState(); } catch (error) { showMessage(error.message); return; }
    if (!state?.statRegistry) { showMessage("Chargement du registre de stats…"); return; }
    if (!state.record) { showMessage(state.recordError ?? "Fiche incomplète : impossible de calculer l'équilibrage pour l'instant."); return; }
    let config;
    try {
      const cfg = effectiveConfig();
      const key = JSON.stringify(cfg);
      if (key !== lastConfigKey) { lastConfigKey = key; lastConfig = cfg; }
      config = lastConfig;
    } catch (error) { showMessage(error.message); return; }
    const reference = referenceFor(state, config);
    const result = evaluateCaptureCreatureBalanceV1({
      record: state.record, reference, skillsById: state.skillsById, markersById: state.markersById,
      statRegistry: state.statRegistry, config, withSkillWeights: true
    });
    if (!result.ok) { showMessage(result.reason); return; }
    host.dataset.verdict = result.verdict;
    summary.textContent = "";
    const big = el("strong", { class: "balance-score", "data-balance-score": String(result.score) }, String(result.score));
    const sign = result.delta > 0 ? "+" : "";
    summary.append(big, el("span", { class: "balance-target" },
      " / cible " + result.target + " (" + (RARITY_LABELS_V1[result.rarity] ?? result.rarity) + ") · écart " + sign + result.delta),
    el("span", { class: "balance-verdict", "data-balance-verdict": result.verdict }, VERDICT_LABELS_V1[result.verdict]));
    // Gauge: 50 → 200, band = target ± tolerance.
    const pos = v => Math.max(0, Math.min(100, (v - 50) / 1.5));
    gaugeBand.style.left = pos(result.target - result.tolerance) + "%";
    gaugeBand.style.width = (pos(result.target + result.tolerance) - pos(result.target - result.tolerance)) + "%";
    gaugeFill.style.left = pos(result.score) + "%";
    base.textContent = "Comparée à la moyenne de " + reference.count + " créature" + (reference.count > 1 ? "s" : "") +
      " déjà créée" + (reference.count > 1 ? "s" : "") + " dans " + (state.universeLabel ?? "cet univers") +
      " (100 = rare moyen de cet univers). Recalculé à chaque modification.";
    comps.textContent = "";
    const weights = config.weights;
    const wsum = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
    for (const [c, label] of Object.entries(COMPONENT_LABELS_V1)) {
      const expected = Math.round(100 * weights[c] / wsum);
      const got = result.byComp[c];
      const li = el("li", { "data-balance-component": c });
      li.append(el("span", {}, label), el("strong", {}, got + " / " + expected));
      li.dataset.trend = got > expected + 3 ? "high" : got < expected - 3 ? "low" : "even";
      comps.append(li);
    }
    modes.textContent = "Duel : " + result.byMode.duel + " · Équipe : " + result.byMode.team + " · " +
      Object.entries(result.byWindow).map(([k, v]) => k.replace("duel-", "duel ").replace("team-", "équipe ") + " " + v).join(" · ");
    skills.textContent = "";
    // A skill whose removal does not lower the score weighs little in the
    // simulation (its energy is spent as well elsewhere): shown as such.
    for (const w of result.skillWeights)
      skills.append(el("li", { "data-balance-skill": w.skillId }, w.name + " : " + (w.points >= 2 ? "+" + w.points + " points" : "pèse peu")));
    alerts.textContent = "";
    for (const n of result.notes) alerts.append(el("li", {}, n));
    alerts.hidden = result.notes.length === 0;
    if (badgeHost) {
      badgeHost.hidden = false;
      badgeHost.dataset.verdict = result.verdict;
      badgeHost.textContent = "Équilibrage " + result.score + " / " + result.target + " · " + VERDICT_LABELS_V1[result.verdict];
    }
  }
  function showMessage(text) {
    host.dataset.verdict = "none";
    summary.textContent = text;
    gaugeFill.style.left = "-100%";
    for (const n of [base, comps, modes, skills, alerts]) n.textContent = "";
    if (badgeHost) badgeHost.hidden = true;
  }
  function refresh() {
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(render, debounceMs);
  }
  function refreshNow() {
    if (timer !== null) clearTimeout(timer);
    render();
  }
  syncInputs();
  return Object.freeze({ refresh, refreshNow, syncSettings: syncInputs });
}
