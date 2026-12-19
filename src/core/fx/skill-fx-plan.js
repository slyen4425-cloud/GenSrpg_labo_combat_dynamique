export function planSkillPreparationFx({
  action,
  actorSlot = "player"
}) {
  if (!action?.skill) {
    return Object.freeze([]);
  }

  return Object.freeze([
    Object.freeze({
      type: "cast",
      skillId: action.skill.id,
      // A trail needs the PRE-CHARGE source/target coordinates. The renderer
      // owns presentation geometry; effects and collision stay with Runtime.
      ...((action.skill.effects ?? []).some(effect =>
        effect.kind === "persistent_zone" && Number.isInteger(effect.trailIndex))
        ? {trailPath: true, targetSlot: action.targetId} : {}),
      ...(action.skill.echoSourceSkillId ? {shadowEcho:true} : {}),
      actorSlot,
      ...(action.skill.channeling ? {holdUntilCancelled:true} : {}),
      ...(action.chargeState ? {sizeMultiplier:action.chargeState.sizeMultiplier} : {}),
      durationMs: Math.max(
        0,
        Number(action.chargeState ? action.releaseAtMs : action.preparationMs) || 0
      )
    })
  ]);
}

export function planSkillReleaseFx({
  action,
  actorSlot = "player",
  targetSlot = "opponent"
}) {
  if (
    !action?.skill ||
    !["projectile", "beam"].includes(action.skill.form)
  ) {
    return Object.freeze([]);
  }

  return Object.freeze([
    Object.freeze({
      type: action.skill.form,
      skillId: action.skill.id,
      ...(action.skill.echoSourceSkillId ? {shadowEcho:true} : {}),
      element: action.skill.element ?? null,
      fromSlot: actorSlot,
      targetSlot,
      ...(action.chargeState ? {sizeMultiplier:action.chargeState.sizeMultiplier} : {}),
      ...(Number(action.skill.projectileClash?.power) > 0
        ? { projectilePower: action.skill.projectileClash.power }
        : {}),
      ...(action.skill.projectileTargeting === "expanding_wave"
        ? { expandingWave: action.skill.expandingWave }
        : {}),
      ...(action.skill.projectileTargeting === "stampede"
        ? { stampede: action.skill.stampede }
        : {}),
      ...(action.skill.projectileTargeting === "salvo"
        ? { salvo: action.skill.salvo }
        : {}),
      ...(action.mirrorReturn?.contactPoint ? { fromPoint: action.mirrorReturn.contactPoint } : {}),
      delayMs: 0,
      durationMs: Math.max(0, Number(action.travelMs) || 0)
    })
  ]);
}

export function planSkillFx({
  resolution,
  actorSlot = "player",
  targetSlot = "opponent"
}) {
  if (!resolution?.ok || !Array.isArray(resolution.events)) {
    return Object.freeze([]);
  }

  const release = resolution.events.find((item) => item.type === "skill-release");
  const arrive = resolution.events.find((item) => item.type === "skill-arrive");

  if (
    !release ||
    !arrive ||
    !["projectile", "beam"].includes(release.form)
  ) {
    return Object.freeze([]);
  }

  const delayMs = Math.max(0, Number(release.atMs) || 0);
  const durationMs = Math.max(0, (Number(arrive.atMs) || 0) - delayMs);

  return Object.freeze([
    Object.freeze({
      type: release.form,
      ...(release.skillId ? { skillId: release.skillId } : {}),
      element: release.element ?? null,
      fromSlot: actorSlot,
      targetSlot,
      delayMs,
      durationMs
    })
  ]);
}


