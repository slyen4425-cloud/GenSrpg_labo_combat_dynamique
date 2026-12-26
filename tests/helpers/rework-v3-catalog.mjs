// Historical source checks retain their original contract; first assert the exact new rows, then reverse only this lot.
import assert from "node:assert/strict";
export const before = {
  "pack:capture:creature-carglasse-ko-player-webp-v1": {
    "id": "pack:capture:creature-carglasse-ko-player-webp-v1",
    "label": "Carglasse — ko DOS",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "carglasse",
      "ko",
      "animated",
      "player",
      "author-upload",
      "ice"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur Carglasse validée",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/carglasse/animations/ko/player/carglasse-ko-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-carglasse-ko-opponent-webp-v1": {
    "id": "pack:capture:creature-carglasse-ko-opponent-webp-v1",
    "label": "Carglasse — ko FACE",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "carglasse",
      "ko",
      "animated",
      "opponent",
      "author-upload",
      "ice"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur Carglasse validée",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/carglasse/animations/ko/opponent/carglasse-ko-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-ephemus-attack-player-v1": {
    "id": "pack:capture:creature-ephemus-attack-player-v1",
    "label": "Ephemus V1 — attack player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "attack",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v1/attack-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 83,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-attack-opponent-v1": {
    "id": "pack:capture:creature-ephemus-attack-opponent-v1",
    "label": "Ephemus V1 — attack opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "attack",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v1/attack-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 83,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-movement-player-v1": {
    "id": "pack:capture:creature-ephemus-movement-player-v1",
    "label": "Ephemus V1 — movement player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "movement",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v1/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 83,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-movement-opponent-v1": {
    "id": "pack:capture:creature-ephemus-movement-opponent-v1",
    "label": "Ephemus V1 — movement opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "movement",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v1/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 83,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-idle-player-gif-v1": {
    "id": "pack:capture:creature-ephemus-idle-player-gif-v1",
    "label": "Ephemus V1 — idle player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v1/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-ephemus-idle-opponent-gif-v1",
    "label": "Ephemus V1 — idle opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v1/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-feralune-ko-player-gif-v1": {
    "id": "pack:capture:creature-feralune-ko-player-gif-v1",
    "label": "Féralune — ko DOS",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "feralune",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur 2026-12-11",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/feralune/animations/ko/player/feralune-ko-player.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-feralune-ko-opponent-gif-v1": {
    "id": "pack:capture:creature-feralune-ko-opponent-gif-v1",
    "label": "Féralune — ko FACE",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "feralune",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur 2026-12-11",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/feralune/animations/ko/opponent/feralune-ko-opponent.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-attack-player-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-attack-player-12-v1",
    "label": "Guêpe cybernétique — attaque côté joueur (12 frames nettoyées)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "insect",
      "cybernetic",
      "electric",
      "lightning",
      "attack",
      "animated",
      "player",
      "dos"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / source validée et nettoyée 2026-10-24",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe_cybernetique/animations/attack/player/atlases/guepe_cybernetique_attack_player_12_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 100,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-attack-opponent-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-attack-opponent-12-v1",
    "label": "Guêpe cybernétique — attaque face (12 frames nettoyées)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "electric",
      "insect",
      "cybernetic",
      "attack",
      "animated",
      "opponent",
      "face"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / sprites auteur nettoyés 2026-10-24",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe_cybernetique/animations/attack/opponent/atlases/guepe_cybernetique_attack_opponent_12_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 100,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-movement-player-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-movement-player-12-v1",
    "label": "Guêpe cybernétique — vol / déplacement côté joueur (12 frames nettoyées)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "insect",
      "cybernetic",
      "electric",
      "lightning",
      "movement",
      "animated",
      "player",
      "dos",
      "flight",
      "flying"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / source validée et nettoyée 2026-10-24",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe_cybernetique/animations/movement/player/atlases/guepe_cybernetique_movement_player_12_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 100,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-movement-opponent-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-movement-opponent-12-v1",
    "label": "Guêpe cybernétique — vol / déplacement face (12 frames nettoyées)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "electric",
      "insect",
      "cybernetic",
      "movement",
      "animated",
      "opponent",
      "face",
      "flight",
      "flying"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / sprites auteur nettoyés 2026-10-24",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe_cybernetique/animations/movement/opponent/atlases/guepe_cybernetique_movement_opponent_12_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 100,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-idle-player-gif-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-idle-player-gif-v1",
    "label": "Freclairions — idle DOS (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe_cybernetique/animations/idle/player/freclairions_idle_dos.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-idle-opponent-gif-v1",
    "label": "Freclairions — idle FACE (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe_cybernetique/animations/idle/opponent/freclairions_idle_face.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-attack-player-8-v1": {
    "id": "pack:capture:creature-lunaire-attack-player-8-v1",
    "label": "Kitsune Lunaire — Attaque dos (8 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "player",
      "attack",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/creature_lunaire/animations/attack/player/atlases/creature_lunaire_attack_player_8_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 8,
      "frameMs": 110,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-attack-opponent-8-v1": {
    "id": "pack:capture:creature-lunaire-attack-opponent-8-v1",
    "label": "Kitsune Lunaire — Attaque face (8 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "opponent",
      "attack",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/creature_lunaire/animations/attack/opponent/atlases/creature_lunaire_attack_opponent_8_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 8,
      "frameMs": 110,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-movement-player-8-v1": {
    "id": "pack:capture:creature-lunaire-movement-player-8-v1",
    "label": "Kitsune Lunaire — Course dos (8 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "player",
      "movement",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/creature_lunaire/animations/movement/player/atlases/creature_lunaire_movement_player_8_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 8,
      "frameMs": 110,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-movement-opponent-8-v1": {
    "id": "pack:capture:creature-lunaire-movement-opponent-8-v1",
    "label": "Kitsune Lunaire — Course face (8 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "opponent",
      "movement",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/creature_lunaire/animations/movement/opponent/atlases/creature_lunaire_movement_opponent_8_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 8,
      "frameMs": 110,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-renard-lunaire-idle-player-gif-v1": {
    "id": "pack:capture:creature-renard-lunaire-idle-player-gif-v1",
    "label": "Kitsune Lunaire — idle DOS (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard_lunaire/animations/idle/player/kitsune_lunaire_idle_dos.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-renard-lunaire-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-renard-lunaire-idle-opponent-gif-v1",
    "label": "Kitsune Lunaire — idle FACE (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard_lunaire/animations/idle/opponent/kitsune_lunaire_idle_face.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-pieuvre-ko-player-webp-v1": {
    "id": "pack:capture:creature-pieuvre-ko-player-webp-v1",
    "label": "Krakenor — ko DOS",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "pieuvre",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur 2026-12-13",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/pieuvre/animations/ko/player/pieuvre-ko-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-pieuvre-ko-opponent-webp-v1": {
    "id": "pack:capture:creature-pieuvre-ko-opponent-webp-v1",
    "label": "Krakenor — ko FACE",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "pieuvre",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur 2026-12-13",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/pieuvre/animations/ko/opponent/pieuvre-ko-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-attack-dos-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-attack-dos-12-v1",
    "label": "Loup volcanique — attaque dos (12 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "attack",
      "animated",
      "dos",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / animation approuvée 2026-10-21",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup_volcanique/animations/attack/dos/atlases/loup_volcanique_attack_dos_sprite_strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 100,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-attack-face-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-attack-face-12-v1",
    "label": "Loup volcanique — attaque face (12 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "attack",
      "animated",
      "face"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / user-approved 2026-10-21",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup_volcanique/animations/attack/face/atlases/loup_volcanique_attack_face_12_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 99,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-movement-dos-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-movement-dos-12-v1",
    "label": "Loup volcanique — course dos (12 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "movement",
      "animated",
      "dos",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / animation approuvée 2026-10-21",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup_volcanique/animations/movement/dos/atlases/loup_volcanique_movement_dos_sprite_strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 80,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-movement-face-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-movement-face-12-v1",
    "label": "Loup volcanique — course face (12 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "movement",
      "animated",
      "face"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG / user-approved 2026-10-21",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup_volcanique/animations/movement/face/atlases/loup_volcanique_movement_face_12_atlas.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 80,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-idle-player-gif-v1": {
    "id": "pack:capture:creature-loup-volcanique-idle-player-gif-v1",
    "label": "Loup volcanique — idle DOS (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup_volcanique/animations/idle/player/loup_volcanique_idle_dos.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-loup-volcanique-idle-opponent-gif-v1",
    "label": "Loup volcanique — idle FACE (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup_volcanique/animations/idle/opponent/loup_volcanique_idle_face.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lupacier-ko-player-gif-v1": {
    "id": "pack:capture:creature-lupacier-ko-player-gif-v1",
    "label": "Lupacier — ko DOS (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lupacier",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / ZIP auteur 2026-12-10",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/lupacier/animations/ko/player/lupacier_ko_dos.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-lupacier-ko-opponent-gif-v1": {
    "id": "pack:capture:creature-lupacier-ko-opponent-gif-v1",
    "label": "Lupacier — ko FACE (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lupacier",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / ZIP auteur 2026-12-10",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/lupacier/animations/ko/opponent/lupacier_ko_face.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-attack-player-5-v1": {
    "id": "pack:capture:creature-raiiven-attack-player-5-v1",
    "label": "Raiiven — attaque dos (5 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "player",
      "attack",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / visuels auteur approuvés",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/animations/attack/player/raiiven_attack_player_5f.png",
      "format": "sprite-strip",
      "mime": "image/png",
      "frameCount": 5,
      "frameMs": 180,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-attack-opponent-5-v1": {
    "id": "pack:capture:creature-raiiven-attack-opponent-5-v1",
    "label": "Raiiven — attaque face (5 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "opponent",
      "attack",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / visuels auteur approuvés",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/animations/attack/opponent/raiiven_attack_opponent_5f.png",
      "format": "sprite-strip",
      "mime": "image/png",
      "frameCount": 5,
      "frameMs": 180,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-movement-player-7-v1": {
    "id": "pack:capture:creature-raiiven-movement-player-7-v1",
    "label": "Raiiven — galop dos (7 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "player",
      "movement",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / visuels auteur approuvés",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/animations/movement/player/raiiven_movement_player_7f.png",
      "format": "sprite-strip",
      "mime": "image/png",
      "frameCount": 7,
      "frameMs": 120,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-movement-opponent-6-v1": {
    "id": "pack:capture:creature-raiiven-movement-opponent-6-v1",
    "label": "Raiiven — mouvement adversaire face (6 frames)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "opponent",
      "movement",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / visuels auteur approuvés",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/animations/movement/opponent/raiiven_movement_opponent_6f.png",
      "format": "sprite-strip",
      "mime": "image/png",
      "frameCount": 6,
      "frameMs": 130,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-idle-player-gif-v1": {
    "id": "pack:capture:creature-raiiven-idle-player-gif-v1",
    "label": "Raiiven — idle DOS (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/animations/idle/player/raiiven_idle_dos.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-raiiven-idle-opponent-gif-v1",
    "label": "Raiiven — idle FACE (GIF)",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / Rigby2D",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/animations/idle/opponent/raiiven_idle_face.gif",
      "format": "animated-image",
      "mime": "image/gif",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-vipfer-ko-player-webp-v1": {
    "id": "pack:capture:creature-vipfer-ko-player-webp-v1",
    "label": "Vipfer — ko DOS",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "vipfer",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur 2026-12-13",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/vipfer/animations/ko/player/vipfer-ko-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  },
  "pack:capture:creature-vipfer-ko-opponent-webp-v1": {
    "id": "pack:capture:creature-vipfer-ko-opponent-webp-v1",
    "label": "Vipfer — ko FACE",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "vipfer",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSRPG / archive auteur 2026-12-13",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/vipfer/animations/ko/opponent/vipfer-ko-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "editor"
      ]
    }
  }
};
export const after = {
  "pack:capture:creature-carglasse-ko-player-webp-v1": {
    "id": "pack:capture:creature-carglasse-ko-player-webp-v1",
    "label": "Carglasse V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "carglasse",
      "ko",
      "animated",
      "player",
      "author-upload",
      "ice"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/carglasse/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 13,
      "frameMs": 61,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-carglasse-ko-opponent-webp-v1": {
    "id": "pack:capture:creature-carglasse-ko-opponent-webp-v1",
    "label": "Carglasse V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "carglasse",
      "ko",
      "animated",
      "opponent",
      "author-upload",
      "ice"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/carglasse/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 9,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-attack-player-v1": {
    "id": "pack:capture:creature-ephemus-attack-player-v1",
    "label": "Ephemus V3 — attack player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "attack",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/attack-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 59,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-attack-opponent-v1": {
    "id": "pack:capture:creature-ephemus-attack-opponent-v1",
    "label": "Ephemus V3 — attack opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "attack",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/attack-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 59,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-movement-player-v1": {
    "id": "pack:capture:creature-ephemus-movement-player-v1",
    "label": "Ephemus V3 — movement player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "movement",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 50,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-movement-opponent-v1": {
    "id": "pack:capture:creature-ephemus-movement-opponent-v1",
    "label": "Ephemus V3 — movement opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "movement",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 50,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-ko-player-v1": {
    "id": "pack:capture:creature-ephemus-ko-player-v1",
    "label": "Ephemus V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "ko",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-ko-opponent-v1": {
    "id": "pack:capture:creature-ephemus-ko-opponent-v1",
    "label": "Ephemus V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "ko",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-idle-player-gif-v1": {
    "id": "pack:capture:creature-ephemus-idle-player-gif-v1",
    "label": "Ephemus V3 — idle player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-ephemus-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-ephemus-idle-opponent-gif-v1",
    "label": "Ephemus V3 — idle opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "ephemus",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/ephemus/release-v10/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-feralune-ko-player-gif-v1": {
    "id": "pack:capture:creature-feralune-ko-player-gif-v1",
    "label": "Feralune V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "feralune",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/feralune/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 8,
      "frameMs": 170,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-feralune-ko-opponent-gif-v1": {
    "id": "pack:capture:creature-feralune-ko-opponent-gif-v1",
    "label": "Feralune V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "feralune",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/feralune/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 8,
      "frameMs": 120,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-attack-player-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-attack-player-12-v1",
    "label": "Freclairions V3 — attack player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "insect",
      "cybernetic",
      "electric",
      "lightning",
      "attack",
      "animated",
      "player",
      "dos"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/attack-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 23,
      "frameMs": 59,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-attack-opponent-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-attack-opponent-12-v1",
    "label": "Freclairions V3 — attack opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "electric",
      "insect",
      "cybernetic",
      "attack",
      "animated",
      "opponent",
      "face"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/attack-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 23,
      "frameMs": 59,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-movement-player-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-movement-player-12-v1",
    "label": "Freclairions V3 — movement player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "insect",
      "cybernetic",
      "electric",
      "lightning",
      "movement",
      "animated",
      "player",
      "dos",
      "flight",
      "flying"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-movement-opponent-12-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-movement-opponent-12-v1",
    "label": "Freclairions V3 — movement opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "electric",
      "insect",
      "cybernetic",
      "movement",
      "animated",
      "opponent",
      "face",
      "flight",
      "flying"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-ko-player-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-ko-player-v1",
    "label": "Freclairions V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "ko",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 20,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-ko-opponent-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-ko-opponent-v1",
    "label": "Freclairions V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "guepe-cybernetique",
      "ko",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 20,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-idle-player-gif-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-idle-player-gif-v1",
    "label": "Freclairions V3 — idle player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-guepe-cybernetique-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-guepe-cybernetique-idle-opponent-gif-v1",
    "label": "Freclairions V3 — idle opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/guepe-cybernetique/release-v10/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-attack-player-8-v1": {
    "id": "pack:capture:creature-lunaire-attack-player-8-v1",
    "label": "Kitsune Lunaire V3 — attack player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "player",
      "attack",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/attack-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 23,
      "frameMs": 61,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-attack-opponent-8-v1": {
    "id": "pack:capture:creature-lunaire-attack-opponent-8-v1",
    "label": "Kitsune Lunaire V3 — attack opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "opponent",
      "attack",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/attack-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 23,
      "frameMs": 61,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-movement-player-8-v1": {
    "id": "pack:capture:creature-lunaire-movement-player-8-v1",
    "label": "Kitsune Lunaire V3 — movement player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "player",
      "movement",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lunaire-movement-opponent-8-v1": {
    "id": "pack:capture:creature-lunaire-movement-opponent-8-v1",
    "label": "Kitsune Lunaire V3 — movement opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lunaire",
      "animated",
      "opponent",
      "movement",
      "spirit",
      "kitsune-lunaire"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-renard-lunaire-ko-player-v1": {
    "id": "pack:capture:creature-renard-lunaire-ko-player-v1",
    "label": "Kitsune Lunaire V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "renard-lunaire",
      "ko",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-renard-lunaire-ko-opponent-v1": {
    "id": "pack:capture:creature-renard-lunaire-ko-opponent-v1",
    "label": "Kitsune Lunaire V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "renard-lunaire",
      "ko",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-renard-lunaire-idle-player-gif-v1": {
    "id": "pack:capture:creature-renard-lunaire-idle-player-gif-v1",
    "label": "Kitsune Lunaire V3 — idle player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-renard-lunaire-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-renard-lunaire-idle-opponent-gif-v1",
    "label": "Kitsune Lunaire V3 — idle opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/renard-lunaire/release-v10/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-pieuvre-ko-player-webp-v1": {
    "id": "pack:capture:creature-pieuvre-ko-player-webp-v1",
    "label": "Krakenor V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "pieuvre",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/pieuvre/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 70,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-pieuvre-ko-opponent-webp-v1": {
    "id": "pack:capture:creature-pieuvre-ko-opponent-webp-v1",
    "label": "Krakenor V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "pieuvre",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/pieuvre/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 70,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-attack-dos-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-attack-dos-12-v1",
    "label": "Loup volcanique V3 — attack player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "attack",
      "animated",
      "dos",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/attack-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 60,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-attack-face-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-attack-face-12-v1",
    "label": "Loup volcanique V3 — attack opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "attack",
      "animated",
      "face"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/attack-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 60,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-movement-dos-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-movement-dos-12-v1",
    "label": "Loup volcanique V3 — movement player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "movement",
      "animated",
      "dos",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-movement-face-12-v1": {
    "id": "pack:capture:creature-loup-volcanique-movement-face-12-v1",
    "label": "Loup volcanique V3 — movement opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "fire",
      "lava",
      "movement",
      "animated",
      "face"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-ko-player-v1": {
    "id": "pack:capture:creature-loup-volcanique-ko-player-v1",
    "label": "Loup volcanique V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "ko",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-ko-opponent-v1": {
    "id": "pack:capture:creature-loup-volcanique-ko-opponent-v1",
    "label": "Loup volcanique V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "loup-volcanique",
      "ko",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-idle-player-gif-v1": {
    "id": "pack:capture:creature-loup-volcanique-idle-player-gif-v1",
    "label": "Loup volcanique V3 — idle player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-loup-volcanique-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-loup-volcanique-idle-opponent-gif-v1",
    "label": "Loup volcanique V3 — idle opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/loup-volcanique/release-v10/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-lupacier-ko-player-gif-v1": {
    "id": "pack:capture:creature-lupacier-ko-player-gif-v1",
    "label": "Lupacier V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lupacier",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/lupacier/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 16,
      "frameMs": 58,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-lupacier-ko-opponent-gif-v1": {
    "id": "pack:capture:creature-lupacier-ko-opponent-gif-v1",
    "label": "Lupacier V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "lupacier",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/lupacier/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 61,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-raiiven-attack-player-5-v1": {
    "id": "pack:capture:creature-raiiven-attack-player-5-v1",
    "label": "Raiiven V3 — attack player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "player",
      "attack",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/attack-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 24,
      "frameMs": 60,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-attack-opponent-5-v1": {
    "id": "pack:capture:creature-raiiven-attack-opponent-5-v1",
    "label": "Raiiven V3 — attack opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "opponent",
      "attack",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/attack-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 24,
      "frameMs": 60,
      "playbackMode": "once"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-movement-player-7-v1": {
    "id": "pack:capture:creature-raiiven-movement-player-7-v1",
    "label": "Raiiven V3 — movement player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "player",
      "movement",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-movement-opponent-6-v1": {
    "id": "pack:capture:creature-raiiven-movement-opponent-6-v1",
    "label": "Raiiven V3 — movement opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "animated",
      "opponent",
      "movement",
      "spirit",
      "approved-20261119"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 12,
      "frameMs": 45,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-ko-player-v1": {
    "id": "pack:capture:creature-raiiven-ko-player-v1",
    "label": "Raiiven V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "ko",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-raiiven-ko-opponent-v1": {
    "id": "pack:capture:creature-raiiven-ko-opponent-v1",
    "label": "Raiiven V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "raiiven",
      "ko",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 22,
      "frameMs": 60,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-raiiven-idle-player-gif-v1": {
    "id": "pack:capture:creature-raiiven-idle-player-gif-v1",
    "label": "Raiiven V3 — idle player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "player"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-raiiven-idle-opponent-gif-v1": {
    "id": "pack:capture:creature-raiiven-idle-opponent-gif-v1",
    "label": "Raiiven V3 — idle opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "idle",
      "animated",
      "opponent"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/raiiven/release-v10/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture",
        "editor"
      ]
    }
  },
  "pack:capture:creature-vipfer-ko-player-webp-v1": {
    "id": "pack:capture:creature-vipfer-ko-player-webp-v1",
    "label": "Vipfer V3 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "vipfer",
      "ko",
      "animated",
      "player",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/vipfer/release-v10/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 70,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  },
  "pack:capture:creature-vipfer-ko-opponent-webp-v1": {
    "id": "pack:capture:creature-vipfer-ko-opponent-webp-v1",
    "label": "Vipfer V3 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "vipfer",
      "ko",
      "animated",
      "opponent",
      "author-upload"
    ],
    "source": {
      "scope": "pack",
      "packId": "capture",
      "author": "GenSrpG",
      "license": "project-internal"
    },
    "resource": {
      "file": "capture/creatures/vipfer/release-v10/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 25,
      "frameMs": 70,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "editor",
        "combat",
        "capture"
      ]
    }
  }
};
export function assertReworkV3(catalog) {
  const rows = new Map(catalog.assets.map(row=>[row.id,row]));
  assert.equal(rows.size,catalog.assets.length);
  assert.equal(catalog.counts.assets,rows.size);
  assert.equal(Object.keys(after).length,50);
  for(const [id,row] of Object.entries(after)) assert.deepEqual(rows.get(id),row,id);
  assert.equal(catalog.assets.filter(row=>row.resource?.file?.includes("/release-v10/")).length,50);
}
export function historicalReworkV3(catalog) {
  assertReworkV3(catalog);
  const result=structuredClone(catalog);
  result.assets = result.assets.filter(row=>!(row.id in after)||row.id in before).map(row=>before[row.id]??row);
  result.counts.assets=result.assets.length;
  result.counts.sprites=result.assets.filter(row=>row.assetType==="sprite").length;
  return result;
}
