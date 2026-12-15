import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const cat=JSON.parse(readFileSync(new URL('../../data/assets/catalog/global-visual-assets.v1.json',import.meta.url)));
const expected=[
  {
    "id": "pack:capture:creature-braisombre-attack-dos-12-v1",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/attack-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 24,
      "frameMs": 40,
      "playbackMode": "once"
    }
  },
  {
    "id": "pack:capture:creature-braisombre-attack-face-12-v1",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/attack-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 24,
      "frameMs": 40,
      "playbackMode": "once"
    }
  },
  {
    "id": "pack:capture:creature-braisombre-movement-dos-12-v1",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 24,
      "frameMs": 40,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-braisombre-movement-face-12-v1",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 24,
      "frameMs": 40,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-braisombre-idle-player-gif-v1",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-braisombre-idle-opponent-gif-v1",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-idle-player-gif-v1",
    "resource": {
      "file": "capture/creatures/golem-moussu/release-v2/idle-player.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-idle-opponent-gif-v1",
    "resource": {
      "file": "capture/creatures/golem-moussu/release-v2/idle-opponent.webp",
      "format": "animated-image",
      "mime": "image/webp",
      "frameCount": 1,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-movement-dos-12-v1",
    "resource": {
      "file": "capture/creatures/golem-moussu/release-v2/movement-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 32,
      "frameMs": 40,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-movement-face-12-v1",
    "resource": {
      "file": "capture/creatures/golem-moussu/release-v2/movement-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 32,
      "frameMs": 40,
      "playbackMode": "loop"
    }
  },
  {
    "id": "pack:capture:creature-braisombre-player-01",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/model-player.webp",
      "mime": "image/webp"
    }
  },
  {
    "id": "pack:capture:creature-braisombre-opponent-01",
    "resource": {
      "file": "capture/creatures/braisombre/release-v2/model-opponent.webp",
      "mime": "image/webp"
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-player-01",
    "resource": {
      "file": "capture/creatures/golem-moussu/release-v2/model-player.webp",
      "mime": "image/webp"
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-opponent-01",
    "resource": {
      "file": "capture/creatures/golem-moussu/release-v2/model-opponent.webp",
      "mime": "image/webp"
    }
  }
];
const retired=[
  "capture/creatures/braisombre/animations/attack/dos/atlases/braisombre_attack_dos_12_atlas.webp",
  "capture/creatures/braisombre/animations/attack/face/atlases/braisombre_attack_face_12_atlas.webp",
  "capture/creatures/braisombre/animations/movement/dos/atlases/braisombre_flight_dos_12_atlas.webp",
  "capture/creatures/braisombre/animations/movement/face/atlases/braisombre_flight_face_12_atlas.webp",
  "capture/creatures/braisombre/animations/idle/player/braisombre_idle_dos.gif",
  "capture/creatures/braisombre/animations/idle/opponent/braisombre_idle_face.gif",
  "capture/creatures/golem_moussu/animations/idle/player/moussados_idle_dos.gif",
  "capture/creatures/golem_moussu/animations/idle/opponent/moussados_idle_face.gif",
  "capture/creatures/golem_moussu/animations/movement/dos/atlases/golem_moussu_movement_dos_12_atlas.webp",
  "capture/creatures/golem_moussu/animations/movement/face/atlases/golem_moussu_movement_face_12_atlas.webp",
  "capture/creatures/braisombre/runtime/braisombre_player.webp",
  "capture/creatures/braisombre/runtime/braisombre_opponent.webp",
  "capture/creatures/golem_moussu/runtime/golem_moussu_player.webp",
  "capture/creatures/golem_moussu/runtime/golem_moussu_opponent.webp"
];
test('Dracendre and Moussados replace 14 stable IDs without parallel active resources',()=>{
 assert.equal(cat.assets.length,new Set(cat.assets.map(a=>a.id)).size);
 assert.equal(cat.counts.assets,cat.assets.length);
 for(const row of expected)assert.deepEqual(cat.assets.find(a=>a.id===row.id)?.resource,row.resource);
 assert.ok(retired.every(file=>!cat.assets.some(a=>a.resource.file===file)));
 assert.equal(cat.assets.filter(a=>a.resource?.file?.startsWith('capture/creatures/braisombre/release-v2/')||a.resource?.file?.startsWith('capture/creatures/golem-moussu/release-v2/')).length,18);
});

test('Four directional KO resources are canonical, once only and retain the last real frame',()=>{
 for(const row of [
  {
    "id": "pack:capture:creature-braisombre-ko-player-release-v2",
    "label": "Dracendre V2 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "braisombre",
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
      "file": "capture/creatures/braisombre/release-v2/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 32,
      "frameMs": 50,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  {
    "id": "pack:capture:creature-braisombre-ko-opponent-release-v2",
    "label": "Dracendre V2 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "braisombre",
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
      "file": "capture/creatures/braisombre/release-v2/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 32,
      "frameMs": 50,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-ko-player-release-v2",
    "label": "Moussados V2 — ko player",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "golem-moussu",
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
      "file": "capture/creatures/golem-moussu/release-v2/ko-player-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 36,
      "frameMs": 45,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  },
  {
    "id": "pack:capture:creature-golem-moussu-ko-opponent-release-v2",
    "label": "Moussados V2 — ko opponent",
    "assetType": "sprite",
    "mediaType": "image",
    "category": "creature",
    "tags": [
      "capture",
      "creature",
      "golem-moussu",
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
      "file": "capture/creatures/golem-moussu/release-v2/ko-opponent-strip.webp",
      "format": "sprite-strip",
      "mime": "image/webp",
      "frameCount": 36,
      "frameMs": 45,
      "playbackMode": "hold-last"
    },
    "compatibility": {
      "uses": [
        "combat",
        "capture"
      ]
    }
  }
])assert.deepEqual(cat.assets.find(a=>a.id===row.id),row);
});
