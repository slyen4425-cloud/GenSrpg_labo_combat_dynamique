// « Univers » card for the game's combat rules, and the test tab that starts
// from them. A change in the test tab applies to that test only.
import {
  UNIVERSE_COMBAT_RULES_DEFAULT_V1,normalizeUniverseCombatRulesV1,resolveUniverseCombatRulesV1
} from "../contracts/universe-combat-rules-v1.js";

const TEST_FIELDS=Object.freeze([
  ["[data-max-energy]","maxEnergy",1],["[data-initial-energy]","initialEnergy",1],
  ["[data-energy-charge-amount]","energyChargeAmount",1],
  ["[data-energy-charge-interval]","energyChargeIntervalMs",1],
  ["[data-charge-time-modifier]","chargeTimeModifierPct",1],
  ["[data-combat-skill-speed]","pace",1],["[data-recall-seconds]","recallSeconds",1],
  ["[data-game-recall-cooldown-seconds]","recallCooldownSeconds",1],
  ["[data-game-dodge-enabled]","dodgeEnabled",null],["[data-game-dodge-charges]","dodgeCharges",1],
  ["[data-game-dodge-recharge-seconds]","dodgeRechargeSeconds",1],
  ["[data-game-dodge-active-seconds]","dodgeActiveSeconds",1]
]);

export function mountUniverseCombatRulesPanelV1({root,read,write,onChange=()=>{}}){
  const authored=[...root.querySelectorAll("[data-universe-rule]")];
  const status=root.querySelector("[data-test-rules-status]");
  const reset=root.querySelector("[data-test-rules-reset]");
  const overridden=new Set();

  function showStatus(){
    if(status)status.textContent=overridden.size
      ?"Valeurs modifiées pour ce test seulement : la partie garde les règles de l’univers."
      :"Ce test utilise les règles de l’univers.";
    if(reset)reset.hidden=overridden.size===0;
  }
  function fillTest(){
    const values=resolveUniverseCombatRulesV1(read());
    for(const [selector,key] of TEST_FIELDS){
      const input=root.querySelector(selector);
      if(!input||overridden.has(selector))continue;
      if(input.type==="checkbox")input.checked=values[key];
      else input.value=String(values[key]);
    }
    showStatus();
  }
  function sync(){
    const stored=normalizeUniverseCombatRulesV1(read())??{};
    for(const input of authored){
      const key=input.getAttribute("data-universe-rule");
      if(input.type==="checkbox")input.checked=stored[key]===true;
      else{
        input.placeholder=String(UNIVERSE_COMBAT_RULES_DEFAULT_V1[key]);
        input.value=stored[key]===undefined?"":String(stored[key]);
      }
    }
    fillTest();
  }
  for(const input of authored)input.addEventListener("change",()=>{
    const key=input.getAttribute("data-universe-rule");
    const next={...read()};
    if(input.type==="checkbox"){
      if(input.checked)next[key]=true;else delete next[key];
    }else if(input.value==="")delete next[key];
    else next[key]=Number(input.value);
    write(normalizeUniverseCombatRulesV1(next));
    sync();onChange();
  });
  for(const [selector] of TEST_FIELDS){
    const input=root.querySelector(selector);
    for(const type of ["input","change"])input?.addEventListener(type,()=>{
      overridden.add(selector);showStatus();
    });
  }
  reset?.addEventListener("click",()=>{overridden.clear();fillTest();onChange();});
  sync();
  return Object.freeze({sync});
}
