// Test-only reverse projection; old author exports remain immutable.
import assert from "node:assert/strict";
export const reworkWiringV3={
  "Ephemus": {
    "rangedAttack": [
      {
        "assetId": "pack:capture:creature-ephemus-attack-opponent-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-ephemus-attack-opponent-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 25,
        "transitionMs": 80
      }
    ],
    "rangedAttackBack": [
      {
        "assetId": "pack:capture:creature-ephemus-attack-player-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-ephemus-attack-player-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 25,
        "transitionMs": 80
      }
    ],
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-ephemus-ko-opponent-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-ephemus-ko-player-v1"
        }
      }
    ]
  },
  "crea_foudrillon": {
    "movement": [
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-movement-opponent-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 3,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-movement-opponent-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      }
    ],
    "rangedAttackBack": [
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-attack-player-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-attack-player-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 23,
        "transitionMs": 80
      }
    ],
    "movementBack": [
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-movement-player-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 3,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-movement-player-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      }
    ],
    "rangedAttack": [
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-attack-opponent-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-guepe-cybernetique-attack-opponent-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 23,
        "transitionMs": 80
      }
    ],
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-guepe-cybernetique-ko-opponent-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-guepe-cybernetique-ko-player-v1"
        }
      }
    ]
  },
  "kitsune_lunaire": {
    "movement": [
      {
        "assetId": "pack:capture:creature-lunaire-movement-opponent-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 3,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-lunaire-movement-opponent-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      }
    ],
    "rangedAttack": [
      {
        "assetId": "pack:capture:creature-lunaire-attack-opponent-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-lunaire-attack-opponent-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 23,
        "transitionMs": 80
      }
    ],
    "rangedAttackBack": [
      {
        "assetId": "pack:capture:creature-lunaire-attack-player-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-lunaire-attack-player-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 23,
        "transitionMs": 80
      }
    ],
    "movementBack": [
      {
        "assetId": "pack:capture:creature-lunaire-movement-player-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 3,
        "frameCount": 8,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-lunaire-movement-player-8-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      }
    ],
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-renard-lunaire-ko-opponent-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-renard-lunaire-ko-player-v1"
        }
      }
    ]
  },
  "crea-loup": {
    "movement": [
      {
        "assetId": "pack:capture:creature-loup-volcanique-movement-face-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 3,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-loup-volcanique-movement-face-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      }
    ],
    "rangedAttack": [
      {
        "assetId": "pack:capture:creature-loup-volcanique-attack-face-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-loup-volcanique-attack-face-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 25,
        "transitionMs": 80
      }
    ],
    "rangedAttackBack": [
      {
        "assetId": "pack:capture:creature-loup-volcanique-attack-dos-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-loup-volcanique-attack-dos-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 25,
        "transitionMs": 80
      }
    ],
    "movementBack": [
      {
        "assetId": "pack:capture:creature-loup-volcanique-movement-dos-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 3,
        "frameCount": 1,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-loup-volcanique-movement-dos-12-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 80
      }
    ],
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-loup-volcanique-ko-opponent-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-loup-volcanique-ko-player-v1"
        }
      }
    ]
  },
  "raiiven": {
    "movement": [
      {
        "assetId": "pack:capture:creature-raiiven-movement-opponent-6-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 6,
        "frameCount": 6,
        "transitionMs": 20
      },
      {
        "assetId": "pack:capture:creature-raiiven-movement-opponent-6-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 20
      }
    ],
    "rangedAttack": [
      {
        "assetId": "pack:capture:creature-raiiven-attack-opponent-5-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 5,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-raiiven-attack-opponent-5-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 24,
        "transitionMs": 80
      }
    ],
    "rangedAttackBack": [
      {
        "assetId": "pack:capture:creature-raiiven-attack-player-5-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 5,
        "transitionMs": 80
      },
      {
        "assetId": "pack:capture:creature-raiiven-attack-player-5-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 24,
        "transitionMs": 80
      }
    ],
    "movementBack": [
      {
        "assetId": "pack:capture:creature-raiiven-movement-player-7-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 6,
        "frameCount": 7,
        "transitionMs": 20
      },
      {
        "assetId": "pack:capture:creature-raiiven-movement-player-7-v1",
        "mode": "sprite",
        "displayScale": 1,
        "rotationTurns": 0,
        "frameCount": 12,
        "transitionMs": 20
      }
    ],
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-raiiven-ko-opponent-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-raiiven-ko-player-v1"
        }
      }
    ]
  },
  "carglasse": {
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-carglasse-ko-opponent-webp-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-carglasse-ko-player-webp-v1"
        }
      }
    ]
  },
  "feralune": {
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-feralune-ko-opponent-gif-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-feralune-ko-player-gif-v1"
        }
      }
    ]
  },
  "crea_mer_3": {
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-pieuvre-ko-opponent-webp-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-pieuvre-ko-player-webp-v1"
        }
      }
    ]
  },
  "lupacier": {
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-lupacier-ko-opponent-gif-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-lupacier-ko-player-gif-v1"
        }
      }
    ]
  },
  "Vipfer": {
    "ko": [
      null,
      {
        "front": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-vipfer-ko-opponent-webp-v1"
        },
        "back": {
          "mode": "sprite",
          "assetId": "pack:capture:creature-vipfer-ko-player-webp-v1"
        }
      }
    ]
  }
};
export function beforeReworkV3(record){
 const fields=reworkWiringV3[record?.draft?.id];
 if(!fields||!record.draft.presentation.visual.ko)return record;
 const restored=structuredClone(record),visual=restored.draft.presentation.visual;
 for(const [key,[before,after]] of Object.entries(fields)){
  assert.deepEqual(visual[key]??null,after,record.draft.id+" "+key);
  if(before===null)delete visual[key];else visual[key]=before;
 }
 return restored;
}
