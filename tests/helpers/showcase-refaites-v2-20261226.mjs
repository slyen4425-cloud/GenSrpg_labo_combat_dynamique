// Test-only reverse projection of the second set of redrawn animations, delivered
// on 2026-12-26 (Release animations-refaites-v2). Each new value is checked exactly,
// then the previous one is put back so historical blobs still guard every other field.
import assert from "node:assert/strict";
import {beforeReworkV3} from "./showcase-rework-v3.mjs";
// id -> visual field -> [previous value or null, redrawn value or null]
export const refaitesWiringV2 = {
 "crea_ailevent": {
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-ailevent-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-ailevent-idle-player-gif-v1",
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
    "frontAssetId": "pack:capture:creature-ailevent-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-ailevent-idle-player-gif-v1",
    "front": {
     "displayScale": 1.19,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.274,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "movement": [
   {
    "assetId": "pack:capture:creature-ailevent-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-ailevent-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 16,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1.588,
    "opponent": 1.284
   },
   {
    "player": 1.274,
    "opponent": 1.19
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-ailevent-movement-player-10-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 10,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-ailevent-movement-player-10-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 16,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-ailevent-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-ailevent-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 24,
    "transitionMs": 80
   }
  ],
  "rangedAttackScaleByView": [
   {
    "player": 1.35,
    "opponent": 1.366
   },
   {
    "player": 1.274,
    "opponent": 1.19
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-ailevent-attack-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-ailevent-attack-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 24,
    "transitionMs": 80
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-ailevent-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-ailevent-ko-player-v1"
    }
   }
  ]
 },
 "crea_nat_1": {
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-heriplante-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-heriplante-idle-player-gif-v1",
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
    "frontAssetId": "pack:capture:creature-heriplante-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-heriplante-idle-player-gif-v1",
    "front": {
     "displayScale": 1.145,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.08,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "movement": [
   {
    "assetId": "pack:capture:creature-heriplante-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-heriplante-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1.274,
    "opponent": 0.935
   },
   {
    "player": 1.08,
    "opponent": 1.145
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-heriplante-movement-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-heriplante-movement-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-heriplante-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-heriplante-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 21,
    "transitionMs": 80
   }
  ],
  "rangedAttackScaleByView": [
   {
    "player": 0.934,
    "opponent": 0.935
   },
   {
    "player": 1.08,
    "opponent": 1.145
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-heriplante-attack-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-heriplante-attack-player-12-v1",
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
     "assetId": "pack:capture:creature-heriplante-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-heriplante-ko-player-v1"
    }
   }
  ]
 },
 "crea_maraileron": {
  "movement": [
   {
    "assetId": "pack:capture:creature-maraileron-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-maraileron-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 16,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-maraileron-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-maraileron-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 23,
    "transitionMs": 80
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-maraileron-attack-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-maraileron-attack-player-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 23,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1,
    "opponent": 1
   },
   {
    "player": 1.301,
    "opponent": 1.297
   }
  ],
  "rangedAttackScaleByView": [
   {
    "player": 1.3,
    "opponent": 1
   },
   {
    "player": 1.301,
    "opponent": 1.297
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-maraileron-movement-player-6-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-maraileron-movement-player-6-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 16,
    "transitionMs": 80
   }
  ],
  "idle": [
   {
    "mode": "both",
    "frontAssetId": "pack:capture:creature-maraileron-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-maraileron-idle-player-gif-v1",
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
    "frontAssetId": "pack:capture:creature-maraileron-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-maraileron-idle-player-gif-v1",
    "front": {
     "displayScale": 1.297,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.301,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-maraileron-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-maraileron-ko-player-v1"
    }
   }
  ]
 },
 "crea_ombre_2": {
  "movement": [
   {
    "assetId": "pack:capture:creature-violette-movement-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-violette-movement-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-violette-attack-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-violette-attack-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 24,
    "transitionMs": 80
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-violette-attack-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-violette-attack-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 24,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1.4,
    "opponent": 1.4
   },
   {
    "player": 1.261,
    "opponent": 1.265
   }
  ],
  "rangedAttackScaleByView": [
   {
    "player": 1.4,
    "opponent": 1.4
   },
   {
    "player": 1.261,
    "opponent": 1.265
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-violette-movement-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-violette-movement-player-8-v1",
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
    "frontAssetId": "pack:capture:creature-chat-mystique-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-chat-mystique-idle-player-gif-v1",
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
    "frontAssetId": "pack:capture:creature-chat-mystique-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-chat-mystique-idle-player-gif-v1",
    "front": {
     "displayScale": 1.265,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.261,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-chat-mystique-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-chat-mystique-ko-player-v1"
    }
   }
  ]
 },
 "polocendre": {
  "movement": [
   {
    "assetId": "pack:capture:creature-cheval-de-feu-movement-opponent-6-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 6,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-cheval-de-feu-movement-opponent-6-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-cheval-de-feu-attack-opponent-5-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 5,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-cheval-de-feu-attack-opponent-5-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 25,
    "transitionMs": 80
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-cheval-de-feu-attack-player-5-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 5,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-cheval-de-feu-attack-player-5-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 25,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1,
    "opponent": 1
   },
   {
    "player": 1.551,
    "opponent": 1.562
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-cheval-de-feu-movement-player-7-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 7,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-cheval-de-feu-movement-player-7-v1",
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
    "frontAssetId": "pack:capture:creature-cheval-de-feu-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-cheval-de-feu-idle-player-gif-v1",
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
    "frontAssetId": "pack:capture:creature-cheval-de-feu-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-cheval-de-feu-idle-player-gif-v1",
    "front": {
     "displayScale": 1.562,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.551,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "rangedAttackScaleByView": [
   null,
   {
    "player": 1.551,
    "opponent": 1.562
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-cheval-de-feu-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-cheval-de-feu-ko-player-v1"
    }
   }
  ]
 },
 "crea_tox_2": {
  "movement": [
   {
    "assetId": "pack:capture:venombre-movement-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:venombre-movement-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 12,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:venombre-attack-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:venombre-attack-opponent-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 23,
    "transitionMs": 80
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:venombre-attack-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:venombre-attack-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 23,
    "transitionMs": 80
   }
  ],
  "movementScaleByView": [
   {
    "player": 1.4,
    "opponent": 1.4
   },
   {
    "player": 1.273,
    "opponent": 1.264
   }
  ],
  "rangedAttackScaleByView": [
   {
    "player": 1.4,
    "opponent": 1.4
   },
   {
    "player": 1.273,
    "opponent": 1.264
   }
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:venombre-movement-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:venombre-movement-player-8-v1",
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
    "frontAssetId": "pack:capture:creature-venombre-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-venombre-idle-player-gif-v1",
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
    "frontAssetId": "pack:capture:creature-venombre-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-venombre-idle-player-gif-v1",
    "front": {
     "displayScale": 1.264,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.273,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-venombre-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-venombre-ko-player-v1"
    }
   }
  ]
 },
 "crea_vyrame": {
  "movement": [
   {
    "assetId": "pack:capture:creature-pourpre-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-pourpre-movement-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 31,
    "transitionMs": 80
   }
  ],
  "rangedAttack": [
   {
    "assetId": "pack:capture:creature-pourpre-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-pourpre-attack-opponent-12-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 22,
    "transitionMs": 80
   }
  ],
  "rangedAttackBack": [
   {
    "assetId": "pack:capture:creature-pourpre-attack-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 0,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-pourpre-attack-player-8-v1",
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
    "player": 1.166,
    "opponent": 1.166
   }
  ],
  "rangedAttackScaleByView": [
   {
    "player": 1,
    "opponent": 1.2
   },
   {
    "player": 1.166,
    "opponent": 1.166
   }
  ],
  "movementPlayback": [
   {
    "frameMs": 0,
    "mode": "loop"
   },
   null
  ],
  "movementBack": [
   {
    "assetId": "pack:capture:creature-pourpre-movement-player-8-v1",
    "mode": "sprite",
    "displayScale": 1,
    "rotationTurns": 3,
    "frameCount": 1,
    "transitionMs": 80
   },
   {
    "assetId": "pack:capture:creature-pourpre-movement-player-8-v1",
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
    "frontAssetId": "pack:capture:creature-pourpre-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-pourpre-idle-player-gif-v1",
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
    "frontAssetId": "pack:capture:creature-pourpre-idle-opponent-gif-v1",
    "backAssetId": "pack:capture:creature-pourpre-idle-player-gif-v1",
    "front": {
     "displayScale": 1.166,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    },
    "back": {
     "displayScale": 1.166,
     "offsetX": 0,
     "offsetY": 0,
     "frameSpeedMultiplier": 1
    }
   }
  ],
  "ko": [
   null,
   {
    "front": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-pourpre-ko-opponent-v1"
    },
    "back": {
     "mode": "sprite",
     "assetId": "pack:capture:creature-pourpre-ko-player-v1"
    }
   }
  ]
 }
};
// Fields removed by the delivery return to their original position.
const keyOrderV2={"crea_ombre_2": ["front", "back", "icon", "dodge", "movement", "rangedAttack", "rangedAttackBack", "movementScaleByView", "rangedAttackScaleByView", "movementPlayback", "movementBack", "idle"], "polocendre": ["front", "back", "icon", "movement", "rangedAttack", "rangedAttackBack", "movementScaleByView", "movementPlayback", "movementBack", "idle", "dodge"], "crea_tox_2": ["front", "back", "icon", "movement", "rangedAttack", "rangedAttackBack", "movementScaleByView", "rangedAttackScaleByView", "movementPlayback", "movementBack", "idle", "dodge"], "crea_maraileron": ["front", "back", "icon", "movement", "rangedAttack", "rangedAttackBack", "movementScaleByView", "rangedAttackScaleByView", "movementPlayback", "movementBack", "idle", "dodge"], "crea_vyrame": ["front", "back", "icon", "movement", "rangedAttack", "rangedAttackBack", "movementScaleByView", "rangedAttackScaleByView", "movementPlayback", "movementBack", "idle", "dodge"], "crea_nat_1": ["front", "back", "icon", "dodge", "idle", "movement", "movementScaleByView", "movementPlayback", "movementBack", "rangedAttack", "rangedAttackScaleByView", "rangedAttackBack"], "crea_ailevent": ["front", "back", "icon", "idle", "dodge", "movement", "movementScaleByView", "movementPlayback", "movementBack", "rangedAttack", "rangedAttackScaleByView", "rangedAttackBack"]};
export function beforeRefaitesV2(input) {
 const record=beforeReworkV3(input);
 const fields=refaitesWiringV2[record?.draft?.id];
 // Records older than this delivery are returned untouched.
 if(!fields||!record.draft.presentation?.visual?.ko)return record;
 const restored=JSON.parse(JSON.stringify(record));
 const target=restored.draft.presentation.visual;
 for(const [key,[before,after]] of Object.entries(fields)){
  assert.deepEqual(target[key]??null,after,record.draft.id+" "+key);
  if(before===null)delete target[key];else target[key]=before;
 }
 const keys=keyOrderV2[record.draft.id];
 restored.draft.presentation.visual=Object.fromEntries(
   [...keys,...Object.keys(target).filter(key=>!keys.includes(key))].filter(key=>key in target).map(key=>[key,target[key]]));
 return restored;
}
