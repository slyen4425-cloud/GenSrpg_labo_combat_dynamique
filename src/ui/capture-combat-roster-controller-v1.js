import { createRosterSession } from "../core/combat/roster-session.js?v=summon-20261223";
import { normalizeCombatCommandDefinition } from "../contracts/combat-command-definition.js";

export function createCaptureCombatRosterControllerV1({
  session, rosterDefinition, fighterConfigs, skillIdsByCreature, skillIdsByRosterMember, visuals, recallCooldownMs, battleFormat = null, encourage = null, beforeActorChanged = () => {}, onActorChanged = () => {}, cancelActiveActionForForcedSwitch = () => {}
}) {
  const roster = createRosterSession({ combatSession: session, roster: rosterDefinition, fighterConfigs, recallCooldownMs, battleFormat, encourage, cancelActiveActionForForcedSwitch });
  let disposed = false;
  function activeMember(actorId) {
    const state = roster.snapshot()[actorId];
    return state?.members.find(member => member.id === state.activeMemberId) ?? null;
  }
  function project(actorId, result) {
    if (!result?.ok) return result;
    beforeActorChanged(actorId, result);
    if (["recalled", "team_defeated", "dismissed"].includes(result.outcome)) {
      visuals.setSlotVisible(actorId, false);
    } else if (["summoned", "ko_replaced", "switched", "forced_switched", "allied_relay", "encouraged"].includes(result.outcome)) {
      visuals.setCreatureFor(actorId, result.creatureId, { displayName: result.displayName });
      visuals.setSlotVisible(actorId, true);
    } else return result;
    onActorChanged(actorId, result);
    return result;
  }
  // Arrivals are projected after the resolving action has fully settled.
  session.registerSummonResolver?.({
    canSummon: options => !disposed && roster.canSummon(options),
    summon(options) {
      const result = roster.summonSupport(options);
      queueMicrotask(() => { if (!disposed) for (const arrival of result.arrivals) project(arrival.slotId, arrival); });
      return result;
    }
  });
  return Object.freeze({
    snapshot: () => roster.snapshot(),
    expiredSupports: () => disposed ? [] : roster.expiredSupports(),
    dismissSupport(actorId) {
      return disposed ? { ok: false, outcome: "disposed" } : project(actorId, roster.dismissSupport(actorId));
    },
    previewSkillOnTarget(options) { return disposed ? {ok:false,outcome:"disposed"} : roster.previewSkillOnTarget(options); },
    prepareSkillOnTarget(options) { return disposed ? {ok:false,outcome:"disposed"} : roster.prepareSkillOnTarget(options); },
    useSkillOnTarget(options) {
      if (disposed) return {ok:false,outcome:"disposed"};
      const result = roster.useSkillOnTarget(options);
      return ["forced_switched", "allied_relay"].includes(result.outcome) ? project(result.teamId,result) : result;
    },
    completeTimedSkillOnTarget(options) {
      if (disposed) return {ok:false,outcome:"disposed"};
      const result=roster.useSkillOnTarget(options);
      return ["forced_switched", "allied_relay"].includes(result.outcome) ? project(result.teamId,result) : result;
    },
    activeMember,
    isPresent: actorId => activeMember(actorId) !== null,
    skillIdsFor(actorId) {
      const member = activeMember(actorId);
      return member === null ? [] : skillIdsByRosterMember?.[actorId]?.[member.id] ?? skillIdsByCreature[member.creatureId] ?? [];
    },
    selectReserve(actorId, memberId) {
      return disposed ? { ok: false, outcome: "disposed" } : roster.selectReserve(actorId, memberId);
    },
    previewCommand(actorId, command) {
      if (disposed) return { ok: false, outcome: "disposed" };
      if (command.kind === "recall") {
        const preview = roster.previewRecall(actorId);
        return preview.ok ? session.previewCommand({ actorId, command }) : preview;
      }
      if (command.kind !== "switch") return session.previewCommand({ actorId, command });
      const preview = roster.previewSwitch(actorId);
      if (!preview.ok) return preview;
      const scoped = normalizeCombatCommandDefinition({ ...command, effect: { ...command.effect, rosterMemberId: preview.memberId } });
      return session.previewCommand({ actorId, command: scoped });
    },
    applyCommandResolution(resolution) {
      if (disposed) return { ok: false, outcome: "disposed" };
      if (!["recall", "summon", "switch"].includes(resolution?.commandKind)) return null;
      const actorId = resolution.actorId ?? resolution.events?.find(event => event.type === "command-complete")?.actorId;
      if (!resolution.ok || resolution.outcome !== "completed") return { ok: false, outcome: "command_not_completed" };
      return project(actorId, roster.applyCommandResolution(actorId, resolution));
    },
    encourageKnockedOut(actorId, memberId) {
      return disposed ? { ok: false, outcome: "disposed" } : project(actorId, roster.encourageKnockedOut(actorId, memberId));
    },
    replaceKnockedOut(actorId, options = undefined) {
      return disposed ? { ok: false, outcome: "disposed" } : project(actorId, roster.replaceKnockedOut(actorId, options));
    },
    previewSwitch(actorId) {
      return disposed ? { ok: false, outcome: "disposed" } : roster.previewSwitch(actorId);
    },
    transferReserve(fromActorId, toActorId, memberId) {
      return disposed ? { ok: false, outcome: "disposed" } : roster.transferReserveMember(fromActorId, toActorId, memberId);
    },
    dispose() { disposed = true; }
  });
}