export function planSkillOutcomeFx({
  resolution,
  actorSlot = "player",
  targetSlot = "opponent"
}) {
  if (!resolution?.ok) {
    return Object.freeze([]);
  }

  if (resolution.outcome === "evaded") {
    return Object.freeze([
      Object.freeze({
        type: "miss",
        targetSlot,
        durationMs: 650
      })
    ]);
  }
  // The Combat Damage owner marked this actual 0-HP-loss impact as blocked
  // by an active intangible status. Only then show the player's reason.
  const hitEvents = resolution.events?.filter(event =>
    event.type === "hit" && event.actorId === resolution.targetId) ?? [];
  if (resolution.outcome === "hit" &&
      hitEvents.some(event => event.intangibleProtection === true) &&
      !hitEvents.some(event => Number(event.appliedDamage) > 0)) {
    return Object.freeze([Object.freeze({
      type: "miss", targetSlot, label: "IMMATÉRIEL", durationMs: 850
    })]);
  }

  if (resolution.channelingStart === true ||
    (resolution.events?.some(e=>e.type==="scheduled-effect-created"&&e.visualCue==="ground_mine") &&
      !resolution.events?.some(e=>e.type==="damage"||e.type==="heal"))) {
    // No fake initial impact on the target. The existing Runtime
    // callback / scheduled State replay the correct FX when effects apply.
    return Object.freeze([]);
  }

  if (
    resolution.persistentZoneOnly === true
  ) {
    return Object.freeze([]);
  }

  if (resolution.outcome === "clashed" && resolution.skillId) {
    const clashEvent = resolution.events?.find(
      (item) => item.type === "projectile-clash"
    );
    const otherActorId =
      clashEvent?.otherActorId ?? resolution.clash?.otherActorId ?? null;
    const survivorActorId =
      clashEvent?.survivorActorId ?? resolution.clash?.survivorActorId ?? null;
    const otherSkillId =
      clashEvent?.otherSkillId ?? resolution.clash?.otherSkillId ?? null;
    // Mutual cancel: both sides receive "clashed"; one of them draws the
    // single meeting impact. When one projectile survives, only the loser
    // receives "clashed", so it ALWAYS owns the impact (otherwise a weaker
    // player projectile vs a stronger opponent one showed no impact).
    const ownsClashFx =
      clashEvent &&
      otherActorId !== null &&
      (survivorActorId !== null ||
        String(resolution.actorId) < String(otherActorId));

    if (!ownsClashFx) {
      return Object.freeze([]);
    }

    return Object.freeze([
      Object.freeze({
        type: "clash-impact",
        skillId: resolution.skillId,
        ...(otherSkillId ? { fallbackSkillId: otherSkillId } : {}),
        fromSlot: actorSlot,
        targetSlot,
        progress: Math.min(
          1,
          Math.max(0, Number(clashEvent.progress) || 0)
        ),
        durationMs: 520
      })
    ]);
  }

  // A copied spell always has the SAME shadow orb as its visual identity.
  // Actual healing/damage/statuses have already been determined by Combat Rules.
  // Never display a fake hit when the native outcome was a miss.
  if(resolution.echoCopied===true && resolution.outcome==="hit"){
    return Object.freeze([Object.freeze({type:"impact",skillId:resolution.skillId,
      targetSlot,shadowEcho:true,durationMs:500})]);
  }

  // An intercepted strike ends on its physical wall, not the protected
  // fighter. Preserve the existing outcome type and impact sprite.
  const wallHit = resolution.events?.find(event=>event.type==="combat-entity-hit");
  if (wallHit && resolution.outcome === "hit" && resolution.skillId) {
    return Object.freeze([
      Object.freeze({
        type: "impact",
        skillId: resolution.skillId,
        targetSlot,
        combatEntityId: wallHit.entityId,
        ...(resolution.barrierImpactPoint?{impactPoint:resolution.barrierImpactPoint}:{}),
        durationMs: 420
      })
    ]);
  }

  if (
    ["hit", "blocked", "reflected", "immune", "mirrored"].includes(resolution.outcome) &&
    resolution.skillId
  ) {
    return Object.freeze([
      Object.freeze({
        type: "impact",
        skillId: resolution.skillId,
        targetSlot,
        durationMs: 420
      })
    ]);
  }

  return Object.freeze([]);
}
