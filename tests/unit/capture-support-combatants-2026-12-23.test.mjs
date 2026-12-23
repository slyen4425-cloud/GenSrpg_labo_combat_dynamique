// Invocations (1 à 3) et PNJ invités : places réservées, jamais dans l'équipe sauvegardée.
import test from 'node:test';
import assert from 'node:assert/strict';
import {buildCaptureEncounterCombatSourceV1} from '../../src/ui/capture-encounter-combat-source-v1.js';
import {createEmbeddedCombatLifecycleV1} from '../../src/ui/embedded-combat-lifecycle-v1.js';
import {createCombatSession} from '../../src/core/combat/combat-session.js';
import {createCaptureCombatRosterControllerV1} from '../../src/ui/capture-combat-roster-controller-v1.js';
import {resolveCaptureCombatBattleOutcomeV1} from '../../src/ui/capture-combat-battle-outcome-v1.js';
import {normalizeSkillEffectV1} from '../../src/contracts/skill-effect-v1.js';

const record=(id,skillIds=['basic'])=>({
 draft:{schema:'capture-creature-editor-draft-v3',id,displayName:id,description:'Test creature',level:1,
 sourceStats:{force:0,agility:0,intelligence:0,spirit:0,endurance:0,initiative:0},
 elements:[],resistances:[],capture:{capturable:true,captureRate:50,spawnChance:10,spawnTags:[],evolution:null},
 combat:{maxHp:100,maxEnergy:10,initialEnergy:10},skillIds,presentation:null},
 loadout:{schema:'capture-active-skill-loadout-v1',creatureId:id,
 slots:[{id:'slot-1',skillId:skillIds[0]},{id:'slot-2',skillId:skillIds[1]??null},
 {id:'slot-3',skillId:null},{id:'slot-4',skillId:null},{id:'slot-ultimate',skillId:null}]},
 statValues:{schema:'capture-creature-stat-values-v1',creatureId:id,values:{health:100}}
});
const definition=(id,extra)=>({schema:'capture-skill-editor-draft-v1',id,description:'Test skill',requiredLevel:1,
 usageScopes:['capture','combat'],presentation:null,definition:{id,name:id,category:'offensive',form:'projectile',
 element:null,approachMode:'none',energyCost:0,preparationMs:0,travelMs:0,recoveryMs:0,cooldownMs:0,
 allowedDistances:['short','medium','long'],targetRelations:['enemy'],
 effect:{damage:10,heal:0,interruptsPreparation:false,stunMs:0,tags:[]},...extra}});
const skills=new Map([['basic',definition('basic')],['call',definition('call',{category:'defensive',form:'self',
 targetRelations:['self'],effect:{damage:0,heal:0,interruptsPreparation:false,stunMs:0,tags:[]},
 effects:[{kind:'summon_entity',targetScope:'self',entityKind:'creature',creatureId:'imp',count:2,durationMs:5000}]})]]);
const rules={schema:'capture-combat-rules-editor-draft-v1',maxEnergy:10,initialEnergy:10,energyChargeAmount:0,
 energyChargeIntervalMs:1000,movementEnergyPerStep:0,chargeTimeModifierPct:0};
const registry={schema:'capture-stat-registry-v1',stats:[{id:'health',label:'PV',maxHpPerPoint:1}]};
const base={configuredCreatures:new Map([['hero',record('hero',['basic','call'])],['a',record('a')],
 ['imp',record('imp')],['enemy',record('enemy')]]),configuredSkills:skills,arenaId:'forest',
 combatRules:rules,statRegistry:registry};
const encounter=(extra={})=>buildCaptureEncounterCombatSourceV1({...base,
 local:{instanceId:'hero-1',speciesId:'hero',level:7},opponent:{speciesId:'enemy',level:3},...extra});

test('le contrat accepte 1 à 3 créatures, pas 4, et garde le mur inchangé',()=>{
 const effect={kind:'summon_entity',targetScope:'self',entityKind:'creature',creatureId:'imp'};
 assert.equal(normalizeSkillEffectV1(effect).count,1);
 assert.throws(()=>normalizeSkillEffectV1({...effect,count:4}),RangeError);
 assert.throws(()=>normalizeSkillEffectV1({...effect,targetScope:'target'}),RangeError);
});