// UI projects Roster Session snapshots and starts the canonical Runtime commands.
// It never replaces fighters or calculates command costs/timings itself.
export function mountCaptureCombatRosterPanelV1({
  root, controller, format, commands, session, getRuntime, isTransitionPending, setStatus,
  reserveTargetCandidates = () => [], onTargetReserve = () => false,
  // Réserve commune : places alliées dont le banc est ouvert à la place contrôlée.
  sharedReserveFrom = () => [],
  getCreatureDescriptor = () => null, getControlledActorId = () => format.localActorId
}) {
  const panel = root.querySelector("[data-combat-team-menu]");
  if (!panel) return Object.freeze({ render() {}, openForSkill() {}, openEnemyForSkill() {}, dispose() {} });
  const enemyCandidate = root.querySelector("[data-combat-enemy-reserves]");
  const enemyList = enemyCandidate?.querySelector?.("[data-combat-enemy-reserves-list]");
  const enemyPanel = enemyCandidate !== panel &&
    enemyCandidate?.tagName?.toLowerCase() === "details" && enemyList ? enemyCandidate : null;
  const enemyHost = enemyPanel ? enemyList : null;
  const enemySummary = enemyPanel?.querySelector("[data-combat-enemy-reserves-summary]") ?? null;
  const host = panel.querySelector("[data-combat-team-rosters]");
  const summary = panel.querySelector("[data-combat-team-summary]");
  let summaryLabel = summary.querySelector?.("[data-combat-team-summary-label]");
  if(!summaryLabel){
    summaryLabel=root.ownerDocument.createElement("span");
    summaryLabel.textContent=summary.textContent;
    summary.replaceChildren(summaryLabel);
  }
  const recallCountdown = summary.querySelector?.("[data-combat-recall-countdown]") ?? null;
  const buttons = [...panel.querySelectorAll("[data-combat-roster-command]")];
  const recallDuration = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 3 }).format(commands.switch.preparationMs / 1000)
    + " seconde" + (commands.switch.preparationMs === 1000 ? "" : "s");
  const recallNote = panel.querySelector("[data-combat-recall-note]");
  const baseRecallNote = `Gratuit. Rappel en ${recallDuration}, puis arrivée immédiate de la réserve sélectionnée. Ta créature reste ciblable pendant le rappel.`;
  if (recallNote) recallNote.textContent = baseRecallNote;
  // Pure presentation: reuse the existing Creature Descriptor icon for this exact roster member.
  // Missing/unknown artwork leaves the native text/PV row intact; no fake asset or second library.
  function attachPortrait(parent, creatureId, className) {
    let descriptor = null;
    try { descriptor = getCreatureDescriptor(creatureId); } catch { return false; }
    if (typeof descriptor?.iconUrl !== "string" || !descriptor.iconUrl.trim()) return false;
    const portrait = root.ownerDocument.createElement("img");
    portrait.className = className;
    portrait.src = descriptor.iconUrl;
    portrait.alt = "";
    portrait.loading = "lazy";
    portrait.decoding = "async";
    portrait.dataset.assetId = descriptor.id ?? creatureId;
    parent.append(portrait);
    return true;
  }
  // Summary portraits are a read-only projection of the same native roster;
  // never separate reserve selection, storage, or gameplay.
  function portraitStrip(summaryNode){
    if(!summaryNode)return null;
    const strip=root.ownerDocument.createElement('span');strip.className='hud-reserve-portraits';strip.setAttribute('aria-hidden','true');summaryNode.append(strip);return strip;
  }
  const allyStrip=portraitStrip(summary);
  const enemySummaryLabel=enemySummary?root.ownerDocument.createElement('span'):null;
  if(enemySummaryLabel){enemySummaryLabel.textContent=enemySummary.textContent;enemySummary.replaceChildren(enemySummaryLabel);}
  const enemyStrip=portraitStrip(enemySummary);
  function summaryPortrait(strip,member){
    if(!strip)return null;
    const holder=root.ownerDocument.createElement('span');holder.className='hud-reserve-portrait';
    if(!attachPortrait(holder,member.creatureId,'hud-reserve-portrait__image'))return null;
    holder.hidden=Boolean(member.active);strip.append(holder);return holder;
  }
  function paintSummaryPortrait(portrait,member){
    if(!portrait)return;
    if(portrait.hidden!==Boolean(member.active))portrait.hidden=Boolean(member.active);
    portrait.dataset.defeated=member.hp<=0?'true':'false';
    portrait.title=member.displayName+' · '+Math.round(member.hp)+' / '+Math.round(member.maxHp)+' PV';
  }
  const memberRefs = new Map();
  const benchGroups = new Map();
  const initial = controller.snapshot();
  host.replaceChildren();
  const alliedBattleTeam = format.teamOf(getControlledActorId());
  for (const actor of format.actors) {
    // The Rappel menu only owns our team's benches. Enemy reserves already
    // have their own distinct panel for skills that can legitimately hit them.
    if (actor.support || format.teamOf(actor.actorId) !== alliedBattleTeam) continue;
    const team = initial[actor.actorId];
    if (!team) continue;
    const group = root.ownerDocument.createElement("section");
    const title = root.ownerDocument.createElement("strong");
    title.textContent = actor.actorId === getControlledActorId() ? "Ta créature et sa réserve"
      : actor.teamId === format.teamOf(getControlledActorId()) ? "Allié et sa réserve" : "Adversaire et sa réserve";
    group.append(title);
    benchGroups.set(actor.actorId, group);
    for (const member of team.members) {
      // Every bench can be deliberately selected for a reserve-target skill.
      // Only the local bench remains a candidate for voluntary recall.
      const node = root.ownerDocument.createElement("button");
      node.type = "button";
      node.dataset.rosterMemberId = member.id;
      node.className = "combat-reserve-member";
      const hasPortrait = attachPortrait(node, member.creatureId, "combat-reserve-member__portrait");
      node.dataset.hasPortrait = hasPortrait ? "true" : "false";
      const label = root.ownerDocument.createElement("span");
      label.className = "combat-reserve-member__label";
      node.append(label);
      memberRefs.set(member.id, { actorId: actor.actorId, node, label, portrait:summaryPortrait(allyStrip,member) });
      group.append(node);
    }
    host.append(group);
  }
  // One native inspection row per enemy member; Roster Session owns every PV.
  const enemyRefs = new Map();
  let emptyEnemyBench = null;
  if (enemyPanel) {
    enemyHost.replaceChildren();
    for (const actor of format.actors) {
      if (actor.support === "summon" || actor.teamId === format.teamOf(getControlledActorId())) continue;
      const team = initial[actor.actorId];
      if (!team) continue;
      const group = root.ownerDocument.createElement("section");
      group.className = "combat-enemy-reserves__team";
      const title = root.ownerDocument.createElement("strong");
      title.textContent = actor.displayName ?? "Équipe adverse";
      group.append(title);
      for (const member of team.members) {
        const row = root.ownerDocument.createElement("button");
        row.type = "button";
        row.className = "combat-enemy-reserves__member";
        row.dataset.enemyReserveTeamId = actor.actorId;
        row.dataset.enemyReserveMemberId = member.id;
        const hasPortrait = attachPortrait(row, member.creatureId, "combat-enemy-reserves__portrait");
        row.dataset.hasPortrait = hasPortrait ? "true" : "false";
        const label = root.ownerDocument.createElement("span");
        label.className = "combat-enemy-reserves__name";
        const hp = root.ownerDocument.createElement("progress");
        hp.className = "combat-enemy-reserves__hp";
        const hpText = root.ownerDocument.createElement("small");
        hpText.className = "combat-enemy-reserves__value";
        row.append(label,hp,hpText);
        enemyRefs.set(actor.actorId+":"+member.id,{actorId:actor.actorId,memberId:member.id,row,label,hp,hpText,portrait:summaryPortrait(enemyStrip,member)});
        group.append(row);
      }
      enemyHost.append(group);
    }
    // Keep the native inspection shortcut reachable even when there is no bench.
    // No extra roster truth: the note reflects the same snapshot as its rows.
    emptyEnemyBench = root.ownerDocument.createElement("p");
    emptyEnemyBench.className = "combat-test-enemy-reserves__empty";
    emptyEnemyBench.textContent = "Aucune créature en réserve adverse.";
    enemyHost.append(emptyEnemyBench);
  }
  for (const button of buttons) {
    const command = commands[button.dataset.combatRosterCommand];
    button.textContent = command.name + (command.energyCost === 0 ? " · Gratuit" : " · " + command.energyCost + "⚡");
  }
  panel.hidden = false;
  function previewCommand(kind) {
    const runtime = getRuntime();
    if (!runtime || isTransitionPending() || runtime.hasActiveActionFor(getControlledActorId())) return { ok: false };
    if (kind === "switch") return controller.previewCommand(getControlledActorId(), commands[kind]);
    if (runtime.hasActiveAction) return { ok: false };
    if (kind === "recall") return controller.previewCommand(getControlledActorId(), commands[kind]);
    const team = controller.snapshot()[getControlledActorId()];
    const active = team?.activeMemberId !== null;
    const reserve = team?.members.find(m => m.id === team.selectedReserveMemberId);
    if (kind === "recall" ? !active : active || !reserve || reserve.hp <= 0) return { ok: false };
    return session.previewCommand({ actorId: getControlledActorId(), command: commands[kind] });
  }
  function render() {
    const state = controller.snapshot();
    const targetableReserveKeys = new Set(reserveTargetCandidates().map(candidate =>
      candidate.targetRef.teamId + ":" + candidate.targetRef.memberId
    ));
    const localTeamId = format.teamOf(getControlledActorId());
    const count = format.actors.filter(actor => !actor.support && actor.teamId === localTeamId)
      .reduce((n, actor) => n + (state[actor.actorId]?.members.length ?? 0), 0);
    summaryLabel.textContent = "Rappel · " + count + " monstre" + (count > 1 ? "s" : "");
    for (const team of Object.values(state)) for (const member of team.members) {
      const ref = memberRefs.get(member.id);
      if (!ref) continue;
      // A shared-reserve member keeps its button; only its bench (group) follows the Roster.
      if (ref.actorId !== team.id && benchGroups.has(team.id)) {
        ref.actorId = team.id;
        benchGroups.get(team.id).append(ref.node);
      }
      paintSummaryPortrait(ref.portrait,member);
      ref.label.textContent = member.displayName + " · " + Math.round(member.hp) + "/" + Math.round(member.maxHp) + " PV · "
        + (member.permanentLoss ? "Mort définitive" : member.hp <= 0 ? "KO" : member.active ? "Actif" : "Réserve");
      // The Roster preview is authoritative: the allied relay may target KO,
      // whereas ordinary reserve skills never expose KO as a candidate.
      const availableForSkill = !member.active &&
        targetableReserveKeys.has(ref.actorId + ":" + member.id);
      ref.node.dataset.skillReserveCandidate = availableForSkill ? "true" : "false";
      const busy = isTransitionPending() || Boolean(getRuntime()?.hasActiveActionFor(getControlledActorId()));
      const recallCandidate = (ref.actorId === getControlledActorId() ||
        sharedReserveFrom(getControlledActorId()).includes(ref.actorId)) && !member.active && member.hp > 0;
      ref.node.disabled = busy || !(availableForSkill || recallCandidate);
      if (ref.actorId === getControlledActorId()) {
        ref.node.setAttribute("aria-pressed", member.selected ? "true" : "false");
      }
    }
    if (enemyPanel) {
      let benchCount = 0;
      for (const ref of enemyRefs.values()) {
        const member = state[ref.actorId]?.members.find(x=>x.id===ref.memberId);
        if (!member) { ref.row.hidden = true; continue; }
        paintSummaryPortrait(ref.portrait,member);
        ref.row.hidden = Boolean(member.active);
        if (member.active) continue;
        benchCount++;
        const maxHp = Math.max(1,Number(member.maxHp)||1);
        const hp = Math.max(0,Math.min(maxHp,Number(member.hp)||0));
        ref.label.textContent = member.displayName;
        ref.hp.max = maxHp;
        ref.hp.value = hp;
        ref.hpText.textContent = member.permanentLoss ? "Mort définitive" : hp<=0 ? "KO · 0 / "+Math.round(maxHp)+" PV" :
          Math.round(hp)+" / "+Math.round(maxHp)+" PV";
        const available = hp>0 && targetableReserveKeys.has(ref.actorId+":"+ref.memberId);
        const busy = isTransitionPending() || Boolean(getRuntime()?.hasActiveActionFor(getControlledActorId()));
        ref.row.disabled = busy || !available;
        ref.row.dataset.skillReserveCandidate = available?"true":"false";
        ref.row.dataset.defeated = hp<=0?"true":"false";
        ref.row.title = available ? "Toucher pour cibler "+member.displayName :
          "PV de "+member.displayName+" · une capacité ciblant la réserve est requise";
      }
      enemyPanel.hidden = false;
      if (emptyEnemyBench) emptyEnemyBench.hidden = benchCount !== 0;
      if(enemySummaryLabel)enemySummaryLabel.textContent="Réserves adverses · "+benchCount;
    }
    const remainingMs = state[getControlledActorId()]?.voluntarySwitchCooldownRemainingMs ?? 0;
    if (recallCountdown) {
      const seconds = Math.ceil(remainingMs / 1000);
      const visible = seconds > 0;
      const text = visible ? seconds + " s" : "";
      if (recallCountdown.textContent !== text) recallCountdown.textContent = text;
      if (recallCountdown.hidden !== !visible) recallCountdown.hidden = !visible;
      const accessibilityLabel = visible ? "Rappel : encore " + seconds + " secondes" : "";
      if (recallCountdown.getAttribute?.("aria-label") !== accessibilityLabel) {
        recallCountdown.setAttribute("aria-label", accessibilityLabel);
      }
    }
    buttons.forEach(button => { button.disabled = !previewCommand(button.dataset.combatRosterCommand).ok; });
  }
  function onClick(event) {
    const reserve = event.target.closest?.("[data-roster-member-id]");
    if (reserve && !reserve.disabled) {
      const memberRef = memberRefs.get(reserve.dataset.rosterMemberId);
      if (memberRef && reserve.dataset.skillReserveCandidate === "true") {
        if (onTargetReserve({scope:"reserve",teamId:memberRef.actorId,memberId:reserve.dataset.rosterMemberId})) {
          panel.open=false;
          render(); return;
        }
      }
      if (!memberRef) return;
      if (memberRef.actorId !== getControlledActorId()) {
        if (!sharedReserveFrom(getControlledActorId()).includes(memberRef.actorId)) return;
        // Same native switch afterwards; only the bench owner changes, never the member.
        const runtime = getRuntime();
        if (!runtime || isTransitionPending() || runtime.hasActiveActionFor(getControlledActorId())) return;
        // Only the bench may be empty or unusable: KO, lock or recall cooldown still forbid the switch.
        const ready = controller.previewSwitch(getControlledActorId());
        if (!ready.ok && !["no_reserve_selected", "reserve_ko", "member_already_active"].includes(ready.outcome)) return;
        if (!controller.transferReserve(memberRef.actorId, getControlledActorId(), reserve.dataset.rosterMemberId).ok) return;
      }
      const result = controller.selectReserve(getControlledActorId(), reserve.dataset.rosterMemberId);
      if (result.ok) {
        // Selecting a living replacement immediately executes the SAME native
        // switch command as the existing explicit button, then closes the picker.
        // If switching is blocked, keep the selection and the menu available.
        const preview = previewCommand("switch");
        if (preview.ok) {
          const switched = getRuntime().startCommand({
            actorId:getControlledActorId(),command:preview.action.command
          });
          if (switched.ok) {
            panel.open=false;
            setStatus("Rappel et invocation en préparation…", "accent");
            render(); return;
          }
        }
        setStatus(`Réserve sélectionnée. Lance Rappel et invocation dès que possible : remplacement gratuit après ${recallDuration}.`, "info");
      }
      render(); return;
    }
    const button = event.target.closest?.("[data-combat-roster-command]");
    if (!button || button.disabled) return;
    const kind = button.dataset.combatRosterCommand;
    const preview = previewCommand(kind);
    if (!preview.ok) return;
    const result = getRuntime().startCommand({ actorId: getControlledActorId(), command: preview.action.command });
    setStatus(result.ok ? commands[kind].name + " en préparation…" : "Commande indisponible : " + result.outcome, result.ok ? "accent" : "warn");
    if(result.ok)panel.open=false;
    render();
  }
  function onEnemyClick(event) {
    const row = event.target.closest?.("[data-enemy-reserve-member-id]");
    if (!row || row.disabled || row.dataset.skillReserveCandidate!=="true") return;
    const member = enemyRefs.get(row.dataset.enemyReserveTeamId+":"+row.dataset.enemyReserveMemberId);
    if (!member) return;
    if (onTargetReserve({scope:"reserve",teamId:member.actorId,memberId:member.memberId})) {
      enemyPanel.open=false;
      render();
    }
  }
  panel.addEventListener("click",onClick);
  enemyPanel?.addEventListener("click",onEnemyClick);
  return Object.freeze({
    render,
    openForSkill(){panel.hidden=false;panel.open=true;if(enemyPanel)enemyPanel.open=false;render();},
    openEnemyForSkill(){
      if(enemyPanel){enemyPanel.hidden=false;enemyPanel.open=true;panel.open=false;}
      else {panel.hidden=false;panel.open=true;}
      render();
    },
    dispose(){
      panel.removeEventListener("click",onClick);
      enemyPanel?.removeEventListener("click",onEnemyClick);
      // Remove only the mounted projection; keep the native summary label and
      // countdown. replaceChildren is also the panel's existing mount API.
      if(allyStrip)summary.replaceChildren(...Array.from(summary.children).filter(node=>node!==allyStrip));
      if(enemyStrip)enemySummary.replaceChildren(...Array.from(enemySummary.children).filter(node=>node!==enemyStrip));
      memberRefs.clear();enemyRefs.clear();
    }
  });
}
