import { normalizeCaptureCreatureTransferV1 } from "../contracts/capture-creature-transfer-v1.js";
import { normalizeCaptureSkillTransferV1 } from "../contracts/capture-skill-transfer-v1.js";
import { applyCaptureShowcaseCreatureMovementAudioV1 } from "./capture-showcase-creature-movement-audio-v1.js";

// Default sounds of the official Showcase. Like the movement preset, they are
// composed once at hydration: the author transfer files stay byte-identical,
// only silent entries are filled, and every sound stays editable (and can be
// replaced) in the editor. Every default reuses a sound the author already connected to
// another skill or creature (same element and kind of action).
const SOUND_PREFIX = "gensrpg:sound:";

const SKILL_SOUNDS = Object.freeze({
  "boule_neige": Object.freeze({ cast: "genrpg-pack2-963199e0", travel: "genrpg-pack2-963199e0", impact: "effect-2bcfd413" }),
  "poing_givrant": Object.freeze({ impact: "effect-2bcfd413" }),
  "pique_glace": Object.freeze({ cast: "genrpg-pack2-963199e0", impact: "effect-2bcfd413" }),
  "furie_bestiale": Object.freeze({ cast: "effect-2bcfd413" }),
  "liane_venimeuse": Object.freeze({ impact: "genrpg-pack2-a3d02c0f" }),
  "cap_fire_atk_5": Object.freeze({ cast: "effect-135ee2ed", travel: "genrpg-pack2-a30f1071", impact: "genrpg-pack2-a3d02c0f" }),
  "cap_poison_atk_3": Object.freeze({ cast: "tower-ccc16d37", travel: "genrpg-pack2-879fc11a", impact: "genrpg-pack2-879fc11a" }),
  "cap_poison_atk_6": Object.freeze({ cast: "tower-ccc16d37", impact: "genrpg-pack2-879fc11a" }),
  "cap_poison_atk_7": Object.freeze({ cast: "tower-ccc16d37", travel: "genrpg-pack2-879fc11a", impact: "genrpg-pack2-879fc11a" }),
  "cap_fire_atk_6": Object.freeze({ impact: "genrpg-pack2-a3d02c0f" }),
  "cap_fire_atk_7": Object.freeze({ cast: "effect-135ee2ed", travel: "genrpg-pack2-a30f1071", impact: "genrpg-pack2-a3d02c0f" }),
  "lib_heat_wave": Object.freeze({ impact: "effect-ee93278c" }),
  "cap_water_special_2": Object.freeze({ cast: "xel-cbc6cf88" }),
  "lib_aqua_heal": Object.freeze({ cast: "xel-cbc6cf88" }),
  "lib_magic_barrier": Object.freeze({ cast: "genrpg-pack2-34855cd9" }),
  "cap_light_atk_5": Object.freeze({ cast: "genrpg-pack2-34855cd9" }),
  "lib_earth_guard": Object.freeze({ cast: "genrpg-pack2-2f09138e" }),
  "cap_earth_atk_2": Object.freeze({ impact: "genrpg-pack2-742f6521" }),
  "cap_earth_atk_3": Object.freeze({ cast: "genrpg-pack2-2f09138e" }),
  "cap_earth_atk_7": Object.freeze({ cast: "genrpg-pack2-2f09138e", impact: "genrpg-pack2-a3d02c0f" }),
  "lib_paralyze": Object.freeze({ impact: "genrpg-pack2-af938ec6" }),
  "choc_venin": Object.freeze({ cast: "genrpg-pack2-af938ec6", impact: "genrpg-pack2-a3d02c0f" }),
  "cap_fire_special_2": Object.freeze({ cast: "effect-135ee2ed" }),
  "cap_air_atk_7": Object.freeze({ cast: "genrpg-pack2-99a48e77", impact: "tower-d4a4ecd5" }),
  "cap_electric_special_2": Object.freeze({ cast: "genrpg-pack2-af938ec6" }),
  "cap_shadow_atk_5": Object.freeze({ cast: "genrpg-pack2-03b2807d", travel: "genrpg-pack2-cc66c3dd", impact: "genrpg-pack2-ebe64290" }),
  "carapce_acier": Object.freeze({ cast: "effect-ad54aecf" }),
  "tempete_rouille": Object.freeze({ cast: "effect-ad54aecf" }),
  "dodge": Object.freeze({ cast: "tower-ccc16d37" }),
  "sylvorne-eclat-racinaire": Object.freeze({ cast: "conflux-43060f16", travel: "genrpg-pack2-879fc11a", impact: "genrpg-pack2-a3d02c0f" }),
  "sylvorne-ecorce-vivante": Object.freeze({ cast: "conflux-43060f16" }),
  "sylvorne-vrilles-du-sous-bois": Object.freeze({ cast: "conflux-43060f16", impact: "genrpg-pack2-a3d02c0f" }),
  "sylvorne-seve-ancienne": Object.freeze({ cast: "conflux-43060f16" }),
  "sylvorne-foret-souveraine": Object.freeze({ cast: "conflux-43060f16", impact: "genrpg-pack2-a3d02c0f" }),
  "veuve-jaune-fil-foudroyant": Object.freeze({ cast: "genrpg-pack2-af938ec6", travel: "genrpg-pack2-c3350e1b", impact: "genrpg-pack2-a3d02c0f" }),
  "veuve-jaune-toile-paralysante": Object.freeze({ cast: "genrpg-pack2-af938ec6" }),
  "veuve-jaune-morsure-neuroelectrique": Object.freeze({ impact: "genrpg-pack2-af938ec6" }),
  "veuve-jaune-emprise-de-soie": Object.freeze({ cast: "conflux-43060f16", travel: "genrpg-pack2-879fc11a", impact: "genrpg-pack2-a3d02c0f" }),
  "veuve-jaune-domaine-de-la-veuve": Object.freeze({ cast: "genrpg-pack2-af938ec6", impact: "genrpg-pack2-a3d02c0f" }),
  "selachombre-morsure-ecume": Object.freeze({ cast: "xel-cbc6cf88", impact: "effect-df32b429" }),
  "selachombre-aileron-fantome": Object.freeze({ impact: "effect-2bcfd413" }),
  "selachombre-nage-circulaire": Object.freeze({ cast: "xel-cbc6cf88", impact: "sanctuary-17b7fa2c" }),
  "selachombre-frenesie-carnassiere": Object.freeze({ impact: "effect-2bcfd413" }),
  "selachombre-abysse-dechainee": Object.freeze({ cast: "xel-cbc6cf88", impact: "sanctuary-17b7fa2c" }),
  "vyrame-griffe-dame": Object.freeze({ impact: "genrpg-pack2-a0b4a892" }),
  "vyrame-crocs-du-voile": Object.freeze({ impact: "genrpg-pack2-a0b4a892" }),
  "vyrame-rugissement-des-limbes": Object.freeze({ cast: "genrpg-pack2-cc66c3dd", impact: "tower-d4a4ecd5" }),
  "vyrame-carapace-des-ames": Object.freeze({ cast: "genrpg-pack2-cc66c3dd" }),
  "vyrame-deferlante-spectrale": Object.freeze({ cast: "genrpg-pack2-cc66c3dd", impact: "tower-d4a4ecd5" }),
  "veldra-plume-solaire": Object.freeze({ impact: "tower-6472dc3b" }),
  "ephemus-poussiere-oubli": Object.freeze({ cast: "genrpg-pack2-cc66c3dd", travel: "genrpg-pack2-9291c6e4", impact: "tower-d4a4ecd5" }),
  "ephemus-battement-limbes": Object.freeze({ cast: "genrpg-pack2-cc66c3dd", travel: "genrpg-pack2-9291c6e4", impact: "tower-d4a4ecd5" }),
  "ephemus-chrysalide-fantome": Object.freeze({ cast: "genrpg-pack2-cc66c3dd" }),
  "ephemus-lanterne-ames": Object.freeze({ cast: "genrpg-pack2-cc66c3dd", impact: "tower-d4a4ecd5" }),
  "ephemus-danse-mille-ames": Object.freeze({ cast: "genrpg-pack2-cc66c3dd", impact: "tower-d4a4ecd5" }),
  "polocendre-charge": Object.freeze({ impact: "effect-df32b429" }),
  "polocendre-trainee-feu": Object.freeze({ impact: "effect-ee93278c" }),
  "polocendre-coup-sabot": Object.freeze({ cast: "tower-ccc16d37", impact: "effect-df32b429" }),
  "polocendre-ruee-explosive": Object.freeze({ impact: "effect-ee93278c" }),
  "vipfer-morsure-ressort": Object.freeze({ impact: "vipfer-a399c85e" }),
  "vipfer-etreinte-acier": Object.freeze({ impact: "vipfer-a399c85e" }),
  "vipfer-mue-tranchante": Object.freeze({ cast: "effect-ad54aecf" }),
  "vipfer-couronne-eclats": Object.freeze({ cast: "effect-ad54aecf", travel: "genrpg-pack2-963199e0", impact: "tower-d4a4ecd5" }),
  "vipfer-broyeur-serpentin": Object.freeze({ impact: "vipfer-a399c85e" }),
  "raiiven-cavalcade-damnes": Object.freeze({ cast: "genrpg-pack2-03b2807d", travel: "genrpg-pack2-cc66c3dd", impact: "genrpg-pack2-ebe64290" }),
  "raiiven-fer-maudit": Object.freeze({ impact: "effect-df32b429" }),
  "raiiven-dedale-silhouettes": Object.freeze({ cast: "genrpg-pack2-03b2807d" }),
  "raiiven-vol-foulees": Object.freeze({ impact: "effect-df32b429" }),
  "raiiven-remanence-interdite": Object.freeze({ cast: "genrpg-pack2-03b2807d" }),
  "carglasse-eclat-givre": Object.freeze({ cast: "genrpg-pack2-963199e0", travel: "genrpg-pack2-963199e0", impact: "effect-2bcfd413" }),
  "carglasse-brume-cristalline": Object.freeze({ cast: "genrpg-pack2-963199e0", impact: "effect-2bcfd413" }),
  "carglasse-carapace-polaire": Object.freeze({ cast: "effect-2bcfd413" }),
  "carglasse-fracture-thermique": Object.freeze({ cast: "genrpg-pack2-963199e0", travel: "genrpg-pack2-963199e0", impact: "effect-2bcfd413" }),
  "carglasse-hiver-absolu": Object.freeze({ cast: "genrpg-pack2-963199e0", impact: "effect-2bcfd413" }),
  "lupacier-laceration-eclair": Object.freeze({ impact: "lupacier-815fc2f3" }),
  "lupacier-instinct-du-predateur": Object.freeze({ cast: "effect-ad54aecf" }),
  "lupacier-pas-fantome": Object.freeze({ cast: "effect-ad54aecf" }),
  "lupacier-frappe-chirurgicale": Object.freeze({ impact: "lupacier-815fc2f3" }),
  "lupacier-danse-de-l-assassin": Object.freeze({ cast: "effect-ad54aecf" }),
  "feralune-griffes-croissant": Object.freeze({ impact: "effect-df32b429" }),
  "feralune-hurlement-nocturne": Object.freeze({ cast: "genrpg-pack2-03b2807d", travel: "genrpg-pack2-cc66c3dd", impact: "genrpg-pack2-ebe64290" }),
  "feralune-pacte-penombre": Object.freeze({ cast: "genrpg-pack2-03b2807d", travel: "genrpg-pack2-cc66c3dd", impact: "genrpg-pack2-ebe64290" }),
  "feralune-traque-minuit": Object.freeze({ cast: "genrpg-pack2-03b2807d" }),
  "feralune-eclipse-sauvage": Object.freeze({ cast: "genrpg-pack2-03b2807d", travel: "genrpg-pack2-cc66c3dd", impact: "genrpg-pack2-ebe64290" }),
  "manteor-faux-de-mante": Object.freeze({ impact: "effect-df32b429" }),
  "manteor-affut-immobile": Object.freeze({ cast: "conflux-43060f16" }),
  "manteor-plongeon-des-ailes": Object.freeze({ cast: "genrpg-pack2-99a48e77", impact: "effect-ee93278c" }),
  "manteor-poussiere-d-ailes": Object.freeze({ cast: "conflux-43060f16", travel: "genrpg-pack2-879fc11a", impact: "genrpg-pack2-a3d02c0f" }),
  "manteor-moisson-des-sept-lames": Object.freeze({ cast: "tower-ccc16d37", impact: "effect-df32b429" })
});

