import {creatureIdleAssetIdForViewV1,isNativeCreatureIdlePreviewV1} from "../assets/creature-idle-preview-v1.js";
import {normalizeCaptureActiveSkillLoadoutV1} from "../contracts/capture-active-skill-loadout-v1.js";
import {projectCaptureOwnedCombatPreviewV1} from "./capture-owned-combat-preview-v1.js";
import {captureStatEffectSummaryV1} from "./capture-stat-effect-summary-v1.js";
import {captureUiPublishedStatIconV1,captureSkillDamageChannelsV1,captureStatIconV1} from "../assets/capture-ui-stat-icon-bindings-v1.js";
import {describeCaptureSkillV1} from "./capture-skill-explanation-v1.js?v=-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-self-periodic-prose-20261102-veldra-relay-20261117-ephemus-prose-slow20-20261118-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-atb-turns-20261219";

// The existing Capture loadout owns equipment; the Bestiary is read-only.
const ELEMENT_LABELS = Object.freeze({
  fire:"Feu", water:"Eau", earth:"Terre", air:"Air",
  electric:"Électricité", light:"Lumière", shadow:"Ombre",
  nature:"Nature", ice:"Glace", poison:"Poison", steel:"Acier",
  acier:"Acier", spirit:"Esprit", esprit:"Esprit", psy:"Psychique",
  physical:"Physique"
});
export function bestiaryElementLabelV1(key) {
  if (typeof key !== "string" || !key.trim()) return "Non précisé";
  return ELEMENT_LABELS[key] ?? key.charAt(0).toLocaleUpperCase("fr") + key.slice(1);
}
function validPublishedImage(asset, role) {
  const allowedTypes = role === "icon" ? ["icon","portrait"] : ["sprite","portrait"];
  return Boolean(
    asset && asset.mediaType === "image" &&
    allowedTypes.includes(asset.assetType) &&
    typeof asset.resource?.file === "string" &&
    /^(capture|core)\/[\w./-]+\.(png|webp|jpg|jpeg)$/i.test(asset.resource.file) &&
    !asset.resource.file.includes("../") &&
    Number(asset.resource?.frameCount ?? 1) === 1
  );
}
// Read-only copy of the authored Skill Contract cost (no second cost rule).
function energyCostOf(definition) {
  const cost = Number(definition?.energyCost);
  return Number.isFinite(cost) && cost > 0 ? cost : 0;
}
function statNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function readyVisual(assetMap, binding, role = "portrait") {
  const id = binding?.assetId;
  if (typeof id !== "string" || !id) return null;
  const asset = assetMap.get(id);
  if (!validPublishedImage(asset, role)) return null;
  return Object.freeze({assetId:id, file:asset.resource.file});
}
/**
 * Input: the EXISTING Showcase transfer records + global visual asset catalog.
 * Output: immutable view models. No shadow data, gameplay state, or saves.
 * A finished creature needs published front/back/icon resources, but ONLY
 * the front portrait and icon are exposed to the display.
 */
