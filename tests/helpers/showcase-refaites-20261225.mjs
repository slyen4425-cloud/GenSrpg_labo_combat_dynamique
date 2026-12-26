// Test-only reverse projection of the redrawn animations the author delivered on
// 2026-12-25 (Release animations-refaites-v1). Each new value is checked exactly,
// then the previous one is put back so historical blobs still guard every other field.
import assert from "node:assert/strict";
import {beforeRefaitesV2} from "./showcase-refaites-v2-20261226.mjs";
// id -> visual field -> [previous value or null, redrawn value or null]
export const refaitesWiringV1 = {
 "crea_crys_2": {
  "rangedAttackScaleByView": [
   null,
   {
    "player": 0.935,
    "opponent": 0.934
   }
  ],
  "movement": [
   null,
   {
    "assetId": "pack:capture:creature-plante-carnivore-movement-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   null,
   {
    "assetId": "pack:capture:creature-plante-carnivore-attack-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 20,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   null,
   {
    "player": 0.935,
    "opponent": 0.934
   }
  ],
  "rangedAttackBack": [
   null,
   {
    "assetId": "pack:capture:creature-plante-carnivore-attack-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 20,
    "transitionMs": 80
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-plante-carnivore-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-plante-carnivore-ko-player-v1"
    }
   }
  ],
  "movementBack": [
   null,
   {
    "assetId": "pack:capture:creature-plante-carnivore-movement-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-plante-carnivore-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-plante-carnivore-idle-player-gif-v1",
    "front": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   },
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-plante-carnivore-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-plante-carnivore-idle-player-gif-v1",
    "front": {
     "displayScale": 0.934,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 0.935,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "movementPlayback": [
   null,
   {
    "frameMs": 0,
    "mode": "loop"
   }
  ]
 },
 "gorice": {
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-gorille-des-glaces-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-gorille-des-glaces-ko-player-v1"
    }
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-gorille-des-glaces-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-gorille-des-glaces-idle-player-gif-v1",
    "front": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   },
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-gorille-des-glaces-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-gorille-des-glaces-idle-player-gif-v1",
    "front": {
     "displayScale": 1.225,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.233,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ]
 },
 "crea_lumilo": {
  "rangedAttackScaleByView": [
   {
    "player": 0.931,
    "opponent": 1.474
   },
   {
    "player": 1.241,
    "opponent": 1.237
   }
  ],
  "movement": [
   null,
   {
    "assetId": "pack:capture:creature-renard-magique-dore-movement-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-renard-magique-dore-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-renard-magique-dore-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 20,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1.567,
    "opponent": 1
   },
   {
    "player": 1.241,
    "opponent": 1.237
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-renard-magique-dore-player-01",
    "mode": "static",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-renard-magique-dore-movement-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 20,
    "transitionMs": 80
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-renard-magique-dore-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-renard-magique-dore-ko-player-v1"
    }
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-renard-magique-dore-movement-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-renard-magique-dore-movement-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-renard-magique-dore-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-renard-magique-dore-idle-player-gif-v1",
    "front": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   },
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-renard-magique-dore-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-renard-magique-dore-idle-player-gif-v1",
    "front": {
     "displayScale": 1.237,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.241,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ]
 },
 "crea_scar_2": {
  "rangedAttackScaleByView": [
   {
    "player": 0.8,
    "opponent": 1
   },
   {
    "player": 1.176,
    "opponent": 1.162
   }
  ],
  "movement": [
   {
    "assetId": "pack:capture:creature-scarabacier-roll-01",
    "mode": "roll",
    "displayScale": 1.2,
    "rotationTurns": 6,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-scarabacier-movement-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 31,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-scarabacier-attack-face-v5",
    "mode": "sprite",
    "displayScale": 0.8,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-scarabacier-attack-face-v5",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 22,
    "transitionMs": 80
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-scarabacier-attack-dos-v5",
    "mode": "sprite",
    "displayScale": 0.8,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-scarabacier-attack-dos-v5",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 22,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1,
    "opponent": 1.2
   },
   {
    "player": 1.176,
    "opponent": 1.162
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-scarabacier-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-scarabacier-ko-player-v1"
    }
   }
  ],
  "movementBack": [
   null,
   {
    "assetId": "pack:capture:creature-scarabacier-movement-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 31,
    "transitionMs": 80
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-scarabacier-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-scarabacier-idle-player-gif-v1",
    "front": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   },
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-scarabacier-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-scarabacier-idle-player-gif-v1",
    "front": {
     "displayScale": 1.162,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.176,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "movementPlayback": [
   {
    "frameMs": 0,
    "mode": "loop"
   },
   null
  ],
  "rangedAttackPlacement": [
   {
    "front": {
     "x": 0,
     "y": 0
    },
    "back": {
     "x": -20,
     "y": -20
    }
   },
   null
  ]
 },
 "crea_selachombre": {
  "rangedAttackScaleByView": [
   null,
   {
    "player": 0.88,
    "opponent": 0.875
   }
  ],
  "movement": [
   null,
   {
    "assetId": "pack:capture:creature-requin-movement-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   null,
   {
    "assetId": "pack:capture:creature-requin-attack-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 20,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   null,
   {
    "player": 0.88,
    "opponent": 0.875
   }
  ],
  "rangedAttackBack": [
   null,
   {
    "assetId": "pack:capture:creature-requin-attack-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 20,
    "transitionMs": 80
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-requin-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-requin-ko-player-v1"
    }
   }
  ],
  "movementBack": [
   null,
   {
    "assetId": "pack:capture:creature-requin-movement-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-requin-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-requin-idle-player-gif-v1",
    "front": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   },
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-requin-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-requin-idle-player-gif-v1",
    "front": {
     "displayScale": 0.875,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 0.88,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "movementPlayback": [
   null,
   {
    "frameMs": 0,
    "mode": "loop"
   }
  ]
 },
 "crea_sylvorne": {
  "rangedAttackScaleByView": [
   null,
   {
    "player": 1.06,
    "opponent": 1.194
   }
  ],
  "movement": [
   null,
   {
    "assetId": "pack:capture:creature-sylvorne-movement-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   null,
   {
    "assetId": "pack:capture:creature-sylvorne-attack-opponent-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 21,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   null,
   {
    "player": 1.06,
    "opponent": 1.194
   }
  ],
  "rangedAttackBack": [
   null,
   {
    "assetId": "pack:capture:creature-sylvorne-attack-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 21,
    "transitionMs": 80
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-sylvorne-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-sylvorne-ko-player-v1"
    }
   }
  ],
  "movementBack": [
   null,
   {
    "assetId": "pack:capture:creature-sylvorne-movement-player-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-sylvorne-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-sylvorne-idle-player-gif-v1",
    "front": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.0625,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   },
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-sylvorne-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-sylvorne-idle-player-gif-v1",
    "front": {
     "displayScale": 1.194,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.06,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "movementPlayback": [
   null,
   {
    "frameMs": 0,
    "mode": "loop"
   }
  ]
 },
 "veuve-jaune": {
  "rangedAttackScaleByView": [
   {
    "player": 1.2,
    "opponent": 1
   },
   {
    "player": 1.314,
    "opponent": 1.324
   }
  ],
  "movement": [
   {
    "assetId": "pack:capture:creature-veuve-jaune-movement-opponent-5-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-veuve-jaune-movement-opponent-5-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-veuve-jaune-attack-opponent-6-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-veuve-jaune-attack-opponent-6-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 22,
    "transitionMs": 80
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-veuve-jaune-attack-player-9-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-veuve-jaune-attack-player-9-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 22,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1,
    "opponent": 1
   },
   {
    "player": 1.314,
    "opponent": 1.324
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-veuve-jaune-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-veuve-jaune-ko-player-v1"
    }
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-veuve-jaune-movement-player-6-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-veuve-jaune-movement-player-6-20261125",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-veuve-jaune-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-veuve-jaune-idle-player-gif-v1",
    "front": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.2,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   },
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-veuve-jaune-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-veuve-jaune-idle-player-gif-v1",
    "front": {
     "displayScale": 1.324,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.314,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "rangedAttackPlacement": [
   {
    "front": {
     "x": 0,
     "y": 0
    },
    "back": {
     "x": 0,
     "y": -20
    }
   },
   null
  ]
 }
};
// Fields removed by the delivery return to their original position.
const keyOrderV1={"crea_scar_2": ["front", "back", "icon", "dodge", "movement", "rangedAttack", "rangedAttackBack", "rangedAttackPlacement", "movementScaleByView", "rangedAttackScaleByView", "movementPlayback", "idle"], "veuve-jaune": ["front", "back", "icon", "movement", "rangedAttack", "rangedAttackBack", "rangedAttackPlacement", "movementScaleByView", "rangedAttackScaleByView", "movementPlayback", "movementBack", "idle", "dodge"]};
// The Gorice channel wired after the redrawn delivery: checked, then removed.
function beforeChannelV1(record) {
 const visual=record?.draft?.presentation?.visual;
 if(record?.draft?.id!=="gorice"||!visual?.channel)return record;
 const restored=JSON.parse(JSON.stringify(record));
 const presentation=restored.draft.presentation;
 assert.equal(presentation.version,13);
 for(const [key,role,view,frameCount] of [["channel","channel","opponent",16],["channelBack","channel","player",16],
   ["channelEnd","channel-end","opponent",7],["channelEndBack","channel-end","player",7]]){
  assert.deepEqual(presentation.visual[key],{assetId:"pack:capture:creature-gorille-des-glaces-"+role+"-"+view+"-v1",
   mode:"sprite",displayScale:1,rotationTurns:0,frameCount,transitionMs:80},key);
  delete presentation.visual[key];
 }
 presentation.version=11;
 return restored;
}
export function beforeRefaitesV1(input) {
 const record=beforeRefaitesV2(beforeChannelV1(input));
 const fields=refaitesWiringV1[record?.draft?.id];
 if(!fields)return record;
 const visual=record.draft.presentation.visual;
 // Records older than this delivery are returned untouched.
 if(!visual.ko)return record;
 const restored=JSON.parse(JSON.stringify(record));
 const target=restored.draft.presentation.visual;
 for(const [key,[before,after]] of Object.entries(fields)){
  assert.deepEqual(target[key]??null,after,record.draft.id+" "+key);
  if(before===null)delete target[key];else target[key]=before;
 }
 const keys=keyOrderV1[record.draft.id];
 if(keys)restored.draft.presentation.visual=Object.fromEntries(
   [...keys,...Object.keys(target).filter(key=>!keys.includes(key))].filter(key=>key in target).map(key=>[key,target[key]]));
 return restored;
}

// Same projection for tests that read a creature transfer as text.
export function beforeRefaitesTextV1(text) {
 if(!text.includes('"capture-creature-transfer-v1"'))return text;
 const record=JSON.parse(text);
 const restored=beforeRefaitesV1(record);
 if(restored===record&&!text.includes('"channelEnd"'))return text;
 return JSON.stringify(restored,null,2)+(text.endsWith("\n")?"\n":"");
}
