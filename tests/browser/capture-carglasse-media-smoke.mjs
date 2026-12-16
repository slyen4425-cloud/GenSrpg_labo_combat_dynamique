// Browser proof of Carglasse's six author media in the existing appearance renderer.
// This is a presentation smoke, not a full combat/skill or collision certification.
import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {readFile} from "node:fs/promises";
import {resolve,sep,extname} from "node:path";
import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";
const root=process.cwd();
const origin="https://raw.githubusercontent.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/548a1d12cf8b4907bc954069d398b66ffcc18bd7/";
function official(path){
 const r=spawnSync("curl",["--fail","--location","--silent","--show-error","--retry","2","--max-time","45",origin+path],{maxBuffer:24*1024*1024,timeout:100000});
 if(r.status!==0)throw Error("Missing official media "+path+" "+r.stderr);
 return r.stdout;
}
const catalog=JSON.parse(official("data/assets/catalog/global-visual-assets.v1.json"));
const v=JSON.parse(readFileSync("data/capture/showcase/carglasse.capture-creature-transfer-v1.json","utf8")).draft.presentation.visual;
const cases=[
 ["idle-player",v.idle.backAssetId,"idle","player",36,13824,384],
 ["idle-opponent",v.idle.frontAssetId,"idle","opponent",36,13824,384],
 ["movement-player",v.movementBack.assetId,"movement","player",36,13824,384],
 ["movement-opponent",v.movement.assetId,"movement","opponent",36,13824,384],
 ["attack-player",v.rangedAttackBack.assetId,"attack","player",36,13824,384],
 ["attack-opponent",v.rangedAttack.assetId,"attack","opponent",36,13824,384]
];
const media=new Map(), specs=[];
for(const [key,id,action,side,count,width,height] of cases){
 const matches=catalog.assets.filter(a=>a.id===id);
 if(matches.length!==1)throw Error("Missing/duplicate "+id);
 const a=matches[0],r=a.resource;
 if(!a.tags.includes(action)||!a.tags.includes(side)||!a.compatibility.uses.includes("combat")||r.frameCount!==count||r.mime!==(count===1?"image/gif":"image/png"))throw Error("Wrong role/format "+id);
 const bytes=official("assets/library/"+r.file);
 media.set(key,{bytes,mime:r.mime});
 specs.push({key,id,count,width,height,mime:r.mime,frameMs:r.frameMs,playbackMode:r.playbackMode,url:"/__media/"+key});
}
const script=String.raw`<script type="module">
import {createDomCreatureMovementVisualV1} from "/src/adapters/renderer/dom-creature-movement-visual-v1.js";
try{
 const cases=await fetch("/__cases").then(r=>r.json());
 const wait=async(fn)=>{for(let i=0;i<100;i++){const value=fn();if(value)return value;await new Promise(r=>setTimeout(r,25));}throw Error("appearance timeout");};
 const motion=document.querySelector("#motion"),image=document.querySelector("#body");
 // Geometry is outside this media smoke. Exercise the real appearance owner.
 const collisionModel={setPresentationScale(){},clear(){},refreshFromImage(){return true;}};
 const owner=createDomCreatureMovementVisualV1({motion,image,collisionModel});
 const normal=cases[0].url;
 image.src=normal;await image.decode();
 for(const s of cases){
  const img=new Image();img.src=s.url;await img.decode();
  if(img.naturalWidth!==s.width||img.naturalHeight!==s.height)throw Error("Wrong decoded size "+s.key+" "+img.naturalWidth+"x"+img.naturalHeight);
  const visual={url:s.url,mode:"sprite",displayScale:1,rotationTurns:0,frameCount:s.count,frameMs:s.frameMs,playbackMode:s.playbackMode,animatedGif:s.count===1,frameSpeedMultiplier:1};
  owner.prepare(visual,normal);const idle=s.key.startsWith("idle-");
  const handle=owner.play(visual,3000,1,idle);
  const sprite=await wait(()=>motion.querySelector("[data-creature-movement-visual] .skill-fx"));
  if(idle){
   const canvas=sprite.querySelector("canvas");
   if(!canvas||canvas.width!==384||canvas.height!==384)throw Error("Wrong idle canvas "+s.key);
   const ctx=canvas.getContext("2d");
   if(!ctx.getImageData(0,0,384,384).data.some((v,i)=>i%4===3&&v>0))throw Error("Blank idle "+s.key);
   const check=document.createElement("canvas");check.width=384;check.height=384;
   const pixels=check.getContext("2d",{willReadFrequently:true});
   for(let frame=0;frame<s.count;frame++){
    pixels.globalCompositeOperation="copy";
    pixels.drawImage(img,frame*384,0,384,384,0,0,384,384);
    if(!pixels.getImageData(0,0,384,384).data.some((v,i)=>i%4===3&&v>0))throw Error("Blank source frame "+s.key+" "+frame);
   }
   if(owner.play(visual,3000,1,true)!==handle)throw Error("Idle restart "+s.key);
  } else {
  if(!sprite.style.backgroundImage.includes(s.url))throw Error("Wrong visible source "+s.key);
  if(!sprite.style.backgroundSize.includes("3600%"))throw Error("Wrong strip geometry "+s.key+" "+sprite.style.backgroundSize);
  if(!sprite.getAnimations().length)throw Error("No running frame animation "+s.key);
  }
  owner.cancel();
  if(motion.querySelector("[data-creature-movement-visual]"))throw Error("Appearance not released "+s.key);
 }
 owner.dispose();document.body.dataset.carglasseMedia="pass:six-original-media:real-appearance-owner";
}catch(e){document.body.dataset.carglasseMedia="error:"+String(e.stack||e).slice(0,800);}
finally{await fetch("/__done",{method:"POST"});}
</script>`;
let done=false;const pending=[];const tiny=Buffer.from("R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=","base64");
function finish(){done=true;for(const res of pending.splice(0)){if(!res.destroyed&&!res.writableEnded&&!res.headersSent)res.writeHead(200,{"Content-Type":"image/gif"}).end(tiny);}}
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  if(path==="/__done"){finish();return void res.end("ok");}
  if(path==="/__hold"){if(done)return void res.writeHead(200,{"Content-Type":"image/gif"}).end(tiny);pending.push(res);return;}
  if(path==="/__cases")return void res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify(specs));
  if(path.startsWith("/__media/")){const m=media.get(path.slice(9));return m?void res.writeHead(200,{"Content-Type":m.mime}).end(m.bytes):void res.writeHead(404).end();}
  if(path==="/")return void res.writeHead(200,{"Content-Type":"text/html"}).end('<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/examples/dom-demo/demo.css"><body><div id="motion" style="position:relative;width:240px;height:240px"><img id="body" style="width:100%;height:100%"></div>'+script+'<img src="/__hold" hidden></body>');
  const file=resolve(root,"."+path);if(!file.startsWith(root+sep))return void res.writeHead(403).end();
  const bytes=await readFile(file);
  return void res.writeHead(200,{"Content-Type":extname(path)===".js"?"text/javascript":extname(path)===".css"?"text/css":"application/octet-stream"}).end(bytes);
 }catch(e){if(res.destroyed||res.writableEnded)return;if(res.headersSent){res.destroy(e);return;}res.writeHead(e.code==="ENOENT"?404:500).end(String(e));}
});
server.listen(0,"127.0.0.1");await once(server,"listening");
try{
 const chrome=[process.env.CHROME_PATH,"google-chrome","google-chrome-stable","chromium","chromium-browser"].filter(Boolean).find(x=>spawnSync("which",[x]).status===0);
 if(!chrome)throw Error("Chromium required");
 const p=spawn(chrome,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--virtual-time-budget=30000","--dump-dom","http://127.0.0.1:"+server.address().port+"/"],{stdio:["ignore","pipe","pipe"]});
 const out=[],err=[];p.stdout.on("data",x=>out.push(x));p.stderr.on("data",x=>err.push(x));
 const code=await Promise.race([once(p,"close").then(([n])=>n),new Promise((_,reject)=>{const t=setTimeout(()=>{p.kill("SIGKILL");reject(Error("Chromium timeout"));},75000);t.unref();p.once("close",()=>clearTimeout(t));})]);
 const state=Buffer.concat(out).toString().match(/data-carglasse-media="([^"]*)"/)?.[1]??"no-result";
 if(code!==0||!state.startsWith("pass:"))throw Error(state+" "+Buffer.concat(err).toString().slice(-500));
 console.log(state);
}finally{finish();server.close();}