export function captureBestiaryCardsV1({
  creatureTransfers = [],
  skillTransfers = [],
  assetCatalog = {assets:[]},
  statRegistry = {stats:[]},
  nativeSkills = [],
  publishedLore = [],
  ownedActor = null,
  // ATB « tours cadencés » universe: explanations read durations in turns.
  turnMs = null
} = {}) {
  const assets = new Map((Array.isArray(assetCatalog?.assets) ? assetCatalog.assets : [])
    .filter(asset => asset && typeof asset.id === "string")
    .map(asset => [asset.id, asset]));
  // A single published Bestiary prose layer, distinct from immutable author exports.
  // Custom universes do not pass this layer and retain their own descriptions.
  const publishedLoreById = new Map();
  for(const entry of Array.isArray(publishedLore)?publishedLore:[]){
    if(typeof entry?.creatureId!=="string" || !entry.creatureId.trim() ||
       typeof entry?.text!=="string" || !entry.text.trim()) continue;
    publishedLoreById.set(entry.creatureId,entry.text.trim());
  }
  const skillsById = new Map();
  const skillDefinitionsById = new Map();
  // Derive marker names from authored skills; no secondary authoritative catalog.
  const markerNames=Object.create(null);
  for(const transfer of skillTransfers){
    for(const effect of transfer?.draft?.definition?.effects??[]){
      if(effect.kind==="apply_marker"&&effect.marker?.id&&effect.marker?.name){
        markerNames[effect.marker.id]=effect.marker.name;
      }
    }
  }
  // Resolve only media already published by the one canonical asset catalog.
  const damageIconsFor=definition=>Object.freeze(captureSkillDamageChannelsV1(definition)
    .map(channel=>({channel,icon:captureUiPublishedStatIconV1(assetCatalog,channel)}))
    .filter(entry=>entry.icon).map(Object.freeze));
  // The global visual catalog is the ONLY icon authority. Native skills may
  // publish a core icon without authoring a separate Showcase skill transfer.
  // Match its registered skill label, not an unvalidated guessed asset URL.
  const nativeSkillIcon=skillId=>{
    // A published canonical asset ID is stable even if its visible label
    // changes ("Griffe", "claw", localization). Lookup is read-only: no
    // fabricated URL, icon record or per-skill mapping.
    if(typeof skillId!=="string"||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(skillId))
      return null;
    const asset=assets.get("core:icon-skill-"+skillId+"-01");
    return validPublishedImage(asset,"icon")
      ? Object.freeze({assetId:asset.id,file:asset.resource.file}) : null;
  };
  // Native catalog then authored Showcase: same precedence as the editor.
  for (const entry of nativeSkills) {
    const definition = entry?.definition;
    if (typeof definition?.id !== "string" ||
        typeof definition?.name !== "string") continue;
    skillDefinitionsById.set(definition.id,definition);
    skillsById.set(definition.id, {
      name:definition.name, element:definition.element ?? null,
      requiredLevel:null, icon:nativeSkillIcon(definition.id),
      cooldownMs:Math.max(0,Number(definition.cooldownMs)||0),
      energyCost:energyCostOf(definition),
      damageIcons:damageIconsFor(definition),
      explanation:describeCaptureSkillV1(definition,{turnMs})
    });
  }
  for (const transfer of skillTransfers) {
    const draft = transfer?.draft;
    const definition = draft?.definition;
    if (!definition || typeof definition.id !== "string" ||
        typeof definition.name !== "string") continue;
    const icon = readyVisual(assets, draft?.presentation?.visual?.icon, "icon");
    skillDefinitionsById.set(definition.id,definition);
    skillsById.set(definition.id, {
      name:definition.name,
      element:definition.element || null,
      requiredLevel: statNumber(draft.requiredLevel),
      cooldownMs:Math.max(0,Number(definition.cooldownMs)||0),
      energyCost:energyCostOf(definition),
      damageIcons:damageIconsFor(definition),
      icon,
      explanation:describeCaptureSkillV1(definition,{markerNames,turnMs})
    });
  }
  const definitionsById = new Map((Array.isArray(statRegistry?.stats) ? statRegistry.stats : [])
    .filter(x => typeof x?.id === "string").map(x => [x.id, x]));
  const cards = [];
  const seen = new Set();
  for (const transfer of creatureTransfers) {
    const draft = transfer?.draft;
    const id = draft?.id;
    if (typeof id !== "string" || !id || seen.has(id) ||
        typeof draft.displayName !== "string" || !draft.displayName.trim()) continue;
    if(ownedActor!==null&&id!==ownedActor.speciesId)continue;
    const visual = draft?.presentation?.visual;
    const portrait = readyVisual(assets, visual?.front);
    const idleAsset=assets.get(creatureIdleAssetIdForViewV1(visual?.idle,"opponent"));
    const idleFile=idleAsset?.resource?.file;
    const idlePortrait=isNativeCreatureIdlePreviewV1(idleAsset) &&
      typeof idleFile==="string" && /^(capture|core)\/[\w./-]+\.(gif|webp)$/i.test(idleFile) &&
      !idleFile.includes("../") ? Object.freeze({assetId:idleAsset.id,file:idleFile}) : null;
    // Readiness checks all three authored views, never displays the back.
    const backReady = Boolean(readyVisual(assets, visual?.back));
    const icon = readyVisual(assets, visual?.icon, "icon");
    if (!portrait || !backReady || !icon) continue;
    seen.add(id);
    const owned=ownedActor===null?null:projectCaptureOwnedCombatPreviewV1({
      record:transfer,statRegistry,statAllocations:ownedActor.statAllocations
    });
    const measures = Object.entries(owned?.statValues??transfer?.statValues?.values??{})
      .filter(([,value]) => statNumber(value) !== null)
      .map(([key,value]) => {
        const definition = definitionsById.get(key);
        return Object.freeze({
          key, label:definition?.label ?? bestiaryElementLabelV1(key), value,
          // Icon chosen in the stat editor (catalog image or emoji), else
          // the published default icon of a historical stat.
          ...((icon=>icon?.emoji?{iconEmoji:icon.emoji}:icon?{icon}:{})(
            captureStatIconV1(assetCatalog,definition??{id:key},key))),
          ...(definition ? {
            effectSummary:captureStatEffectSummaryV1({definition,value})
          } : {})
        });
      });
    const resistances = owned?owned.resistances.map(item=>{
      const icon=captureUiPublishedStatIconV1(assetCatalog,item.element);
      return {...item,...(icon?{icon}:{})};
    }):(Array.isArray(draft.resistances) ? draft.resistances : [])
      .filter(item => typeof item?.kind === "string" &&
        statNumber(item.value) !== null && item.value !== 0)
      .map(item => {
        const element=item.kind.startsWith("element:")
          ? item.kind.slice("element:".length):item.kind;
        const icon=captureUiPublishedStatIconV1(assetCatalog,element);
        return {element,amount:item.value,...(icon?{icon}:{})};
      });
    // Canonical five slot loadout, including an unassigned ultimate.
    const loadout = normalizeCaptureActiveSkillLoadoutV1(transfer.loadout);
    if (loadout.creatureId !== id) {
      throw new RangeError("Bestiary loadout creatureId differs from draft.id: "+id);
    }
    const slots = loadout.slots.map(slot => {
      const definition = slot.skillId === null ? null : skillsById.get(slot.skillId);
      return Object.freeze({
        slot:slot.id,
        state:slot.skillId === null ? "empty" : definition ? "ready" : "unpublished",
        ...(definition ?? {}),
        ...(owned&&definition?{explanation:describeCaptureSkillV1(skillDefinitionsById.get(slot.skillId),{
          markerNames,ownedFighter:owned.fighter,turnMs
        })}:{})
      });
    });
    const evolution = draft?.capture?.evolution;
    cards.push(Object.freeze({
      id, name:draft.displayName.trim(),
      description:publishedLoreById.get(id) ??
        (typeof draft.description === "string" ? draft.description.trim() : ""),
      level:statNumber(draft.level),
      elements:Object.freeze((Array.isArray(draft.elements) ? draft.elements : [])
        .filter(v => typeof v === "string" && v.trim())),
      portrait, icon, ...(idlePortrait?{idlePortrait}:{}),
      measures:Object.freeze(measures.map(Object.freeze)),
      resistances:Object.freeze(resistances.map(Object.freeze)),
      skills:Object.freeze(slots),
      evolution: evolution?.condition === "level" &&
        Number.isFinite(evolution.level) ?
          Object.freeze({level:evolution.level,targetId:evolution.targetId || null}) : null,
      rarity:draft?.capture?.rarity??"rare",
      captureRate:statNumber(draft?.capture?.captureRate),
      capturable:draft?.capture?.capturable === true
    }));
  }
  return Object.freeze(cards.sort((a,b) => a.name.localeCompare(b.name,"fr")));
}
