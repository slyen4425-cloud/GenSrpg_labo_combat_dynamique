// Real Chromium, the ACTUAL Capture editor « Tester le combat » path (the one the PWA ships):
// an « atb-side » universe with individual initiative hands the HUD from one manual ally to the
// next without clicking portraits, stops native time in Wait mode, and the historical
// cadence (no initiative) still prompts « Tour N ».
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,extname,sep} from "node:path";
import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";
const root=process.cwd();
const probe=`<script>
document.addEventListener("DOMContentLoaded",()=>{
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const check=(v,m)=>{if(!v)throw Error(m)};
 const one=s=>document.querySelector(s);
 const set=(s,v)=>{const e=one(s);check(e,"missing "+s);e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}));};
 async function until(fn,why){for(let i=0;i<150;i++){if(fn())return;await pause(100)}
  throw Error(why+" · "+(one("[data-combat-live-status]")?.textContent??"").trim().slice(0,120));}
 const prompt=()=>one(".atb-prompt:not([hidden])");
 const mode=new URLSearchParams(location.search).get("initiative");
 (async()=>{
  try{
   await until(()=>one("[data-editor-test-combat]")&&!one("[data-editor-test-combat]").disabled,"editor test button never ready");
   set("[data-test-local-team-size]","2");set("[data-test-opponent-team-size]","2");set("[data-active-per-team]","2");
   set("[data-combat-style]","atb-side");
   const panel=one("[data-initiative]");
   check(panel&&!panel.hidden,"initiative panel hidden in an atb-side universe");
   if(mode){
    set("[data-initiative-mode]",mode);
    check(!one("[data-initiative-fields]").hidden,"initiative fields not editable");
    set("[data-initiative-control]","manual");
   }
   one("[data-editor-test-combat]").click();
   const arena=()=>one("[data-combat-arena]");
   // The actual editor preview must mirror the existing artwork without
   // flipping the world-space translation or the actor slot itself.
   await until(()=>arena()?.classList.contains("arena--atb-side"),"side arena missing");
   const player=one('.fighter--player[data-demo-slot] [data-demo-motion]');
   const enemy=one('.fighter--opponent[data-demo-slot] [data-demo-motion]');
   check(player&&enemy,"actor motion owner missing");
   const center=e=>{const r=e.getBoundingClientRect();return r.left+r.width/2;};
   const direction=e=>new DOMMatrix(getComputedStyle(e).transform).a;
   await until(()=>Math.abs(center(player)-center(enemy))>1 &&
     Math.sign(direction(player))===Math.sign(center(enemy)-center(player)) &&
     Math.sign(direction(enemy))===Math.sign(center(player)-center(enemy)),
     "ATB fighter artwork does not face the other fighter "+JSON.stringify([player,enemy].map(e=>({x:center(e),m:getComputedStyle(e).transform,f:e.style.getPropertyValue("--combat-side-sprite-mirror")}))));
   if(!mode){
    await until(()=>prompt()?.textContent.includes("Tour 1"),"historical cadence prompt missing");
    check(!one("[data-initiative-order]"),"historical cadence must not show the initiative order");
    document.body.dataset.initiativeSmoke="pass:historical";return;
   }
   await until(()=>prompt()&&one("[data-initiative-order]")?.textContent.split("→").length===4,"no first individual turn");
   check(arena().dataset.atbPaused==="true","Wait must stop native time");
   prompt().querySelector("button").click();
   await until(()=>prompt()&&one("[data-combat-live-status]")?.textContent.includes("contrôles maintenant"),"second ally never got its own turn");
   check(arena().dataset.atbPaused==="true","second ally turn must also stop time");
   document.body.dataset.initiativeSmoke="pass:wait:player-ally";
  }catch(e){document.body.dataset.initiativeSmoke="fail:"+e.message;}
 })();
});
</script>`;
const mime={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".json":"application/json",".css":"text/css",".svg":"image/svg+xml",".png":"image/png",".webp":"image/webp"};
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  const filename=resolve(root,"."+path);
  if(!filename.startsWith(root+sep))return void res.writeHead(403).end();
  let bytes=await readFile(filename);
  if(path.endsWith("/capture-editor-v2.html"))bytes=Buffer.from(bytes.toString("utf8").replace("</head>",probe+"</head>"));
  res.writeHead(200,{"Content-Type":mime[extname(path)]??"application/octet-stream"}).end(bytes);
 }catch(e){res.writeHead(404).end(String(e))}
});
server.listen(0,"127.0.0.1");
await once(server,"listening");
try{
 const chrome=[process.env.CHROME_PATH,"google-chrome","google-chrome-stable","chromium","chromium-browser"].filter(Boolean).find(v=>spawnSync("which",[v]).status===0);
 if(!chrome)throw Error("Chromium required");
 for(const [query,expected] of [["?initiative=wait","pass:wait:player-ally"],["","pass:historical"]]){
  const url="http://127.0.0.1:"+server.address().port+"/examples/dom-demo/capture-editor-v2.html"+query;
  const child=spawn(chrome,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--disable-background-networking","--no-first-run",
   "--window-size=915,412","--virtual-time-budget=40000","--dump-dom",url],{stdio:["ignore","pipe","pipe"]});
  const out=[],err=[];child.stdout.on("data",b=>out.push(b));child.stderr.on("data",b=>err.push(b));
  const code=await Promise.race([once(child,"close").then(([n])=>n),new Promise((_,reject)=>{const t=setTimeout(()=>{child.kill("SIGKILL");reject(Error("ATB browser timeout"))},90000);t.unref();child.once("close",()=>clearTimeout(t));})]);
  const result=Buffer.concat(out).toString("utf8").match(/data-initiative-smoke="([^"]*)"/)?.[1];
  if(code!==0||result!==expected)throw Error("Native ATB "+(query||"historical")+": "+result+" "+Buffer.concat(err).toString("utf8").slice(-300));
  console.log(result);
 }
}finally{server.close()}
