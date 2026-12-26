import {before as beforeV3, after as afterV3} from "./rework-v3-catalog.mjs";
// Test-only archival provenance, never used by the runtime. Old media must remain intact until the usage audit.
import assert from 'node:assert/strict';
const migrations=new Map([
  [
    "pack:capture:creature-braisombre-opponent-01",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/model-opponent.webp",
        "mime": "image/webp"
      },
      "archive": {
        "file": "capture/creatures/braisombre/runtime/braisombre_opponent.webp",
        "mime": "image/webp",
        "revision": "validated-v9"
      }
    }
  ],
  [
    "pack:capture:creature-braisombre-player-01",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/model-player.webp",
        "mime": "image/webp"
      },
      "archive": {
        "file": "capture/creatures/braisombre/runtime/braisombre_player.webp",
        "mime": "image/webp",
        "revision": "validated-v9"
      }
    }
  ],
  [
    "pack:capture:creature-golem-moussu-opponent-01",
    {
      "active": {
        "file": "capture/creatures/golem-moussu/release-v2/model-opponent.webp",
        "mime": "image/webp"
      },
      "archive": {
        "file": "capture/creatures/golem_moussu/runtime/golem_moussu_opponent.webp",
        "mime": "image/webp"
      }
    }
  ],
  [
    "pack:capture:creature-golem-moussu-player-01",
    {
      "active": {
        "file": "capture/creatures/golem-moussu/release-v2/model-player.webp",
        "mime": "image/webp"
      },
      "archive": {
        "file": "capture/creatures/golem_moussu/runtime/golem_moussu_player.webp",
        "mime": "image/webp"
      }
    }
  ],
  [
    "pack:capture:creature-golem-moussu-movement-face-12-v1",
    {
      "active": {
        "file": "capture/creatures/golem-moussu/release-v2/movement-opponent-strip.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 32,
        "frameMs": 40,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/golem_moussu/animations/movement/face/atlases/golem_moussu_movement_face_12_atlas.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 12,
        "frameMs": 85,
        "playbackMode": "loop"
      }
    }
  ],
  [
    "pack:capture:creature-golem-moussu-movement-dos-12-v1",
    {
      "active": {
        "file": "capture/creatures/golem-moussu/release-v2/movement-player-strip.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 32,
        "frameMs": 40,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/golem_moussu/animations/movement/dos/atlases/golem_moussu_movement_dos_12_atlas.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 12,
        "frameMs": 90,
        "playbackMode": "loop"
      }
    }
  ],
  [
    "pack:capture:creature-braisombre-movement-face-12-v1",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/movement-opponent-strip.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 24,
        "frameMs": 40,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/braisombre/animations/movement/face/atlases/braisombre_flight_face_12_atlas.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 12,
        "frameMs": 90,
        "playbackMode": "loop"
      }
    }
  ],
  [
    "pack:capture:creature-braisombre-attack-face-12-v1",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/attack-opponent-strip.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 24,
        "frameMs": 40,
        "playbackMode": "once"
      },
      "archive": {
        "file": "capture/creatures/braisombre/animations/attack/face/atlases/braisombre_attack_face_12_atlas.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 12,
        "frameMs": 100,
        "playbackMode": "once"
      }
    }
  ],
  [
    "pack:capture:creature-braisombre-movement-dos-12-v1",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/movement-player-strip.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 24,
        "frameMs": 40,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/braisombre/animations/movement/dos/atlases/braisombre_flight_dos_12_atlas.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 12,
        "frameMs": 90,
        "playbackMode": "loop"
      }
    }
  ],
  [
    "pack:capture:creature-braisombre-attack-dos-12-v1",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/attack-player-strip.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 24,
        "frameMs": 40,
        "playbackMode": "once"
      },
      "archive": {
        "file": "capture/creatures/braisombre/animations/attack/dos/atlases/braisombre_attack_dos_12_atlas.webp",
        "format": "sprite-strip",
        "mime": "image/webp",
        "frameCount": 12,
        "frameMs": 100,
        "playbackMode": "once"
      }
    }
  ],
  [
    "pack:capture:creature-golem-moussu-idle-opponent-gif-v1",
    {
      "active": {
        "file": "capture/creatures/golem-moussu/release-v2/idle-opponent.webp",
        "format": "animated-image",
        "mime": "image/webp",
        "frameCount": 1,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/golem_moussu/animations/idle/opponent/moussados_idle_face.gif",
        "format": "animated-image",
        "mime": "image/gif",
        "frameCount": 1,
        "playbackMode": "loop"
      }
    }
  ],
  [
    "pack:capture:creature-golem-moussu-idle-player-gif-v1",
    {
      "active": {
        "file": "capture/creatures/golem-moussu/release-v2/idle-player.webp",
        "format": "animated-image",
        "mime": "image/webp",
        "frameCount": 1,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/golem_moussu/animations/idle/player/moussados_idle_dos.gif",
        "format": "animated-image",
        "mime": "image/gif",
        "frameCount": 1,
        "playbackMode": "loop"
      }
    }
  ],
  [
    "pack:capture:creature-braisombre-idle-opponent-gif-v1",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/idle-opponent.webp",
        "format": "animated-image",
        "mime": "image/webp",
        "frameCount": 1,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/braisombre/animations/idle/opponent/braisombre_idle_face.gif",
        "format": "animated-image",
        "mime": "image/gif",
        "frameCount": 1,
        "playbackMode": "loop"
      }
    }
  ],
  [
    "pack:capture:creature-braisombre-idle-player-gif-v1",
    {
      "active": {
        "file": "capture/creatures/braisombre/release-v2/idle-player.webp",
        "format": "animated-image",
        "mime": "image/webp",
        "frameCount": 1,
        "playbackMode": "loop"
      },
      "archive": {
        "file": "capture/creatures/braisombre/animations/idle/player/braisombre_idle_dos.gif",
        "format": "animated-image",
        "mime": "image/gif",
        "frameCount": 1,
        "playbackMode": "loop"
      }
    }
  ]
]);
export function archivedCreatureResource(asset){
 const entry=migrations.get(asset.id);
 if(!entry){
  if(beforeV3[asset.id]) { assert.deepEqual(asset,afterV3[asset.id],asset.id); return beforeV3[asset.id].resource; }
  return asset.resource;
 }
 assert.deepEqual(asset.resource,entry.active,'Only the verified V2 resource may be active: '+asset.id);
 return entry.archive;
}
