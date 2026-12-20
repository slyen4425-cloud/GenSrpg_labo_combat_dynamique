export function normalizeInitiativeV1(raw){
  if(raw==null)return null;
  if(typeof raw!=="object" || Array.isArray(raw))throw new RangeError("Configuration d’initiative invalide");
  const {mode='wait',turnMs=2000,stat='speed',control='manual',manual=[true,true,true,true],freeSwitch=false}=raw;
  if(!['active','wait'].includes(mode)||!Number.isInteger(turnMs)||turnMs<500||turnMs>10000||
    !['manual','auto','hybrid'].includes(control)||typeof stat!=='string'||!stat.trim()||
    !Array.isArray(manual)||manual.length!==4||manual.some(v=>typeof v!=='boolean')||typeof freeSwitch!=='boolean')
    throw RangeError('Configuration d’initiative invalide');
  return Object.freeze({mode,turnMs,stat,control,manual:Object.freeze([...manual]),freeSwitch});
}
