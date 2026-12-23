import { normalizeCaptureBattleSetupEditorDraftV1, CAPTURE_COMBAT_REFERENCE_SPEED_V1, CAPTURE_MAX_ACTIVE_SLOTS_V1 } from "../contracts/capture-battle-setup-editor-draft-v1.js";
import { exportCaptureEditorDraftsToCombatExportV3 } from "../adapters/input/capture/capture-editor-exporter-v3.js";
import { applyCaptureCombatRulesToCreatureDraftV1 } from "../adapters/input/capture/capture-combat-rules-overlay-v1.js";
import { resolveCaptureSkillSaveModeV1 } from "./capture-editor-skill-save-mode-v1.js";
import { resolveCaptureCreatureSaveModeV1 } from "./capture-editor-creature-save-mode-v1.js";

export const CAPTURE_COMBAT_TEST_MAX_TEAM_SIZE_V1 = 6;
// Reuse Combat's exact same author drafts and native progression/exporter.
// A real session can pass the explicit species levels it owns; absence keeps
// the historical isolated editor Tester unchanged. This projection does not
// persist any level back into authored creature definitions.
export function resolveCaptureCombatCreatureLevelsV1({
 localCreatureIds,opponentCreatureIds,previewLevel=20,creatureLevelsById
}={}){
 if(!Number.isSafeInteger(previewLevel)||previewLevel<1)
  throw new RangeError('Combat previewLevel must be a positive safe integer');
 if(!Array.isArray(localCreatureIds)||!Array.isArray(opponentCreatureIds)||
   !localCreatureIds.length||!opponentCreatureIds.length)
  throw new TypeError('Combat participant creature IDs required');
 const ids=[...new Set([...localCreatureIds,...opponentCreatureIds])];
 for(const id of ids)
  if(typeof id!=='string'||!id.trim())
   throw new TypeError('Combat participant creature ID required');
 if(creatureLevelsById===undefined)
  return new Map(ids.map(id=>[id,previewLevel]));
 if(!creatureLevelsById||typeof creatureLevelsById!=='object'||
   Array.isArray(creatureLevelsById)||Object.getPrototypeOf(creatureLevelsById)!==Object.prototype)
  throw new TypeError('Explicit Combat creatureLevelsById object required');
 const supplied=Object.keys(creatureLevelsById);
 if(supplied.length!==ids.length||supplied.some(id=>!ids.includes(id)))
  throw new RangeError('Combat creatureLevelsById must match every participating creature exactly');
 return new Map(ids.map(id=>{
  const level=creatureLevelsById[id];
  if(!Number.isSafeInteger(level)||level<1)
   throw new RangeError('Invalid Combat creature level for '+id+'; expected positive safe integer');
  return [id,level];
 }));
}


// An Adventure team may hold a playable hero plus six allies (7 members).
export const CAPTURE_ADVENTURE_MAX_LOCAL_TEAM_SIZE_V1 = 7;
function teamIds(ids, label, configuredCreatures, max = CAPTURE_COMBAT_TEST_MAX_TEAM_SIZE_V1) {
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > max) {
    throw new RangeError(label + " doit contenir de 1 à " + max + " créatures.");
  }
  for (const id of ids) {
    if (!configuredCreatures.has(id)) throw new RangeError("Créature du test introuvable : " + id);
  }
  return ids;
}

function teamSlots(ids, activeCount, prefix, configuredCreatures, allyControlMode = "ai") {
  return Array.from({ length: activeCount }, (_, slotIndex) => {
    const actorId = prefix + "-" + (slotIndex + 1);
    const members = ids.flatMap((creatureId, memberIndex) => memberIndex % activeCount === slotIndex
      ? [{ id: prefix + "-member-" + (memberIndex + 1), creatureId, displayName: configuredCreatures.get(creatureId).draft.displayName }]
      : []);
    return {
      actorId,
      creatureId: members[0].creatureId,
      displayName: members[0].displayName,
      controllerId: prefix === "opponent" ? "ai-enemy" : slotIndex === 0 || allyControlMode === "solo" ? "human-local" : "ai-ally",
      roster: { activeMemberId: members[0].id, members }
    };
  });
}