// Offensive skills that had a voice but a silent hit: only the hit is added.
const SILENT_HIT_ONLY = Object.freeze(new Set(["liane_venimeuse", "cap_fire_atk_6", "veldra-plume-solaire"]));

const CREATURE_SOUNDS = Object.freeze({
  "crea_nat_1": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_mossback": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_tox_2": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "kitsune_lunaire": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea-loup": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "gorice": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "tower-6dbf268f", defense: "effect-2bcfd413" }),
  "crea_crys_2": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_maraileron": Object.freeze({ movement: "xel-48520d94", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_ailevent": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_voltik": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_dracendre": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_foudrillon": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_lumilo": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_ombre_2": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_scar_2": Object.freeze({ dodge: "tower-6dbf268f", defense: "effect-ff9cee8c" }),
  "crea_mer_3": Object.freeze({ movement: "xel-48520d94", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_sylvorne": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "crea_selachombre": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "tower-6dbf268f", defense: "effect-2bcfd413" }),
  "crea_vyrame": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "veuve-jaune": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "Ephemus": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "raiiven": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "Vipfer": Object.freeze({ movement: "effect-ad54aecf", dodge: "tower-6dbf268f", defense: "effect-ff9cee8c" }),
  "polocendre": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "Veldra_crea": Object.freeze({ dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "carglasse": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "tower-6dbf268f", defense: "effect-2bcfd413" }),
  "lupacier": Object.freeze({ dodge: "tower-6dbf268f", defense: "effect-ff9cee8c" }),
  "feralune": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" }),
  "manteor": Object.freeze({ movement: "effect-79dd62d8", dodge: "tower-6dbf268f", defense: "genrpg-pack2-a3d02c0f" })
});

export function captureShowcaseSkillSoundsV1() {
  return SKILL_SOUNDS;
}

export function captureShowcaseCreatureSoundsV1() {
  return CREATURE_SOUNDS;
}

function slot(role, assetId) {
  return Object.freeze({
    assetId: SOUND_PREFIX + assetId,
    volume: 1,
    ...(role === "travel" ? { loop: true } : {}),
    ...(role === "movement" ? { mode: "once" } : {})
  });
}

function skillTransferWithSounds(transfer) {
  const draft = transfer.value.draft;
  const sounds = SKILL_SOUNDS[draft.id];
  if (!sounds) return transfer;
  const audio = draft.presentation?.audio ?? {};
  const silent = Object.keys(audio).length === 0;
  if (!silent && !(SILENT_HIT_ONLY.has(draft.id) && !audio.impact)) return transfer;
  const added = Object.fromEntries(Object.entries(sounds).map(
    ([role, assetId]) => [role, { loop: false, ...slot(role, assetId) }]
  ));
  const presentation = draft.presentation ?? {
    id: "skill:" + draft.id,
    version: 9,
    subjectType: "skill",
    subjectId: draft.id,
    visual: {},
    statusVisuals: {}
  };
  return Object.freeze({
    kind: "skill",
    value: normalizeCaptureSkillTransferV1({
      ...transfer.value,
      draft: { ...draft, presentation: { ...presentation, audio: { ...audio, ...added } } }
    })
  });
}

function creatureTransferWithSounds(transfer, statRegistry) {
  const moved = applyCaptureShowcaseCreatureMovementAudioV1(transfer, statRegistry);
  const draft = moved.value.draft;
  const sounds = CREATURE_SOUNDS[draft.id];
  if (!sounds || !draft.presentation) return moved;
  const audio = draft.presentation.audio ?? {};
  const missing = Object.entries(sounds).filter(([role]) => !audio[role]);
  if (missing.length === 0) return moved;
  return Object.freeze({
    kind: "creature",
    value: normalizeCaptureCreatureTransferV1({
      ...moved.value,
      draft: {
        ...draft,
        presentation: {
          ...draft.presentation,
          audio: {
            ...audio,
            ...Object.fromEntries(missing.map(([role, assetId]) => [role, slot(role, assetId)]))
          }
        }
      }
    }, statRegistry)
  });
}

/** Single entry point for every consumer of an official Showcase transfer. */
export function applyCaptureShowcaseAudioV1(transfer, statRegistry) {
  if (transfer?.kind === "skill") return skillTransferWithSounds(transfer);
  if (transfer?.kind === "creature") return creatureTransferWithSounds(transfer, statRegistry);
  return transfer;
}
