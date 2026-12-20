// Real standalone Combat Lab, automated HUD handoff without clicking portraits.
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,extname,sep} from "node:path";
import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";
const root=process.cwd();
const probe=`<script>
window.addEventListener("DOMContentLoaded",async()=>{
 const pause=ms=>new Promise(r=>setTimeout(r,ms));
 const check=(v,m)=>{if(!v)throw Error(m)};
 async function until(fn){for(let i=0;i<80;i++){if(fn())return;await pause(100)}throw Error("No expected ATB turn: "+document.querySelector("[data-combat-live-status]")?.textContent)}
 const prompt=()=>document.querySelector(".atb-prompt:not([hidden])");
 try{
  await until(()=>prompt()?.textContent.includes("Loup volcanique"));
  check(document.querySelector("[data-initiative-order]"),"Missing native initiative order");
  check(document.querySelector("[data-combat-arena]").dataset.atbPaused==="true","Wait must stop native time");
  prompt().querySelector("button").click();
  await until(()=>prompt()?.textContent.includes("Golem moussu"));
  check(document.querySelector("[data-combat-arena]").dataset.atbPaused==="true","Second ally must get its own turn");
  document.body.dataset.initiativeSmoke="pass:player-ally";
 }catch(e){document.body.dataset.initiativeSmoke="fail:"+e.message;}
 window.dispatchEvent(new Event("pagehide"));
});
</script>`;
const mime={".html":"text/html",".js":"text/javascript",".json":"application/json",".css":"text/css",".svg":"image/svg+xml",".png":"image/png",".webp":"image/webp"};
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  const filename=resolve(root,"."+path);
  if(!filename.startsWith(root+sep))return void res.writeHead(403).end();
  let bytes=await readFile(filename);
  if(path.endsWith("/coop-2v2.html"))bytes=Buffer.from(bytes.toString("utf8").replace("</body>",probe+"</body>"));
  res.writeHead(200,{"Content-Type":mime[extname(path)]??"application/octet-stream"}).end(bytes);
 }catch(e){res.writeHead(404).end(String(e))}
});
server.listen(0,"127.0.0.1");
await once(server,"listening");
try{
 const chrome=[process.env.CHROME_PATH,"google-chrome","google-chrome-stable","chromium","chromium-browser"].filter(Boolean).find(v=>spawnSync("which",[v]).status===0);
 if(!chrome)throw Error("Chromium required");
 const url="http://127.0.0.1:"+server.address().port+"/examples/dom-demo/coop-2v2.html?style=atb-side&initiative=wait";
 const child=spawn(chrome,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--window-size=915,412","--virtual-time-budget=12000","--dump-dom",url],{stdio:["ignore","pipe","pipe"]});
 const out=[],err=[];child.stdout.on("data",b=>out.push(b));child.stderr.on("data",b=>err.push(b));
 const code=await Promise.race([once(child,"close").then(([n])=>n),new Promise((_,reject)=>{const t=setTimeout(()=>{child.kill("SIGKILL");reject(Error("ATB browser timeout"))},45000);t.unref();child.once("close",()=>clearTimeout(t));})]);
 const result=Buffer.concat(out).toString("utf8").match(/data-initiative-smoke="([^"]*)"/)?.[1];
 if(code!==0||result!=="pass:player-ally")throw Error("Native ATB handoff: "+result+" "+Buffer.concat(err).toString("utf8").slice(-500));
 console.log(result);
}finally{server.close()}