// Scenario assembly reads the active libraries; actors/members identify occurrences,
// while definitions, planned loadouts and stat values keep their canonical IDs.
export function buildCaptureEditorCombatTestV1({
  configuredCreatures, configuredSkills, localCreatureIds, opponentCreatureIds,
  activePerTeam, arenaId, combatRules, skillSpeedMultiplier = CAPTURE_COMBAT_REFERENCE_SPEED_V1, recallPreparationMs,
  allyControlMode = "ai", gameOptions,
  statRegistry = null, progressionRules = null,
  previewLevel = 20, creatureLevelsById,
  maxLocalTeamSize = CAPTURE_COMBAT_TEST_MAX_TEAM_SIZE_V1
}) {
  if (![CAPTURE_COMBAT_TEST_MAX_TEAM_SIZE_V1, CAPTURE_ADVENTURE_MAX_LOCAL_TEAM_SIZE_V1].includes(maxLocalTeamSize)) {
    throw new RangeError("Taille maximale de l’équipe locale invalide.");
  }
  if (!Number.isSafeInteger(previewLevel) || previewLevel < 1) {
    throw new RangeError("Le niveau du combat de test doit être un entier positif sûr.");
  }
  const local = teamIds(localCreatureIds, "L’équipe locale", configuredCreatures, maxLocalTeamSize);
  const opponent = teamIds(opponentCreatureIds, "L’équipe adverse", configuredCreatures);
  // activePerTeam: one number for both sides, or {local, opponent} (4 against 1).
  const requested = activePerTeam !== null && typeof activePerTeam === "object"
    ? activePerTeam : { local: activePerTeam, opponent: activePerTeam };
  const localCount = Number(requested.local), opponentCount = Number(requested.opponent);
  if (!["ai", "solo"].includes(allyControlMode)) {
    throw new RangeError("Mode de contrôle allié invalide");
  }
  for (const [count, team] of [[localCount, local], [opponentCount, opponent]]) {
    if (!Number.isInteger(count) || count < 1 || count > CAPTURE_MAX_ACTIVE_SLOTS_V1 || count > team.length) {
      throw new RangeError("Choisis de 1 à " + CAPTURE_MAX_ACTIVE_SLOTS_V1 + " créatures actives, sans dépasser la taille de chaque équipe.");
    }
  }
  // Solo control alternates between exactly two local fighters.
  if (allyControlMode === "solo" && localCount !== 2) {
    throw new RangeError("Le contrôle solo demande exactement 2 combattants de ton côté.");
  }
  const levels=resolveCaptureCombatCreatureLevelsV1({
    localCreatureIds:local,opponentCreatureIds:opponent,
    previewLevel,creatureLevelsById
  });
  const records = [...new Set([...local, ...opponent])].map(id => configuredCreatures.get(id));
  const battleSetup = normalizeCaptureBattleSetupEditorDraftV1({
    schema: "capture-battle-setup-editor-draft-v1", id: "capture-human-preview",
    localActorId: "local-1", arenaId, skillSpeedMultiplier,
    ...(recallPreparationMs === undefined ? {} : { recallPreparationMs }),
    ...(gameOptions === undefined ? {} : { gameOptions }),
    teams: [
      { id: "local-team", slots: teamSlots(local, localCount, "local", configuredCreatures, allyControlMode) },
      { id: "enemy-team", slots: teamSlots(opponent, opponentCount, "opponent", configuredCreatures) }
    ]
  });
  return exportCaptureEditorDraftsToCombatExportV3({
    battleSetup,
    // Ephemeral combat-only projection: never change configuredCreatures or exported authored drafts.
    creatureDrafts: records.map(record => applyCaptureCombatRulesToCreatureDraftV1({
      creatureDraft: { ...record.draft, level: levels.get(record.draft.id) }, combatRules
    })),
    skillDrafts: [...configuredSkills.values()],
    loadouts: records.map(record => record.loadout),
    ...(statRegistry === null ? {} : { statRegistry, statValues: records.map(r => r.statValues).filter(Boolean) }),
    ...(progressionRules === null ? {} : { progressionRules }),
    metadata: { editor: "capture-human-v2" }
  });
}

