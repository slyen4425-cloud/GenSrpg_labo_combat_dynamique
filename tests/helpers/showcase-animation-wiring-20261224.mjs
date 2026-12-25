// Test-only reverse projection of the animations the author asked to wire on
// 2026-12-24. Each wired value is checked exactly, then the previous one is put
// back so that the historical Git blobs still guard every other field.
import assert from "node:assert/strict";
import {beforeRefaitesV1} from "./showcase-refaites-20261225.mjs";
// id -> visual field -> [previous value or null, wired value]
export const animationWiringV1 = {
 "crea_nat_1": {
  "movement": [
   null,
   {
    "assetId": "pack:capture:creature-heriplante-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   null,
   {
    "player": 1.274,
    "opponent": 0.935
   }
  ],
  "movementPlayback": [
   null,
   {
    "frameMs": 0,
    "mode": "loop"
   }
  ],
  "movementBack": [
   null,
   {
    "assetId": "pack:capture:creature-heriplante-movement-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   null,
   {
    "assetId": "pack:capture:creature-heriplante-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttackScaleByView": [
   null,
   {
    "player": 0.934,
    "opponent": 0.935
   }
  ],
  "rangedAttackBack": [
   null,
   {
    "assetId": "pack:capture:creature-heriplante-attack-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ]
 },
 "crea_ailevent": {
  "movement": [
   null,
   {
    "assetId": "pack:capture:creature-ailevent-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   null,
   {
    "player": 1.588,
    "opponent": 1.284
   }
  ],
  "movementPlayback": [
   null,
   {
    "frameMs": 0,
    "mode": "loop"
   }
  ],
  "movementBack": [
   null,
   {
    "assetId": "pack:capture:creature-ailevent-movement-player-10-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 10,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   null,
   {
    "assetId": "pack:capture:creature-ailevent-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttackScaleByView": [
   null,
   {
    "player": 1.35,
    "opponent": 1.366
   }
  ],
  "rangedAttackBack": [
   null,
   {
    "assetId": "pack:capture:creature-ailevent-attack-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ]
 },
 "crea_lumilo": {
  "movementBack": [
   null,
   {
    "assetId": "pack:capture:creature-renard-magique-dore-movement-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   null,
   {
    "player": 1.567,
    "opponent": 1
   }
  ],
  "movementPlayback": [
   null,
   {
    "frameMs": 0,
    "mode": "loop"
   }
  ],
  "rangedAttack": [
   null,
   {
    "assetId": "pack:capture:creature-renard-magique-dore-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttackScaleByView": [
   null,
   {
    "player": 0.931,
    "opponent": 1.474
   }
  ],
  "rangedAttackBack": [
   null,
   {
    "assetId": "pack:capture:creature-renard-magique-dore-player-01",
    "mode": "static",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   }
  ]
 },
 "crea_foudrillon": {
  "rangedAttackScaleByView": [
   {
    "player": 1,
    "opponent": 1
   },
   {
    "player": 1,
    "opponent": 1.435
   }
  ],
  "rangedAttack": [
   null,
   {
    "assetId": "pack:capture:creature-guepe-cybernetique-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ]
 },
 "kitsune_lunaire": {
  "movementScaleByView": [
   {
    "player": 1.4,
    "opponent": 1.3
   },
   {
    "player": 1.232,
    "opponent": 1.3
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-lunaire-movement-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-lunaire-movement-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 8,
    "transitionMs": 80
   }
  ]
 }
};
export function beforeAnimationWiringV1(input) {
 const record=beforeRefaitesV1(input);
 const fields=animationWiringV1[record?.draft?.id];
 if(!fields)return record;
 const restored=JSON.parse(JSON.stringify(record));
 const visual=restored.draft.presentation.visual;
 // Records older than this wiring are returned untouched.
 if(Object.entries(fields).every(([key,[before]])=>
   JSON.stringify(visual[key]??null)===JSON.stringify(before)))return record;
 for(const [key,[before,after]] of Object.entries(fields)){
  assert.deepEqual(visual[key],after,record.draft.id+" "+key);
  if(before===null)delete visual[key];else visual[key]=before;
 }
 return restored;
}
