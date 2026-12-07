// Public metadata only. Source MP3s remain in the PRIVATE GenSrpG_audio_prive archive.
// Never embed a private URL or binary in the published combat laboratory.
export const SOUNDTRACK_STARTER_BATTLE_IDS_V1 = Object.freeze(
  Array.from({length:6},(_,i)=>`gensrpg:music:combat:battle-${String(i+1).padStart(2,"0")}`)
);
// Creator-supplied "Triumph's Call"; public-use rights attested by creator on 2026-11-15.
export const SOUNDTRACK_STARTER_VICTORY_ID_V1 = "gensrpg:music:combat:victory-triumphs-call";
const explorationTitles = Object.freeze([
  "Exploration_1",
  "Exploration_2",
  "Exploration_3",
  "Exploration_4",
  "Carte de l'Inconnu",
  "Exploration Jungle",
  "Exploration Silencieuse",
  "Ancestral Prayer",
  "Ancestral Prayer (1)",
  "Guardians of the Forgotten",
  "Hymn of the Mountain Guardians",
  "Le peuple Ronso chante (Mashup)",
  "Le peuple Ronso chante (Mashup) (1)"
]);
export const SOUNDTRACK_STARTER_EXPLORATION_IDS_V1 = Object.freeze(
  explorationTitles.map((_,i)=>`gensrpg:music:exploration:${String(i+1).padStart(2,"0")}`)
);
export const SOUNDTRACK_STARTER_CATALOG_V1 = Object.freeze({
  schema:"gensrpg-soundtrack-catalog-v1",
  version:1,
  assets:Object.freeze([
    ...SOUNDTRACK_STARTER_BATTLE_IDS_V1.map((assetId,i)=>Object.freeze({
      assetId,kind:"music",origin:"app",title:`Battle_${i+1}`,
      licenseRef:"author-declared-suno-paid-rights-2026-10-22"
    })),
    ...SOUNDTRACK_STARTER_EXPLORATION_IDS_V1.map((assetId,i)=>Object.freeze({
      assetId,kind:"music",origin:"app",title:explorationTitles[i],
      ...(i>=11?{licenseRef:"creator-attested-public-use-2026-12-05"}:{})
    })),
    Object.freeze({
      assetId:SOUNDTRACK_STARTER_VICTORY_ID_V1,kind:"music",origin:"app",
      title:"Triumph's Call · Victoire",
      licenseRef:"creator-attested-paid-suno-public-use-2026-11-15"
    })
  ])
});
export const SOUNDTRACK_STARTER_CAPTURE_PROJECT_V1 = Object.freeze({
  schema:"gensrpg-soundtrack-project-v1",
  version:1,
  projectId:"capture-demo",
  scenes:Object.freeze({
    "capture:combat:normal":Object.freeze({
      music:Object.freeze({
        tracks:SOUNDTRACK_STARTER_BATTLE_IDS_V1,
        order:"shuffle",volume:0.65,fadeMs:700,repeat:true
      }),
      ambience:null
    }),
    "capture:combat:victory":Object.freeze({
      music:Object.freeze({
        tracks:Object.freeze([SOUNDTRACK_STARTER_VICTORY_ID_V1]),
        order:"sequence",volume:0.8,fadeMs:250,repeat:false
      }),
      ambience:null
    }),
    // A separate defeat slot is author-editable; no invented defeat recording.
    "capture:combat:defeat":Object.freeze({music:null,ambience:null}),
    // The seven default tracks remain in Exploration's native player.
    // Only their canonical scene configuration is authored here.
    "capture:exploration:map":Object.freeze({
      music:Object.freeze({
        tracks:Object.freeze(SOUNDTRACK_STARTER_EXPLORATION_IDS_V1.slice(0,7)),
        order:"shuffle",volume:0.45,fadeMs:0,repeat:true
      }),
      ambience:null
    })
  })
});