// A synchronous transaction in the existing owners lets creature validation see
// the pending skill. No render/async work occurs until the whole export succeeds.
export function prepareCaptureEditorCombatEditsV1({
  configuredSkills, configuredCreatures, selectedSkillId, selectedCreatureId,
  readSkillDraft, readCreatureRecord, buildExport
}) {
  let skillDraft = null, creatureRecord = null;
  let previousSkill, previousCreature, skillStaged = false, creatureStaged = false;
  try {
    skillDraft = readSkillDraft();
    if (skillDraft !== null) {
      resolveCaptureSkillSaveModeV1({ intent: selectedSkillId === skillDraft.id ? "update" : "create", draftId: skillDraft.id, configuredSkillIds: [...configuredSkills.keys()] });
      previousSkill = configuredSkills.get(skillDraft.id);
      configuredSkills.set(skillDraft.id, skillDraft);
      skillStaged = true;
    }
    creatureRecord = readCreatureRecord();
    if (creatureRecord !== null) {
      resolveCaptureCreatureSaveModeV1({ intent: selectedCreatureId === null ? "create" : "update", draftId: creatureRecord.draft.id, selectedCreatureId, configuredCreatureIds: [...configuredCreatures.keys()] });
      previousCreature = configuredCreatures.get(creatureRecord.draft.id);
      configuredCreatures.set(creatureRecord.draft.id, creatureRecord);
      creatureStaged = true;
    }
    const exported = buildExport();
    return Object.freeze({ exported, skillDraft, creatureRecord });
  } catch (error) {
    if (creatureStaged) {
      if (previousCreature === undefined) configuredCreatures.delete(creatureRecord.draft.id);
      else configuredCreatures.set(creatureRecord.draft.id, previousCreature);
    }
    if (skillStaged) {
      if (previousSkill === undefined) configuredSkills.delete(skillDraft.id);
      else configuredSkills.set(skillDraft.id, previousSkill);
    }
    throw error;
  }
}

