import fs from 'node:fs';
import path from 'node:path';
const root='data/capture/showcase';
const load=suffix=>fs.readdirSync(root).filter(x=>x.endsWith(suffix)).sort().map(x=>JSON.parse(fs.readFileSync(path.join(root,x),'utf8')));
const creatures=load('.capture-creature-transfer-v1.json'),skills=load('.capture-skill-transfer-v1.json');
const catalog=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const assets=new Map(catalog.assets.map(a=>[a.id,a]));
const skillMap=new Map(skills.map(r=>[r.draft.id,r.draft]));
const references=new Map();
for(const r of creatures){
 for(const id of new Set([...(r.draft.skillIds??[]),...(r.loadout?.slots??[]).map(s=>s.skillId).filter(Boolean)])){
  if(!references.has(id))references.set(id,[]);
  references.get(id).push(r.draft.displayName);
 }
}
const media=id=>{
 if(!id)return null;
 const a=assets.get(id);
 if(!a)return {id,missingCatalog:true};
 const r=a.resource??{};
 return {id,format:r.format??'static-image',frames:r.frameCount??null,file:r.file??r.manifest??null,uses:a.compatibility?.uses??[]};
};
const round=x=>Math.round(x*100)/100;
const creatureRows=creatures.map(({draft:d,loadout})=>{
 const p=d.presentation??{},v=p.visual??{};
 const slots={idleFace:v.idle?.mode!=='engine'?v.idle?.frontAssetId:null,idleDos:v.idle?.mode!=='engine'?v.idle?.backAssetId:null,moveFace:v.movement?.assetId,moveDos:v.movementBack?.assetId,attackFace:v.rangedAttack?.assetId,attackDos:v.rangedAttackBack?.assetId};
 const prefix=v.front?.assetId?.replace(/-opponent-(01|v1)$/,'');
 const aliases=new Set([prefix,'pack:capture:creature-'+d.id,...Object.values(slots).filter(Boolean).map(id=>id.replace(/-(idle|movement|attack)-.*$/,''))]);
 const ko=catalog.assets.filter(a=>/-ko-|knockout/i.test(a.id)&&[...aliases].some(x=>x&&a.id.startsWith(x+'-'))).map(a=>media(a.id));
 const scales={};
 for(const [side,view] of [['face','opponent'],['dos','player']]){
  const base=p.viewOverrides?.[view]?.displayScale??p.displayScale??1;
  const idle=v.idle?.[side==='face'?'front':'back']?.displayScale??1;
  const move=v.movementScaleByView?.[view]??v[side==='face'?'movement':'movementBack']?.displayScale??1;
  const attack=v.rangedAttackScaleByView?.[view]??v[side==='face'?'rangedAttack':'rangedAttackBack']?.displayScale??1;
  scales[side]={base,idle:round(base*idle),move:round(base*move),attack:round(base*attack),moveVsIdle:round(move/idle),attackVsIdle:round(attack/idle)};
 }
 const active=(loadout?.slots??[]).map(s=>s.skillId).filter(Boolean);
 return {id:d.id,name:d.displayName,rarity:d.capture?.rarity??null,stats:d.sourceStats,reaction:d.combat?.reaction??null,fx:media(v.dodge?.assetId),slots:Object.fromEntries(Object.entries(slots).map(([k,id])=>[k,media(id)])),missing:Object.keys(slots).filter(k=>!slots[k]),sameMovementBoth:!!slots.moveFace&&slots.moveFace===slots.moveDos,scaleFlags:Object.entries(scales).flatMap(([side,x])=>[['move',x.moveVsIdle],['attack',x.attackVsIdle]].filter(([role,ratio])=>slots[role+ (side==='face'?'Face':'Dos')]&&(ratio<.75||ratio>1.33)).map(([role,ratio])=>side+':'+role+' '+ratio+'x')),scales,koCandidates:ko,koBinding:Object.entries(v).filter(([k])=>/ko|knockout/i.test(k)),skills:d.skillIds??[],active,missingSkillIds:(d.skillIds??[]).filter(id=>!skillMap.has(id))};
});
function describeEffects(def){
 const rows=[];
 function walk(node,trail='',conditional=false){
  if(Array.isArray(node)){node.forEach((v,i)=>walk(v,trail+'.'+i,conditional));return}
  if(!node||typeof node!=='object')return;
  const kind=node.kind;
  const condition=conditional||['consume_marker','conditional','if','consume_status'].includes(kind)||!!node.condition||!!node.activationCondition;
  if(['damage','heal'].includes(kind)&&Number.isFinite(node.amount))rows.push({kind,amount:node.amount,scope:node.targetScope??null,path:trail,conditional:condition});
  if(kind==='apply_status'&&node.status){const s=node.status;rows.push({kind:s.kind,amount:s.amount??s.deltaPoints??null,durationMs:s.durationMs??null,tickMs:s.tickIntervalMs??null,conditional:condition||!!s.activationCondition,condition:s.activationCondition??null,path:trail});}
  for(const [k,v] of Object.entries(node))if(k!=='status'&&v&&typeof v==='object')walk(v,trail+'.'+k,condition);
 }
 walk(def.effects??[],'effects');
 if(!rows.some(x=>x.kind==='damage')&&Number(def.effect?.damage)>0)rows.push({kind:'damage',amount:def.effect.damage,path:'legacy.effect.damage',conditional:false});
 return rows;
}
const skillRows=skills.map(({draft:d})=>{
 const s=d.definition,effects=describeEffects(s);
 const damage=effects.filter(e=>e.kind==='damage'&&!e.conditional).reduce((a,e)=>a+e.amount,0);
 const conditionalDamage=effects.filter(e=>e.kind==='damage'&&e.conditional).reduce((a,e)=>a+e.amount,0);
 const flags=[];
 if(s.preparationMs>2500)flags.push('charge > 2.5s');
 if(s.cooldownMs>60000)flags.push('recharge > 60s');
 if(damage>=80)flags.push('direct déclaré >=80');
 if(damage>=40&&s.cooldownMs<=5000)flags.push('direct >=40/CD<=5s');
 if(s.category==='offensive'&&s.energyCost===0)flags.push('offensif gratuit');
 if(s.loadoutSlot==='ultimate'&&s.cooldownMs<=15000)flags.push('ultime CD<=15s');
 return {id:d.id,name:s.name,owners:references.get(d.id)??[],category:s.category,form:s.form,slot:s.loadoutSlot??'standard',level:d.requiredLevel,chargeMs:s.preparationMs,travelMs:s.travelMs,recoveryMs:s.recoveryMs,cooldownMs:s.cooldownMs,energy:s.energyCost,damage,conditionalDamage,effects,salvo:s.salvo??null,flags};
});
const quantile=(a,q)=>{const s=[...a].sort((a,b)=>a-b),i=(s.length-1)*q,j=Math.floor(i);return s[j]+(s[Math.min(j+1,s.length-1)]-s[j])*(i-j)};
const groups=new Map();
for(const row of skillRows){const key=row.category+'/'+row.slot;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row)}
for(const list of groups.values())for(const k of ['chargeMs','cooldownMs','damage']){
 const numbers=list.map(r=>r[k]).filter(Number.isFinite);if(numbers.length<5)continue;
 const low=quantile(numbers,.25),high=quantile(numbers,.75),iqr=high-low;if(iqr===0)continue;
 for(const r of list)if(Number.isFinite(r[k])&&(r[k]>high+1.5*iqr||r[k]<low-1.5*iqr))r.flags.push(k+' atypique dans '+r.category+'/'+r.slot);
}
const summary={creatures:creatureRows.length,skills:skillRows.length,missingDodge:creatureRows.filter(x=>!x.fx).map(x=>x.name),noIdle:creatureRows.filter(x=>!x.slots.idleFace&&!x.slots.idleDos).map(x=>x.name),partial:creatureRows.filter(x=>x.missing.length).map(x=>({name:x.name,missing:x.missing})),sameMovementBoth:creatureRows.filter(x=>x.sameMovementBoth).map(x=>x.name),scaleFlags:creatureRows.filter(x=>x.scaleFlags.length).map(x=>({name:x.name,flags:x.scaleFlags})),ko:creatureRows.filter(x=>x.koCandidates.length).map(x=>({name:x.name,media:x.koCandidates.length,active:x.koBinding.length})),missingCatalog:creatureRows.flatMap(x=>Object.values(x.slots).filter(a=>a?.missingCatalog).map(a=>({name:x.name,id:a.id}))),skillsFlagged:skillRows.filter(x=>x.flags.length).map(({id,name,owners,chargeMs,cooldownMs,energy,damage,conditionalDamage,flags})=>({id,name,owners,chargeMs,cooldownMs,energy,damage,conditionalDamage,flags}))};
const out={source:'native Showcase transfers',catalog:'certified global-assets bd4dd5e53da7b16ead7d076ef33e90a603927e2d',limitations:'Binding inventory, not decoded physical animation frames. Scale ratios only are not visual bounding boxes. Declared direct damage is not effective DPS; repeated zones, summons, statuses and conditions require real combat tests. Thresholds are triage flags, not automatic changes.',summary,creatures:creatureRows,skills:skillRows};
fs.mkdirSync('audit-output',{recursive:true});
fs.writeFileSync('audit-output/creature-finalization.json',JSON.stringify(out,null,2)+'\n');
const esc=x=>String(x??'—').replaceAll('|','/').replaceAll('\n',' ');
const lines=['# Audit natif créatures et compétences','',out.limitations,'','## Animations et échelles','','| Créature | Slots absents | Écarts d’échelle | KO catalogués / actifs |','|---|---|---|---|',...creatureRows.map(x=>'| '+[x.name,x.missing.join(', ')||'—',x.scaleFlags.join(', ')||'—',x.koCandidates.length+' / '+x.koBinding.length].map(esc).join(' | ')+' |'),'','## Compétences atypiques (à tester, aucune modification)','','| Compétence | Créatures | Charge ms | CD ms | Énergie | Dégâts directs déclarés | Indices |','|---|---|---:|---:|---:|---:|---|',...summary.skillsFlagged.map(x=>'| '+[x.name,x.owners.join(', '),x.chargeMs,x.cooldownMs,x.energy,x.damage,x.flags.join(', ')].map(esc).join(' | ')+' |')];
fs.writeFileSync('audit-output/creature-finalization.md',lines.join('\n')+'\n');
console.log('AUDIT_SUMMARY '+JSON.stringify(summary));
console.log(lines.join('\n'));
