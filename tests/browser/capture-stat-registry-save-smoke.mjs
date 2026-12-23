// Real Chromium (CDP, no npm): in an independent universe, a stat edit made in
// « Configurer le système de stats » (icon, mana max per point) WITHOUT
// pressing « Appliquer » is shown at once on the value cards and is kept by
// « Enregistrer le catalogue de cet univers », then after reload.
// Regression of 22 December 2026 (icon lost, per-point mana never read).
import {createServer} from "node:http";
import {readFile,mkdtemp,rm} from "node:fs/promises";
import {resolve,extname,sep,join} from "node:path";
import {tmpdir} from "node:os";
import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";

const root=process.cwd(),mime={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",
 ".json":"application/json",".css":"text/css",".png":"image/png",".webp":"image/webp"};
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const server=createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  const file=resolve(root,"."+pathname);
  if(!file.startsWith(root+sep))return void res.writeHead(403).end();
  const bytes=await readFile(file);
  res.writeHead(200,{"Content-Type":mime[extname(file)]??"application/octet-stream"}).end(bytes);
 }catch(err){res.writeHead(404).end(String(err));}
});
server.listen(0,"127.0.0.1");await once(server,"listening");
const base="http://127.0.0.1:"+server.address().port;
const port=9300+Math.floor(Math.random()*400);
const profile=await mkdtemp(join(tmpdir(),"stat-registry-save-"));
let chrome=null,ws=null;
try{
 const bin=[process.env.CHROME_PATH,"google-chrome","google-chrome-stable","chromium","chromium-browser"]
  .filter(Boolean).find(v=>spawnSync("which",[v]).status===0);
 if(!bin)throw Error("Chromium required");
 chrome=spawn(bin,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--no-first-run",
  "--remote-debugging-port="+port,"--remote-allow-origins=*","--user-data-dir="+profile,"about:blank"],{stdio:["ignore","pipe","pipe"]});
 const errLines=[];chrome.stderr.on("data",v=>errLines.push(String(v)));
 let target=null;
 for(let i=0;i<100&&!target?.webSocketDebuggerUrl;i++){
  try{target=(await (await fetch("http://127.0.0.1:"+port+"/json/list")).json()).find(t=>t.type==="page");}catch{}
  await delay(200);
 }
 if(!target)throw Error("CDP target missing "+errLines.join("").slice(-400));
 ws=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((ok,ko)=>{ws.addEventListener("open",ok,{once:true});ws.addEventListener("error",ko,{once:true});});
 let id=0;const pending=new Map();
 ws.addEventListener("message",e=>{const m=JSON.parse(String(e.data));pending.get(m.id)?.(m);pending.delete(m.id);});
 const send=(method,params={})=>new Promise((ok,ko)=>{const s=++id;
  const t=setTimeout(()=>{pending.delete(s);ko(Error("CDP timeout "+method));},30000);
  pending.set(s,m=>{clearTimeout(t);m.error?ko(Error(JSON.stringify(m.error))):ok(m.result);});
  ws.send(JSON.stringify({id:s,method,params}));});
 const evaluate=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails).slice(0,600));return r.result.value;};
 const go=async url=>{await send("Page.navigate",{url});await delay(800);};
 const waitFor=async(expr,what)=>{for(let i=0;i<150;i++){if(await evaluate(expr))return;await delay(300);}throw Error("timeout: "+what+" "+JSON.stringify(await evaluate("({url:location.href,defs:document.querySelectorAll('[data-stat-definition]').length,vals:document.querySelectorAll('[data-stat-value]').length,body:document.body?.innerText?.slice(0,300)})")));};
 await send("Page.enable");
 const editor=base+"/examples/dom-demo/capture-editor-v2.html";
 const uid="unv_stat-save-smoke";
 await go(editor);
 await waitFor("document.readyState==='complete'","editor page");
 await evaluate(`(async()=>{
  const store=await import('/src/contracts/capture-universe-database-store-v1.js');
  const registry=await (await fetch('/data/capture/monster-capture-stat-registry.v1.json')).json();
  const rules=await (await fetch('/data/capture/monster-capture-progression-rules.v1.json')).json();
  localStorage.clear();
  store.createCaptureUniverseDatabaseStoreV1({storage:localStorage}).create(${JSON.stringify(uid)},
   {schema:'capture-database-v1',version:1,statRegistry:registry,progressionRules:rules,creatures:[],skills:[]});
  return true;})()`);
 const open=async()=>{await go(editor+"?universe="+uid);
  await waitFor("document.querySelectorAll('[data-stat-definition]').length>3","stat rows");};
 await open();
 const row='[data-stat-definition="speed"]';
 await evaluate(`(()=>{const set=(sel,v)=>{const e=document.querySelector(sel);e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));};
  set('${row} [data-stat-definition-icon]','🔮');
  set('${row} [data-stat-definition-max-energy-rate]','0.5');return true;})()`);
 await delay(300);
 const card=await evaluate(`document.querySelector('${row} [data-stat-definition-icon-preview]')?.textContent??null`);
 if(card!=="🔮")throw Error("stat icon not shown without « Appliquer »: "+card);
 const status=await evaluate(`document.querySelector('[data-editor-status]')?.textContent??''`);
 if(!/Système de stats mis à jour/.test(status))throw Error("no clear status after a stat edit: "+status);
 const notice=await evaluate(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Enregistrer le catalogue de cet univers'));b.click();
  return new Promise(r=>setTimeout(()=>r(b.parentElement.querySelector('[role=status]').textContent),500));})()`);
 if(!/sauvegardé/.test(notice))throw Error("catalogue save refused: "+notice);
 const saved=await evaluate(`JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.endsWith(${JSON.stringify(uid)})))).database.statRegistry.stats.find(s=>s.id==='speed')`);
 if(saved?.icon!=="🔮"||saved?.maxEnergyPerPoint!==0.5)throw Error("stat edit not saved: "+JSON.stringify(saved));
 await open();
 const reloaded=await evaluate(`[document.querySelector('${row} [data-stat-definition-icon]').value,document.querySelector('${row} [data-stat-definition-max-energy-rate]').value]`);
 if(reloaded[0]!=="🔮"||Number(reloaded[1])!==0.5)throw Error("stat edit lost after reload: "+JSON.stringify(reloaded));
 console.log("Stat registry edits kept without « Appliquer », saved and reloaded:",JSON.stringify({icon:saved.icon,maxEnergyPerPoint:saved.maxEnergyPerPoint}));
}finally{
 try{ws?.close();}catch{}
 chrome?.kill("SIGKILL");server.close();
 await rm(profile,{recursive:true,force:true}).catch(()=>{});
}