export function mountCaptureEditorCombatTeamControlsV1({ root, configuredCreatures, getSelectedCreatureId, groupCreatures = null,
  getUniverseActiveSlots = () => 1, getMaxActive = () => CAPTURE_MAX_ACTIVE_SLOTS_V1, isListed = () => true }) {
  const localCount = root.querySelector("[data-test-local-team-size]");
  const opponentCount = root.querySelector("[data-test-opponent-team-size]");
  const active = root.querySelector("[data-active-per-team]");
  const allyControl = root.querySelector("[data-test-ally-control-mode]");
  const localSelects = [...root.querySelectorAll("[data-test-local-creature]")];
  const opponentSelects = [...root.querySelectorAll("[data-test-opponent-creature]")];
  const members = [...root.querySelectorAll("[data-test-team-member]")];
  // Optional PNJ guests (pages without these fields simply have none).
  const guestControls = ["local","opponent"].map(side => ({side,
    count: root.querySelector(`[data-test-guest-count="${side}"]`),
    creature: root.querySelector(`[data-test-guest-creature="${side}"]`),
    member: root.querySelector(`[data-test-guest-member="${side}"]`)
  })).filter(control => control.count && control.creature);
  if (!localCount || !opponentCount || !active || localSelects.length !== 5 || opponentSelects.length !== 6) {
    throw new Error("Contrôles des équipes de test incomplets.");
  }
  const listeners = [];
  let disposed = false;
  // Empty choice = the universe's own « fighters on screen per side » rule.
  const requestedActive = () => Math.min(active.value === "" ? Number(getUniverseActiveSlots()) : Number(active.value), getMaxActive());
  function syncVisibility() {
    for (const control of guestControls)
      if (control.member) control.member.hidden = Number(control.count.value) === 0;
    for (const member of members) {
      const size = Number(member.dataset.testTeam === "local" ? localCount.value : opponentCount.value);
      member.hidden = Number(member.dataset.testTeamIndex) >= size;
    }
    // Fighters on screen per side, capped by each team's size (4 against 1 is valid).
    const largest = Math.max(Number(localCount.value), Number(opponentCount.value));
    const most = getMaxActive();
    for (const option of active.options) {
      option.disabled = Number(option.value) > Math.min(largest, most);
      option.hidden = Number(option.value) > most;
    }
    if (Number(active.value) > Math.min(largest, most)) active.value = String(Math.min(largest, most));
    const universeOption = [...active.options].find((option) => option.value === "");
    if (universeOption) universeOption.textContent = "Comme l’univers (" + Number(getUniverseActiveSlots()) + " par camp)";
    // Solo control switches between exactly two local fighters; larger teams keep AI allies.
    if (allyControl) allyControl.disabled = Math.min(requestedActive(), Number(localCount.value)) !== 2;
  }
  function refresh() {
    if (disposed) return;
    for (const select of [...localSelects, ...opponentSelects, ...guestControls.map(c => c.creature)]) {
      const previous = select.value;
      select.textContent = "";
      const listed = [...configuredCreatures.values()].filter(record => isListed(record.draft.id));
      // Reuse the creature-library grouping owner; no parallel type catalog.
      // The optional flat mode preserves older standalone clients.
      if (groupCreatures) {
        for (const group of groupCreatures(listed)) {
          const optgroup = root.ownerDocument.createElement("optgroup");
          optgroup.label = group.label;
          for (const entry of group.entries) {
            const option = root.ownerDocument.createElement("option");
            option.value = entry.id;
            option.textContent = entry.name + " · " + entry.id;
            optgroup.append(option);
          }
          select.append(optgroup);
        }
      } else {
        for (const record of listed) {
          const option = root.ownerDocument.createElement("option");
          option.value = record.draft.id;
          option.textContent = record.draft.displayName + " · " + record.draft.id;
          select.append(option);
        }
      }
      select.value = listed.some(record => record.draft.id === previous) ? previous : listed[0]?.draft.id ?? "";
    }
    const current = root.querySelector("[data-test-current-creature]");
    if (current) current.textContent = configuredCreatures.get(getSelectedCreatureId())?.draft.displayName ?? "Créature en cours d’édition";
    syncVisibility();
  }
  for (const select of [localCount, opponentCount, active, ...guestControls.map(c => c.count)]) {
    select.addEventListener("change", syncVisibility);
    listeners.push(() => select.removeEventListener("change", syncVisibility));
  }
  refresh();
  return Object.freeze({
    refresh,
    syncUniverseRules: syncVisibility,
    renameCreatureId(oldId, newId) {
      const selects = [...localSelects, ...opponentSelects, ...guestControls.map(c => c.creature)];
      const previous = selects.map((select) => select.value);
      refresh();
      selects.forEach((select, index) => {
        if (previous[index] === oldId) select.value = newId;
      });
    },
    readGuests() {
      return Object.fromEntries(guestControls.map(control => [control.side,
        Array.from({length: Number(control.count.value)}, () => ({speciesId: control.creature.value}))]));
    },
    read() {
      const localActive = Math.min(requestedActive(), Number(localCount.value));
      const opponentActive = Math.min(requestedActive(), Number(opponentCount.value));
      // A universe without the form's default creature: the first listed one fights.
      const current = getSelectedCreatureId();
      const first = configuredCreatures.has(current) ? current
        : [...configuredCreatures.keys()].find(id => isListed(id)) ?? current;
      return {
        localCreatureIds: [first, ...localSelects.map(s => s.value)].slice(0, Number(localCount.value)),
        opponentCreatureIds: opponentSelects.map(s => s.value).slice(0, Number(opponentCount.value)),
        // A plain number when both sides field as many fighters (4 against 1 otherwise).
        activePerTeam: localActive === opponentActive ? localActive : { local: localActive, opponent: opponentActive },
        ...(allyControl?.value === "solo" && localActive === 2 ? { allyControlMode: "solo" } : {})
      };
    },
    dispose() { if (disposed) return; disposed = true; listeners.splice(0).forEach(remove => remove()); }
  });
}

// A combat test may use a previously saved creature when the separate
// creature editor has an incomplete evolution target. This never repairs,
// stages or saves the invalid draft; the explicit creature save keeps its
// original strict validation.
export function shouldTestSavedCreatureWhenEvolutionIncompleteV1({
  selectedCreatureId,
  hasUnsavedCreatureChanges,
  evolutionEnabled,
  evolutionTargetId,
  configuredCreatures
}) {
  return hasUnsavedCreatureChanges === true &&
    typeof selectedCreatureId === "string" &&
    configuredCreatures?.has?.(selectedCreatureId) === true &&
    evolutionEnabled === true &&
    String(evolutionTargetId ?? "").trim() === "";
}
