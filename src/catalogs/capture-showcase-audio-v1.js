import { normalizeCaptureCreatureTransferV1 } from "../contracts/capture-creature-transfer-v1.js";
import { normalizeCaptureSkillTransferV1 } from "../contracts/capture-skill-transfer-v1.js";
import { applyCaptureShowcaseCreatureMovementAudioV1 } from "./capture-showcase-creature-movement-audio-v1.js";

// Default sounds of the official Showcase. Like the movement preset, they are
// composed once at hydration: the author transfer files stay byte-identical,
// only silent entries are filled, and every sound stays editable (and can be
// replaced) in the editor. All assets already belong to the private audio bank.
const SOUND_PREFIX = "gensrpg:sound:";

const SKILL_SOUNDS = Object.freeze({
  "boule_neige": Object.freeze({ cast: "tower-9fb9e295", travel: "genrpg-pack2-963199e0", impact: "tower-040eff3f" }),
  "poing_givrant": Object.freeze({ cast: "tower-6dbf268f", impact: "tower-040eff3f" }),
  "pique_glace": Object.freeze({ cast: "tower-9fb9e295", impact: "tower-040eff3f" }),
  "furie_bestiale": Object.freeze({ cast: "inferno-2bc86bb1" }),
  "liane_venimeuse": Object.freeze({ impact: "genrpg-pack2-742f6521" }),
  "cap_fire_atk_5": Object.freeze({ cast: "effect-135ee2ed", travel: "genrpg-pack2-a1a5682d", impact: "genrpg-pack2-a3d02c0f" }),
  "cap_poison_atk_3": Object.freeze({ cast: "tower-ccc16d37", travel: "genrpg-pack2-879fc11a", impact: "sanctuary-8c7d8088" }),
  "cap_poison_atk_6": Object.freeze({ cast: "tower-ccc16d37", impact: "sanctuary-8c7d8088" }),
  "cap_poison_atk_7": Object.freeze({ cast: "tower-ccc16d37", travel: "genrpg-pack2-879fc11a", impact: "sanctuary-8c7d8088" }),
  "cap_fire_atk_6": Object.freeze({ impact: "conflux-91909bd9" }),
  "cap_fire_atk_7": Object.freeze({ cast: "effect-135ee2ed", travel: "genrpg-pack2-a30f1071", impact: "genrpg-pack2-f75d0d8f" }),
  "lib_heat_wave": Object.freeze({ cast: "effect-135ee2ed", impact: "conflux-91909bd9" }),
  "cap_water_special_2": Object.freeze({ cast: "xel-cbc6cf88" }),
  "lib_aqua_heal": Object.freeze({ cast: "xel-cbc6cf88" }),
  "lib_magic_barrier": Object.freeze({ cast: "genrpg-pack2-34855cd9" }),
  "cap_light_atk_5": Object.freeze({ cast: "genrpg-pack2-b8525ce4" }),
  "lib_earth_guard": Object.freeze({ cast: "genrpg-pack2-71e62374" }),
  "cap_earth_atk_2": Object.freeze({ cast: "xel-727b290b", impact: "genrpg-pack2-a3d02c0f" }),
  "cap_earth_atk_3": Object.freeze({ cast: "genrpg-pack2-2f09138e" }),
  "cap_earth_atk_7": Object.freeze({ cast: "genrpg-pack2-2f09138e", impact: "genrpg-pack2-f75d0d8f" }),
  "lib_paralyze": Object.freeze({ cast: "effect-0adcb596", impact: "genrpg-pack2-af938ec6" }),
  "choc_venin": Object.freeze({ cast: "genrpg-pack2-350eb251", impact: "genrpg-pack2-af938ec6" }),
  "cap_fire_special_2": Object.freeze({ cast: "conflux-60df1255" }),
  "cap_air_atk_7": Object.freeze({ cast: "genrpg-pack2-99a48e77", impact: "tower-d4a4ecd5" }),
  "cap_electric_special_2": Object.freeze({ cast: "sanctuary-822691df" }),
  "cap_shadow_atk_5": Object.freeze({ cast: "inferno-27f6cfaa", travel: "genrpg-pack2-3e95d6c6", impact: "inferno-afc545c4" }),
  "carapce_acier": Object.freeze({ cast: "effect-c046e553" }),
  "tempete_rouille": Object.freeze({ cast: "effect-0bfc4a3c" }),
  "dodge": Object.freeze({ cast: "tower-6dbf268f" }),
  "sylvorne-eclat-racinaire": Object.freeze({ cast: "genrpg-pack2-71e62374", travel: "genrpg-pack2-879fc11a", impact: "genrpg-pack2-742f6521" }),
  "sylvorne-ecorce-vivante": Object.freeze({ cast: "genrpg-pack2-71e62374" }),
  "sylvorne-vrilles-du-sous-bois": Object.freeze({ cast: "genrpg-pack2-2f09138e", impact: "genrpg-pack2-742f6521" }),
  "sylvorne-seve-ancienne": Object.freeze({ cast: "academie-ca7e09ad" }),
  "sylvorne-foret-souveraine": Object.freeze({ cast: "genrpg-pack2-2f09138e", impact: "genrpg-pack2-f75d0d8f" }),
  "veuve-jaune-fil-foudroyant": Object.freeze({ cast: "genrpg-pack2-350eb251", travel: "genrpg-pack2-350eb251", impact: "genrpg-pack2-af938ec6" }),
  "veuve-jaune-toile-paralysante": Object.freeze({ cast: "genrpg-pack2-350eb251" }),
  "veuve-jaune-morsure-neuroelectrique": Object.freeze({ cast: "conflux-74460178", impact: "genrpg-pack2-af938ec6" }),
  "veuve-jaune-emprise-de-soie": Object.freeze({ cast: "tower-ccc16d37", travel: "genrpg-pack2-879fc11a", impact: "sanctuary-8c7d8088" }),
  "veuve-jaune-domaine-de-la-veuve": Object.freeze({ cast: "sanctuary-822691df", impact: "genrpg-pack2-af938ec6" }),
  "selachombre-morsure-ecume": Object.freeze({ cast: "xel-cbc6cf88", impact: "effect-ee93278c" }),
  "selachombre-aileron-fantome": Object.freeze({ cast: "tower-6dbf268f", impact: "tower-040eff3f" }),
  "selachombre-nage-circulaire": Object.freeze({ cast: "xel-cbc6cf88", impact: "sanctuary-17b7fa2c" }),
  "selachombre-frenesie-carnassiere": Object.freeze({ cast: "conflux-74460178", impact: "effect-ee93278c" }),
  "selachombre-abysse-dechainee": Object.freeze({ cast: "xel-48520d94", impact: "sanctuary-17b7fa2c" }),
  "vyrame-griffe-dame": Object.freeze({ cast: "conflux-74460178", impact: "effect-df32b429" }),
  "vyrame-crocs-du-voile": Object.freeze({ cast: "inferno-27f6cfaa", impact: "effect-ee93278c" }),
  "vyrame-rugissement-des-limbes": Object.freeze({ cast: "inferno-d162e843", impact: "tower-d4a4ecd5" }),
  "vyrame-carapace-des-ames": Object.freeze({ cast: "genrpg-pack2-03b2807d" }),
  "vyrame-deferlante-spectrale": Object.freeze({ cast: "genrpg-pack2-ebe64290", impact: "tower-d4a4ecd5" }),
  "veldra-plume-solaire": Object.freeze({ impact: "tower-6472dc3b" }),
  "ephemus-poussiere-oubli": Object.freeze({ cast: "genrpg-pack2-03b2807d", travel: "genrpg-pack2-9291c6e4", impact: "tower-6472dc3b" }),
  "ephemus-battement-limbes": Object.freeze({ cast: "genrpg-pack2-03b2807d", travel: "genrpg-pack2-9291c6e4", impact: "tower-6472dc3b" }),
  "ephemus-chrysalide-fantome": Object.freeze({ cast: "genrpg-pack2-03b2807d" }),
  "ephemus-lanterne-ames": Object.freeze({ cast: "inferno-27f6cfaa", impact: "tower-6472dc3b" }),
  "ephemus-danse-mille-ames": Object.freeze({ cast: "genrpg-pack2-03b2807d", impact: "tower-6472dc3b" }),
  "polocendre-charge": Object.freeze({ cast: "tower-6dbf268f", impact: "effect-df32b429" }),
  "polocendre-trainee-feu": Object.freeze({ cast: "effect-135ee2ed", impact: "conflux-91909bd9" }),
  "polocendre-coup-sabot": Object.freeze({ cast: "conflux-74460178", impact: "effect-01d545e2" }),
  "polocendre-ruee-explosive": Object.freeze({ cast: "conflux-60df1255", impact: "genrpg-pack2-f75d0d8f" }),
  "vipfer-morsure-ressort": Object.freeze({ cast: "effect-0bfc4a3c", impact: "effect-ff9cee8c" }),
  "vipfer-etreinte-acier": Object.freeze({ cast: "effect-0bfc4a3c", impact: "effect-957e499d" }),
  "vipfer-mue-tranchante": Object.freeze({ cast: "effect-c046e553" }),
  "vipfer-couronne-eclats": Object.freeze({ cast: "effect-0bfc4a3c", travel: "effect-0adcb596", impact: "effect-957e499d" }),
  "vipfer-broyeur-serpentin": Object.freeze({ cast: "effect-0bfc4a3c", impact: "effect-ad54aecf" }),
  "raiiven-cavalcade-damnes": Object.freeze({ cast: "genrpg-pack2-ebe64290", travel: "genrpg-pack2-3e95d6c6", impact: "dungeon-c1a676ec" }),
  "raiiven-fer-maudit": Object.freeze({ cast: "conflux-74460178", impact: "inferno-f0f017fd" }),
  "raiiven-dedale-silhouettes": Object.freeze({ cast: "inferno-27f6cfaa" }),
  "raiiven-vol-foulees": Object.freeze({ cast: "tower-6dbf268f", impact: "inferno-afc545c4" }),
  "raiiven-remanence-interdite": Object.freeze({ cast: "genrpg-pack2-03b2807d" }),
  "carglasse-eclat-givre": Object.freeze({ cast: "tower-9fb9e295", travel: "genrpg-pack2-963199e0", impact: "tower-040eff3f" }),
  "carglasse-brume-cristalline": Object.freeze({ cast: "tower-9c5a898e", impact: "tower-040eff3f" }),
  "carglasse-carapace-polaire": Object.freeze({ cast: "tower-9fb9e295" }),
  "carglasse-fracture-thermique": Object.freeze({ cast: "tower-9fb9e295", travel: "genrpg-pack2-963199e0", impact: "tower-040eff3f" }),
  "carglasse-hiver-absolu": Object.freeze({ cast: "tower-9c5a898e", impact: "genrpg-pack2-c0a77bc4" }),
  "lupacier-laceration-eclair": Object.freeze({ cast: "tower-6dbf268f", impact: "effect-ff9cee8c" }),
  "lupacier-instinct-du-predateur": Object.freeze({ cast: "effect-0bfc4a3c" }),
  "lupacier-pas-fantome": Object.freeze({ cast: "tower-6dbf268f" }),
  "lupacier-frappe-chirurgicale": Object.freeze({ cast: "conflux-74460178", impact: "effect-7b158ebd" }),
  "lupacier-danse-de-l-assassin": Object.freeze({ cast: "effect-c046e553" }),
  "feralune-griffes-croissant": Object.freeze({ cast: "conflux-74460178", impact: "effect-ff9cee8c" }),
  "feralune-hurlement-nocturne": Object.freeze({ cast: "inferno-8ec48d46", travel: "genrpg-pack2-3e95d6c6", impact: "inferno-afc545c4" }),
  "feralune-pacte-penombre": Object.freeze({ cast: "inferno-27f6cfaa", travel: "genrpg-pack2-3e95d6c6", impact: "inferno-afc545c4" }),
  "feralune-traque-minuit": Object.freeze({ cast: "genrpg-pack2-03b2807d" }),
  "feralune-eclipse-sauvage": Object.freeze({ cast: "genrpg-pack2-ebe64290", travel: "genrpg-pack2-3e95d6c6", impact: "inferno-f0f017fd" }),
  "manteor-faux-de-mante": Object.freeze({ cast: "tower-6dbf268f", impact: "effect-ff9cee8c" }),
  "manteor-affut-immobile": Object.freeze({ cast: "conflux-22be60bc" }),
  "manteor-plongeon-des-ailes": Object.freeze({ cast: "effect-79dd62d8", impact: "effect-df32b429" }),
  "manteor-poussiere-d-ailes": Object.freeze({ cast: "effect-79dd62d8", travel: "tower-ccc16d37", impact: "sanctuary-8c7d8088" }),
  "manteor-moisson-des-sept-lames": Object.freeze({ cast: "effect-79dd62d8", impact: "effect-ad54aecf" })
});