test('sans PNJ ni invocation, la source reste telle quelle',()=>{
 const plain=buildCaptureEncounterCombatSourceV1({...base,local:{speciesId:'a',level:1},opponent:{speciesId:'enemy',level:1}});
 assert.equal(plain.battleFormat.actors.length,2);
 assert.ok(plain.battleFormat.actors.every(actor=>actor.support===undefined));
});

test('invocation puis PNJ : places vides, renforts, KO, durée et résultat',()=>{
 const source=encounter({guests:{local:[{speciesId:'a',displayName:'Léa'}]}});
 const format=source.battleFormat;
 const places=format.actors.filter(actor=>actor.support==='summon');
 assert.equal(places.length,2);
 assert.deepEqual(format.actors.filter(a=>a.support==='guest').map(a=>a.displayName),['Léa']);
 assert.ok(places.every(place=>source.fighters.find(f=>f.id===place.actorId).initialHp===0));
 const session=createCombatSession({battleFormat:format,fighters:source.fighters});
 const controller=createCaptureCombatRosterControllerV1({session,rosterDefinition:source.roster,
  fighterConfigs:source.fighterConfigs,skillIdsByCreature:source.skillIdsByCreature,
  skillIdsByRosterMember:source.skillIdsByRosterMember,battleFormat:format,recallCooldownMs:0,
  visuals:{setSlotVisible(){},setCreatureFor(){}}});
 const call=source.skills.call;
 const result=session.useSkill({actorId:'local-1',targetId:'local-1',skill:call});
 assert.equal(result.ok,true,result.outcome);
 assert.ok(places.every(place=>controller.isPresent(place.actorId)));
 assert.ok(places.every(place=>session.snapshot().fighters[place.actorId].hp>0));
 assert.equal(session.previewSkill({actorId:'local-1',targetId:'local-1',skill:call}).outcome,'no_free_place');
 // KO d'un invoqué : la place redevient vide, sans compter comme défaite.
 controller.dismissSupport(places[0].actorId);
 assert.equal(session.snapshot().fighters[places[0].actorId].hp,0);
 assert.equal(controller.isPresent(places[0].actorId),false);
 assert.deepEqual(controller.expiredSupports(),[]);
 // Toute l'équipe réelle KO : ni le PNJ ni l'invoqué ne sauvent la partie.
 const snapshot=controller.snapshot();
 const down=Object.fromEntries(Object.entries(snapshot).map(([id,team])=>[id,id==='local-1'
  ?{...team,members:team.members.map(m=>({...m,hp:0}))}:team]));
 assert.equal(resolveCaptureCombatBattleOutcomeV1({format,rosterSnapshot:down,defeatedActorId:'local-1'}),'defeat');
});

test('le résultat d’aventure ne contient que l’équipe réelle',async()=>{
 const source=encounter({guests:{local:[{speciesId:'a'}]}});
 const lifecycle=createEmbeddedCombatLifecycleV1({format:source.battleFormat});
 const state={fighters:Object.fromEntries(source.fighters.map(f=>[f.id,{hp:f.id==='local-1'?0:50,maxHp:100}]))};
 const roster=Object.fromEntries(Object.entries(source.roster.teams).map(([id,team])=>
  [id,{members:team.members.map(m=>({id:m.id,hp:state.fighters[id].hp}))}]));
 assert.equal(lifecycle.observe(state,roster),true);
 const done=await lifecycle.completion;
 assert.equal(done.outcome,'defeat');
 assert.deepEqual(Object.keys(done.roster).sort(),['local-1','opponent-1']);
});

test('les PNJ suivent le pourcentage de PV de l’aventure',()=>{
 const full=encounter({guests:{local:[{speciesId:'a'}]}});
 const half=encounter({guests:{local:[{speciesId:'a'}]},hpMultiplier:0.5});
 const hp=source=>source.fighters.find(f=>f.id===source.battleFormat.actors.find(a=>a.support==='guest').actorId).maxHp;
 assert.equal(hp(half),Math.round(hp(full)/2));
});
