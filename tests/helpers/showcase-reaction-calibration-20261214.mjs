// Test-only reverse projection; exact prior Git blobs remain the authority for all other fields.
import assert from "node:assert/strict";
import {beforeAnimationWiringV1} from "./showcase-animation-wiring-20261224.mjs";
export const reactionCalibrationBaselineV1 = [
  [
    "Ephemus",
    600,
    true,
    "c094cae37735c9efa57eda29c15ba2a3e7ec3509"
  ],
  [
    "Veldra_crea",
    1500,
    true,
    "dac0d4b041278498b788670b7b48a01cad922cb0"
  ],
  [
    "Vipfer",
    900,
    true,
    "e5e3224b0572fbbc0eae473ca8fef659ab1b76ab"
  ],
  [
    "carglasse",
    400,
    true,
    "7ab4eb99d43b4614d473c03186878be10a77201a"
  ],
  [
    "crea-loup",
    250,
    true,
    "b2e8a52f38c7c26aed040371af96d1ca7f278c03"
  ],
  [
    "crea_ailevent",
    250,
    true,
    "2b4fcdcd105889b59f24d6ec4cb6f69148ba30ec"
  ],
  [
    "crea_crys_2",
    400,
    false,
    "1b50d765beeed99a3c3a51cc8d8e98ebf031bda5"
  ],
  [
    "crea_dracendre",
    250,
    true,
    "82008fe7b32a6e6617e85328edf910c565d7cb3c"
  ],
  [
    "crea_foudrillon",
    250,
    false,
    "d10cc9750a4a2e4ac0bb6a628007c7248e41210b"
  ],
  [
    "crea_lumilo",
    400,
    true,
    "a700aadf0a4bfa1b1b210bc5c830fc717c9e297c"
  ],
  [
    "crea_maraileron",
    250,
    true,
    "bb63199442db856fc0e912f765e5abb295950e21"
  ],
  [
    "crea_mer_3",
    250,
    true,
    "c16050ceb538a77a8dafba82ba379864ed7cad7f"
  ],
  [
    "crea_mossback",
    250,
    true,
    "c94425a8d386d411e09d974ff39ad484525b52e0"
  ],
  [
    "crea_nat_1",
    800,
    false,
    "b03499dad61febc94f0859e5110b30fe220f0c4d"
  ],
  [
    "crea_ombre_2",
    400,
    false,
    "610feacaad78cce931ebd8a9a7e300d5b68c1dfb"
  ],
  [
    "crea_scar_2",
    700,
    false,
    "a24f3f294382352a9d30f8fb92b0114c92f46d20"
  ],
  [
    "crea_selachombre",
    500,
    true,
    "f3e7ad0a291177baf15f129c6b5d8f5cbeb2115d"
  ],
  [
    "crea_sylvorne",
    320,
    true,
    "34bdcc7c9b12bb69f23d6728da0b77825a89ddd4"
  ],
  [
    "crea_tox_2",
    350,
    true,
    "80d84628b3dbe4c972daeebb59dc26ee8daebc39"
  ],
  [
    "crea_voltik",
    250,
    true,
    "14f395a14d9a7a1f131edda1b22340309c9bd40c"
  ],
  [
    "crea_vyrame",
    500,
    true,
    "61b1fd10ab62d6b1ecbff6d57a0e30322b69e56f"
  ],
  [
    "feralune",
    450,
    true,
    "592348273c0cf6e415b53c5714ab411f751dc255"
  ],
  [
    "gorice",
    400,
    true,
    "ef69e956d067add2ff9d07cc2b64e4102cb6d31a"
  ],
  [
    "kitsune_lunaire",
    400,
    true,
    "ab99faa6f2584d55cbe3e52db74b7c1f8232be91"
  ],
  [
    "lupacier",
    450,
    true,
    "c259a5d25221fb6e5b48b4bfc333dc84eae23934"
  ],
  [
    "manteor",
    500,
    false,
    "a52d9d045b5355e9c00e9e9f9dc188171a171261"
  ],
  [
    "polocendre",
    800,
    true,
    "6a327b1758846808903247abcc79060e77d936b1"
  ],
  [
    "raiiven",
    400,
    true,
    "819a63ee3a63e9f1b5acac006ba2c8d142c77ecf"
  ],
  [
    "veuve-jaune",
    600,
    true,
    "22a8eda3f2ce131a891909bad4f7ae2fc86f2003"
  ]
];
export const defaultReactionFxV1 = Object.freeze({assetId:"pack:capture:sprite-teleportation-1",displayScale:1,durationMs:500,offsetX:0,offsetY:0});
export function beforeReactionCalibrationV1(input) {
 const record=beforeAnimationWiringV1(input);
 const row=reactionCalibrationBaselineV1.find(x=>x[0]===record?.draft?.id);
 if(!row)return record;
 const [,window,added]=row;
 const draft=record.draft,visual=draft.presentation.visual;
 assert.equal(draft.combat.reaction.activeWindowMs,500,"calibrated active reaction");
 const restored=JSON.parse(JSON.stringify(record));
 const p=restored.draft.presentation;
  // Reverse only the verified Release V2 frame metadata; historical byte checks remain intact.
  if (["crea_dracendre","crea_mossback"].includes(restored.draft.id) && p.visual.movement.frameCount>1) {
    const dragon=restored.draft.id==="crea_dracendre";
    assert.deepEqual(p.visual.movementScaleByView,dragon?{player:1.2,opponent:1.2}:{player:1.02,opponent:1.01});
    p.visual.movementScaleByView=dragon?{player:1.7,opponent:1.7}:{player:1.1,opponent:1.4};
    if(dragon){assert.deepEqual(p.visual.rangedAttackScaleByView,{player:1.16,opponent:1.16});p.visual.rangedAttackScaleByView={player:1.2,opponent:1.6};}
    else{assert.equal(p.visual.idle.front.displayScale,1);assert.equal(p.visual.idle.back.displayScale,1);p.visual.idle.front.displayScale=1.2;p.visual.idle.back.displayScale=1.2;}
    for (const key of dragon?["movement","movementBack","rangedAttack","rangedAttackBack"]:["movement","movementBack"]) {
      const slot=p.visual[key];
      assert.equal(slot.frameCount,dragon?24:32);
      assert.equal(slot.rotationTurns,0);
      slot.frameCount=1;
      slot.rotationTurns=key.startsWith("movement")?3:0;
    }
  }
  if(restored.draft.id==="Veldra_crea"&&p.visual.idle.frontAssetId.endsWith("-release-v2")){
    assert.equal(p.visual.idle.frontAssetId,"pack:capture:creature-veldra-idle-opponent-release-v2");
    assert.equal(p.visual.idle.backAssetId,"pack:capture:creature-veldra-idle-player-release-v2");
    for(const [key,role,side,n] of [["movement","movement","opponent",11],["movementBack","movement","player",9],["rangedAttack","attack","opponent",25],["rangedAttackBack","attack","player",16]]){
      assert.deepEqual(p.visual[key],{assetId:"pack:capture:creature-veldra-"+role+"-"+side+"-release-v2",mode:"sprite",displayScale:1.2,rotationTurns:0,frameCount:n,transitionMs:80});
      delete p.visual[key];
    }
    assert.deepEqual(p.visual.movementScaleByView,{opponent:1.2,player:1.2});
    assert.deepEqual(p.visual.rangedAttackScaleByView,{opponent:1.2,player:1.2});
    assert.deepEqual(p.visual.movementPlayback,{frameMs:0,mode:"loop"});
    assert.deepEqual(p.visual.rangedAttackPlacement,{front:{x:0,y:0},back:{x:0,y:0}});
    for(const key of ["movementScaleByView","movementPlayback","rangedAttackPlacement","rangedAttackScaleByView"])delete p.visual[key];
    p.visual.idle.frontAssetId="pack:capture:creature-veldra-idle-opponent-gif-v1";
    p.visual.idle.backAssetId="pack:capture:creature-veldra-idle-player-gif-v1";
  }

  // Reverse only the explicitly authorized Voltige V3 visual migration.
  if(restored.draft.id==="crea_voltik"){
    for(const [key,role,side] of [["movement","movement","face"],["movementBack","movement","dos"],["rangedAttack","attack","face"],["rangedAttackBack","attack","dos"]]){
      assert.deepEqual(p.visual[key],{assetId:`pack:capture:creature-voltige-${role}-${side}-v3`,mode:"sprite",displayScale:1,rotationTurns:0,frameCount:24,transitionMs:80});
      delete p.visual[key];
    }
    assert.deepEqual(p.visual.movementScaleByView,{player:1.2,opponent:1.2});
    assert.deepEqual(p.visual.rangedAttackScaleByView,{player:1.2,opponent:1.2});
    assert.deepEqual(p.visual.movementPlayback,{frameMs:0,mode:"loop"});
    for(const key of ["movementScaleByView","rangedAttackScaleByView","movementPlayback"])delete p.visual[key];
  }
 restored.draft.combat.reaction.activeWindowMs=window;
 if(added){
  assert.deepEqual(visual.dodge,defaultReactionFxV1,"only the new standard FX may differ");
  delete restored.draft.presentation.visual.dodge;
 }
 return restored;
}