// Offensive skills that had a voice but a silent hit: only the hit is added.
const SILENT_HIT_ONLY = Object.freeze(new Set(["liane_venimeuse", "cap_fire_atk_6", "veldra-plume-solaire"]));

const CREATURE_SOUNDS = Object.freeze({
  "crea_nat_1": Object.freeze({ dodge: "sanctuary-369d3c22", defense: "effect-fe15b765" }),
  "crea_mossback": Object.freeze({ dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "crea_tox_2": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "kitsune_lunaire": Object.freeze({ dodge: "sanctuary-369d3c22", defense: "effect-fe15b765" }),
  "crea-loup": Object.freeze({ dodge: "sanctuary-369d3c22", defense: "effect-fe15b765" }),
  "gorice": Object.freeze({ movement: "academie-61dd7cbf", dodge: "conflux-74460178", defense: "tower-040eff3f" }),
  "crea_crys_2": Object.freeze({ movement: "academie-61dd7cbf", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "crea_maraileron": Object.freeze({ movement: "effect-01d545e2", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "crea_ailevent": Object.freeze({ dodge: "tower-6dbf268f", defense: "effect-fe15b765" }),
  "crea_voltik": Object.freeze({ movement: "xel-727b290b", dodge: "sanctuary-369d3c22", defense: "effect-fe15b765" }),
  "crea_dracendre": Object.freeze({ dodge: "tower-6dbf268f", defense: "effect-fe15b765" }),
  "crea_foudrillon": Object.freeze({ dodge: "tower-6dbf268f", defense: "effect-fe15b765" }),
  "crea_lumilo": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "crea_ombre_2": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "crea_scar_2": Object.freeze({ dodge: "conflux-74460178", defense: "effect-b9969d04" }),
  "crea_mer_3": Object.freeze({ movement: "effect-01d545e2", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "crea_sylvorne": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "crea_selachombre": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "conflux-74460178", defense: "tower-040eff3f" }),
  "crea_vyrame": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "veuve-jaune": Object.freeze({ movement: "xel-727b290b", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "Ephemus": Object.freeze({ dodge: "tower-6dbf268f", defense: "effect-fe15b765" }),
  "raiiven": Object.freeze({ movement: "xel-727b290b", dodge: "sanctuary-369d3c22", defense: "effect-fe15b765" }),
  "Vipfer": Object.freeze({ movement: "effect-01d545e2", dodge: "conflux-74460178", defense: "effect-b9969d04" }),
  "polocendre": Object.freeze({ movement: "xel-727b290b", dodge: "sanctuary-369d3c22", defense: "effect-fe15b765" }),
  "Veldra_crea": Object.freeze({ dodge: "tower-6dbf268f", defense: "effect-fe15b765" }),
  "carglasse": Object.freeze({ movement: "genrpg-pack2-f75d0d8f", dodge: "conflux-74460178", defense: "tower-040eff3f" }),
  "lupacier": Object.freeze({ dodge: "conflux-74460178", defense: "effect-b9969d04" }),
  "feralune": Object.freeze({ movement: "sanctuary-367a77dd", dodge: "conflux-74460178", defense: "effect-fe15b765" }),
  "manteor": Object.freeze({ movement: "effect-79dd62d8", dodge: "conflux-74460178", defense: "effect-fe15b765" })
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
