import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Release animations-refaites-v2 (2026-12-26): seven creatures redrawn by the author.
// This replaces the delivery tests of the media it superseded. Files stay in the
// Release; the catalogue only keeps the stable IDs and their resource paths.
const root=new URL('../../',import.meta.url);
const read=p=>readFileSync(new URL(p,root));
const catalog=JSON.parse(read('data/assets/catalog/global-visual-assets.v1.json'));
const redrawn={
 "pack:capture:creature-ailevent-attack-opponent-12-v1": "capture/creatures/ailevent/release-v9/attack-opponent-strip.webp",
 "pack:capture:creature-ailevent-attack-player-12-v1": "capture/creatures/ailevent/release-v9/attack-player-strip.webp",
 "pack:capture:creature-ailevent-idle-opponent-gif-v1": "capture/creatures/ailevent/release-v9/idle-opponent.webp",
 "pack:capture:creature-ailevent-idle-player-gif-v1": "capture/creatures/ailevent/release-v9/idle-player.webp",
 "pack:capture:creature-ailevent-ko-opponent-v1": "capture/creatures/ailevent/release-v9/ko-opponent-strip.webp",
 "pack:capture:creature-ailevent-ko-player-v1": "capture/creatures/ailevent/release-v9/ko-player-strip.webp",
 "pack:capture:creature-ailevent-movement-opponent-12-v1": "capture/creatures/ailevent/release-v9/movement-opponent-strip.webp",
 "pack:capture:creature-ailevent-movement-player-10-v1": "capture/creatures/ailevent/release-v9/movement-player-strip.webp",
 "pack:capture:creature-ailevent-opponent-01": "capture/creatures/ailevent/release-v9/model-opponent.webp",
 "pack:capture:creature-ailevent-player-01": "capture/creatures/ailevent/release-v9/model-player.webp",
 "pack:capture:creature-chat-mystique-idle-opponent-gif-v1": "capture/creatures/chat-mystique/release-v9/idle-opponent.webp",
 "pack:capture:creature-chat-mystique-idle-player-gif-v1": "capture/creatures/chat-mystique/release-v9/idle-player.webp",
 "pack:capture:creature-chat-mystique-ko-opponent-v1": "capture/creatures/chat-mystique/release-v9/ko-opponent-strip.webp",
 "pack:capture:creature-chat-mystique-ko-player-v1": "capture/creatures/chat-mystique/release-v9/ko-player-strip.webp",
 "pack:capture:creature-chat-mystique-opponent-01": "capture/creatures/chat-mystique/release-v9/model-opponent.webp",
 "pack:capture:creature-chat-mystique-player-01": "capture/creatures/chat-mystique/release-v9/model-player.webp",
 "pack:capture:creature-cheval-de-feu-attack-opponent-5-v1": "capture/creatures/cheval-de-feu/release-v9/attack-opponent-strip.webp",
 "pack:capture:creature-cheval-de-feu-attack-player-5-v1": "capture/creatures/cheval-de-feu/release-v9/attack-player-strip.webp",
 "pack:capture:creature-cheval-de-feu-idle-opponent-gif-v1": "capture/creatures/cheval-de-feu/release-v9/idle-opponent.webp",
 "pack:capture:creature-cheval-de-feu-idle-player-gif-v1": "capture/creatures/cheval-de-feu/release-v9/idle-player.webp",
 "pack:capture:creature-cheval-de-feu-ko-opponent-v1": "capture/creatures/cheval-de-feu/release-v9/ko-opponent-strip.webp",
 "pack:capture:creature-cheval-de-feu-ko-player-v1": "capture/creatures/cheval-de-feu/release-v9/ko-player-strip.webp",
 "pack:capture:creature-cheval-de-feu-movement-opponent-6-v1": "capture/creatures/cheval-de-feu/release-v9/movement-opponent-strip.webp",
 "pack:capture:creature-cheval-de-feu-movement-player-7-v1": "capture/creatures/cheval-de-feu/release-v9/movement-player-strip.webp",
 "pack:capture:creature-cheval-de-feu-opponent-v1": "capture/creatures/cheval-de-feu/release-v9/model-opponent.webp",
 "pack:capture:creature-cheval-de-feu-player-v1": "capture/creatures/cheval-de-feu/release-v9/model-player.webp",
 "pack:capture:creature-heriplante-attack-opponent-12-v1": "capture/creatures/heriplante/release-v9/attack-opponent-strip.webp",
 "pack:capture:creature-heriplante-attack-player-12-v1": "capture/creatures/heriplante/release-v9/attack-player-strip.webp",
 "pack:capture:creature-heriplante-idle-opponent-gif-v1": "capture/creatures/heriplante/release-v9/idle-opponent.webp",
 "pack:capture:creature-heriplante-idle-player-gif-v1": "capture/creatures/heriplante/release-v9/idle-player.webp",
 "pack:capture:creature-heriplante-ko-opponent-v1": "capture/creatures/heriplante/release-v9/ko-opponent-strip.webp",
 "pack:capture:creature-heriplante-ko-player-v1": "capture/creatures/heriplante/release-v9/ko-player-strip.webp",
 "pack:capture:creature-heriplante-movement-opponent-12-v1": "capture/creatures/heriplante/release-v9/movement-opponent-strip.webp",
 "pack:capture:creature-heriplante-movement-player-12-v1": "capture/creatures/heriplante/release-v9/movement-player-strip.webp",
 "pack:capture:creature-heriplante-opponent-01": "capture/creatures/heriplante/release-v9/model-opponent.webp",
 "pack:capture:creature-heriplante-player-01": "capture/creatures/heriplante/release-v9/model-player.webp",
 "pack:capture:creature-maraileron-attack-opponent-12-v1": "capture/creatures/maraileron/release-v9/attack-opponent-strip.webp",
 "pack:capture:creature-maraileron-attack-player-12-v1": "capture/creatures/maraileron/release-v9/attack-player-strip.webp",
 "pack:capture:creature-maraileron-idle-opponent-gif-v1": "capture/creatures/maraileron/release-v9/idle-opponent.webp",
 "pack:capture:creature-maraileron-idle-player-gif-v1": "capture/creatures/maraileron/release-v9/idle-player.webp",
 "pack:capture:creature-maraileron-ko-opponent-v1": "capture/creatures/maraileron/release-v9/ko-opponent-strip.webp",
 "pack:capture:creature-maraileron-ko-player-v1": "capture/creatures/maraileron/release-v9/ko-player-strip.webp",
 "pack:capture:creature-maraileron-movement-opponent-12-v1": "capture/creatures/maraileron/release-v9/movement-opponent-strip.webp",
 "pack:capture:creature-maraileron-movement-player-6-v1": "capture/creatures/maraileron/release-v9/movement-player-strip.webp",
 "pack:capture:creature-maraileron-opponent-01": "capture/creatures/maraileron/release-v9/model-opponent.webp",
 "pack:capture:creature-maraileron-player-01": "capture/creatures/maraileron/release-v9/model-player.webp",
 "pack:capture:creature-pourpre-attack-opponent-12-v1": "capture/creatures/pourpre/release-v9/attack-opponent-strip.webp",
 "pack:capture:creature-pourpre-attack-player-8-v1": "capture/creatures/pourpre/release-v9/attack-player-strip.webp",
 "pack:capture:creature-pourpre-idle-opponent-gif-v1": "capture/creatures/pourpre/release-v9/idle-opponent.webp",
 "pack:capture:creature-pourpre-idle-player-gif-v1": "capture/creatures/pourpre/release-v9/idle-player.webp",
 "pack:capture:creature-pourpre-ko-opponent-v1": "capture/creatures/pourpre/release-v9/ko-opponent-strip.webp",
 "pack:capture:creature-pourpre-ko-player-v1": "capture/creatures/pourpre/release-v9/ko-player-strip.webp",
 "pack:capture:creature-pourpre-movement-opponent-12-v1": "capture/creatures/pourpre/release-v9/movement-opponent-strip.webp",
 "pack:capture:creature-pourpre-movement-player-8-v1": "capture/creatures/pourpre/release-v9/movement-player-strip.webp",
 "pack:capture:creature-pourpre-opponent-01": "capture/creatures/pourpre/release-v9/model-opponent.webp",
 "pack:capture:creature-pourpre-player-01": "capture/creatures/pourpre/release-v9/model-player.webp",
 "pack:capture:creature-venombre-idle-opponent-gif-v1": "capture/creatures/venombre/release-v9/idle-opponent.webp",
 "pack:capture:creature-venombre-idle-player-gif-v1": "capture/creatures/venombre/release-v9/idle-player.webp",
 "pack:capture:creature-venombre-ko-opponent-v1": "capture/creatures/venombre/release-v9/ko-opponent-strip.webp",
 "pack:capture:creature-venombre-ko-player-v1": "capture/creatures/venombre/release-v9/ko-player-strip.webp",
 "pack:capture:creature-venombre-opponent-01": "capture/creatures/venombre/release-v9/model-opponent.webp",
 "pack:capture:creature-venombre-player-01": "capture/creatures/venombre/release-v9/model-player.webp",
 "pack:capture:creature-violette-attack-opponent-8-v1": "capture/creatures/chat-mystique/release-v9/attack-opponent-strip.webp",
 "pack:capture:creature-violette-attack-player-8-v1": "capture/creatures/chat-mystique/release-v9/attack-player-strip.webp",
 "pack:capture:creature-violette-movement-opponent-8-v1": "capture/creatures/chat-mystique/release-v9/movement-opponent-strip.webp",
 "pack:capture:creature-violette-movement-player-8-v1": "capture/creatures/chat-mystique/release-v9/movement-player-strip.webp",
 "pack:capture:venombre-attack-opponent-8-v1": "capture/creatures/venombre/release-v9/attack-opponent-strip.webp",
 "pack:capture:venombre-attack-player-8-v1": "capture/creatures/venombre/release-v9/attack-player-strip.webp",
 "pack:capture:venombre-movement-opponent-8-v1": "capture/creatures/venombre/release-v9/movement-opponent-strip.webp",
 "pack:capture:venombre-movement-player-8-v1": "capture/creatures/venombre/release-v9/movement-player-strip.webp"
};
const removed=[
 "capture/creatures/ailevent/animations/attack/opponent/atlases/ailevent_attack_opponent_12_atlas.webp",
 "capture/creatures/ailevent/animations/attack/player/atlases/ailevent_attack_player_12_atlas.webp",
 "capture/creatures/ailevent/animations/idle/opponent/ailevent_idle_face.gif",
 "capture/creatures/ailevent/animations/idle/player/ailevent_idle_dos.gif",
 "capture/creatures/ailevent/animations/movement/opponent/atlases/ailevent_movement_opponent_12_atlas.webp",
 "capture/creatures/ailevent/animations/movement/player/atlases/ailevent_movement_player_10_atlas.webp",
 "capture/creatures/ailevent/runtime/ailevent_opponent.webp",
 "capture/creatures/ailevent/runtime/ailevent_player.webp",
 "capture/creatures/chat_mystique/animations/idle/opponent/noctigriffe_idle_face.gif",
 "capture/creatures/chat_mystique/animations/idle/player/noctigriffe_idle_dos.gif",
 "capture/creatures/chat_mystique/runtime/chat_mystique_opponent.webp",
 "capture/creatures/chat_mystique/runtime/chat_mystique_player.webp",
 "capture/creatures/cheval-de-feu/animations/attack-opponent.webp",
 "capture/creatures/cheval-de-feu/animations/attack-player.webp",
 "capture/creatures/cheval-de-feu/animations/movement-opponent.webp",
 "capture/creatures/cheval-de-feu/animations/movement-player.webp",
 "capture/creatures/cheval-de-feu/runtime/dos.webp",
 "capture/creatures/cheval-de-feu/runtime/face.webp",
 "capture/creatures/creature_pourpre/animations/attack/opponent/atlases/creature_pourpre_attack_opponent_12_atlas.webp",
 "capture/creatures/creature_pourpre/animations/attack/player/atlases/creature_pourpre_attack_player_8_atlas.webp",
 "capture/creatures/creature_pourpre/animations/idle/opponent/vyrame_idle_face.gif",
 "capture/creatures/creature_pourpre/animations/idle/player/vyrame_idle_dos.gif",
 "capture/creatures/creature_pourpre/animations/movement/opponent/atlases/creature_pourpre_movement_opponent_12_atlas.webp",
 "capture/creatures/creature_pourpre/animations/movement/player/atlases/creature_pourpre_movement_player_8_atlas.webp",
 "capture/creatures/creature_pourpre/runtime/creature_pourpre_dos.png",
 "capture/creatures/creature_pourpre/runtime/creature_pourpre_face.png",
 "capture/creatures/creature_violette/animations/attack/opponent/atlases/creature_violette_attack_face_atlas.webp",
 "capture/creatures/creature_violette/animations/attack/player/atlases/creature_violette_attack_player_8_atlas.webp",
 "capture/creatures/creature_violette/animations/movement/opponent/atlases/creature_violette_movement_face_atlas.webp",
 "capture/creatures/creature_violette/animations/movement/player/atlases/creature_violette_movement_player_8_atlas.webp",
 "capture/creatures/heriplante/animations/attack/opponent/atlases/heriplante_attack_opponent_12f_strip.webp",
 "capture/creatures/heriplante/animations/attack/player/atlases/heriplante_attack_player_12f.webp",
 "capture/creatures/heriplante/animations/idle/opponent/grainou_idle_face.gif",
 "capture/creatures/heriplante/animations/idle/player/grainou_idle_dos.gif",
 "capture/creatures/heriplante/animations/movement/opponent/atlases/heriplante_movement_opponent_12f.webp",
 "capture/creatures/heriplante/animations/movement/player/atlases/heriplante_movement_player_12f.webp",
 "capture/creatures/heriplante/runtime/heriplante_adversaire_face.png",
 "capture/creatures/heriplante/runtime/heriplante_joueur_dos.png",
 "capture/creatures/maraileron/animations/attack/opponent/atlases/maraileron_attack_opponent_12_atlas.webp",
 "capture/creatures/maraileron/animations/attack/player/atlases/maraileron_attack_player_12_atlas.webp",
 "capture/creatures/maraileron/animations/idle/opponent/maraileron_idle_face.gif",
 "capture/creatures/maraileron/animations/idle/player/maraileron_idle_dos.gif",
 "capture/creatures/maraileron/animations/movement/opponent/atlases/maraileron_movement_opponent_12_atlas.webp",
 "capture/creatures/maraileron/animations/movement/player/atlases/maraileron_movement_player_6_atlas.webp",
 "capture/creatures/maraileron/runtime/maraileron_opponent.webp",
 "capture/creatures/maraileron/runtime/maraileron_player.webp",
 "capture/creatures/venombre/animations/attack/opponent/atlases/venombre_attack_face_atlas.webp",
 "capture/creatures/venombre/animations/attack/player/atlases/venombre_attack_player_8_atlas.webp",
 "capture/creatures/venombre/animations/idle/opponent/venombre_idle_face.gif",
 "capture/creatures/venombre/animations/idle/player/venombre_idle_dos.gif",
 "capture/creatures/venombre/animations/movement/opponent/atlases/venombre_movement_face_atlas.webp",
 "capture/creatures/venombre/animations/movement/player/atlases/venombre_movement_player_8_atlas.webp",
 "capture/creatures/venombre/runtime/venombre_opponent.webp",
 "capture/creatures/venombre/runtime/venombre_player.webp"
];
const sources={
 "_incoming/AILEVENT_FACE_2_ANIMATIONS_VALIDEE.zip": "dde8c1bab4d8a2b0812e5593a7c268d0b0ae2c4f8ec5e5bccbb9179c4bdabca5",
 "_incoming/AILEVENT_DOS_2_ANIMATIONS_PLUS_MODELE_JOUEUR.zip": "5a72b3644c8bc99ffe7f00c39f51551398824ca0d2651f9f6d7bea4f4cd25ee8",
 "_incoming/MARAILERON_FACE_2_ANIMATIONS_NAGE_ATTAQUE.zip": "96e5c35a577b73bda926dedc29ee4cf16b565e474283e925fc6bc9aa8fc6aa30",
 "_incoming/CREATURE_AQUATIQUE_2_ANIMATIONS_NAGE_ATTAQUE.zip": "397e5435260bbb48f0c33591c1a2eb15c51942e4857a552e4e38e70ad018ea2a"
};
test('each redrawn ID resolves once to its release-v9 media, selectable in the editor',()=>{
  assert.equal(Object.keys(redrawn).length,70);
  for(const [id,file] of Object.entries(redrawn)){
    const rows=catalog.assets.filter(a=>a.id===id);
    assert.equal(rows.length,1,id);
    assert.equal(rows[0].resource.file,file,id);
    assert.match(file,/^capture\/creatures\/[a-z-]+\/release-v9\//);
    assert.ok(rows[0].compatibility.uses.includes('editor'),id);
    assert.equal(existsSync(new URL('assets/library/'+file,root)),false,'no Release binary in Git: '+file);
  }
});
test('superseded runtime files are gone and no catalogue row points to them',()=>{
  const used=new Set(catalog.assets.map(a=>a.resource.file));
  for(const file of removed){
    assert.equal(used.has(file),false,file);
    assert.equal(existsSync(new URL('assets/library/'+file,root)),false,file);
  }
});
test('author source archives are kept unmodified',()=>{
  for(const [file,sha] of Object.entries(sources))
    assert.equal(createHash('sha256').update(read(file)).digest('hex'),sha,file);
});
