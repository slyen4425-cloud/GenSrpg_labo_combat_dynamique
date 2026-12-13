// Browser proof of Feralune's six author media in the existing appearance renderer.
// This is a presentation smoke, not a full combat/skill or collision certification.
import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {readFile} from "node:fs/promises";
import {resolve,sep,extname} from "node:path";
import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";
import {createHash} from "node:crypto";
const root=process.cwd();
const origin="https://raw.githubusercontent.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/2494c3be0746a0c81276cbd0fa78e8427f23cdff/";
function official(path){
 const r=spawnSync("curl",["--fail","--location","--silent","--show-error","--retry","2","--max-time","45",origin+path],{maxBuffer:24*1024*1024,timeout:100000});
 if(r.status!==0)throw Error("Missing official media "+path+" "+r.stderr);
 return r.stdout;
}
const catalog=JSON.parse(official("data/assets/catalog/global-visual-assets.v1.json"));
const v=JSON.parse(readFileSync("data/capture/showcase/feralune.capture-creature-transfer-v1.json","utf8")).draft.presentation.visual;
const cases=[
 ["idle-player",v.idle.backAssetId,"idle","player",1,420,415,"image/gif",v.idle.back.displayScale],
 ["idle-opponent",v.idle.frontAssetId,"idle","opponent",1,418,418,"image/gif",v.idle.front.displayScale],
 ["movement-player",v.movementBack.assetId,"movement","player",1,512,512,"image/webp",v.movementBack.displayScale],
 ["movement-opponent",v.movement.assetId,"movement","opponent",1,443,443,"image/gif",v.movement.displayScale],
 ["attack-player",v.rangedAttackBack.assetId,"attack","player",13,6656,512,"image/png",v.rangedAttackBack.displayScale],
 ["attack-opponent",v.rangedAttack.assetId,"attack","opponent",7,3101,443,"image/png",v.rangedAttack.displayScale]
];
const originals=[
 ["idle","opponent","gif","8d98621c17d70ee7d027dbb31f567914b491858cebdb098ece14b7f8183233cb"],
 ["idle","player","gif","758977b9733ef78076561fa382a478d8f54e504aca6227e5c68abeea71fcd1f1"],
 ["movement","opponent","gif","7c0e0024139e9fa5f31d5278d0c1b59c8f90683d390f7844e011097f7bd545f7"],
 ["movement","player","webp","d3ff86562a4e52f87d47e847d1aa7b14819765e4e66aaee9e849c72b39c4ba3c"],
 ["attack","opponent","webp","33c771467c873df5c70d90195c35e2b475d08ec3add45ac2c5b30f4816d66e8c"],
 ["attack","player","webp","a39b925af34beff40c9be271be2849130f179dfb80918d4fe5e639db6f187019"],
 ["ko","opponent","gif","018c46a96df48038ac53e60120d8b7d2ccd771ca57a7011f86179e6a1a5b18e0"],
 ["ko","player","gif","abf31477a659a422cda1c42759c3317a72a1ded2985f28390f816cd72c286071"]
];
for(const [role,side,ext,sha] of originals){
 const id="pack:capture:creature-feralune-"+role+"-"+side+"-"+ext+"-v1";
 const entries=catalog.assets.filter(a=>a.id===id);
 if(entries.length!==1)throw Error("Missing/duplicate original "+id);
 if(createHash("sha256").update(official("assets/library/"+entries[0].resource.file)).digest("hex")!==sha)throw Error("Source bytes changed "+id);
}
const media=new Map(), specs=[];
for(const [key,id,action,side,count,width,height,mime,scale] of cases){
 const matches=catalog.assets.filter(a=>a.id===id);
 if(matches.length!==1)throw Error("Missing/duplicate "+id);
 const a=matches[0],r=a.resource;
 if(!a.tags.includes(action)||!a.tags.includes(side)||!a.compatibility.uses.includes("combat")||r.frameCount!==count||r.mime!==mime)throw Error("Wrong role/format "+id);
 const bytes=official("assets/library/"+r.file);
 media.set(key,{bytes,mime:r.mime});
 specs.push({key,id,count,width,height,scale,mime:r.mime,frameMs:r.frameMs,playbackMode:r.playbackMode,url:"/__media/"+key});
}
const script=String.raw`<script type="module">
import {createDomCreatureMovementVisualV1} from "/src/adapters/renderer/dom-creature-movement-visual-v1.js";
try{
 const cases=await fetch("/__cases").then(r=>r.json());
 const wait=async(fn)=>{for(let i=0;i<100;i++){const value=fn();if(value)return value;await new Promise(r=>setTimeout(r,25));}throw Error("appearance timeout");};
 const motion=document.querySelector("#motion"),image=document.querySelector("#body");
 // Geometry is outside this media smoke. Exercise the real appearance owner.
 let appliedScale=null;
 const collisionModel={setPresentationScale(s){appliedScale=s;},clear(){},refreshFromImage(){return true;}};
 const owner=createDomCreatureMovementVisualV1({motion,image,collisionModel});
 const normal=cases[0].url;
 image.src=normal;await image.decode();
 for(const s of cases){
  const img=new Image();img.src=s.url;await img.decode();
  if(img.naturalWidth!==s.width||img.naturalHeight!==s.height)throw Error("Wrong decoded size "+s.key+" "+img.naturalWidth+"x"+img.naturalHeight);
  const visual={url:s.url,mode:"sprite",displayScale:s.scale,rotationTurns:0,frameCount:s.count,frameMs:s.frameMs,playbackMode:s.playbackMode,animatedGif:s.mime==="image/gif",frameSpeedMultiplier:1};
  owner.prepare(visual,normal);owner.play(visual,3000);
  const sprite=await wait(()=>motion.querySelector("[data-creature-movement-visual] .skill-fx"));
  if(!sprite.style.backgroundImage.includes(s.url))throw Error("Wrong visible source "+s.key);
  if(appliedScale!==s.scale)throw Error("Native scale not applied "+s.key);
  if(s.mime==="image/gif"&&(sprite.style.backgroundSize!=="contain"||sprite.style.animationName!=="none"))throw Error("GIF stretched or treated as strip "+s.key);
  if(s.count>1&&(!sprite.style.backgroundSize.includes(String(s.count*100)+"%")||!sprite.getAnimations().length))throw Error("Strip geometry or playback failed "+s.key);
  owner.cancel();
  if(motion.querySelector("[data-creature-movement-visual]"))throw Error("Appearance not released "+s.key);
 }
 owner.dispose();document.body.dataset.feraluneMedia="pass:six-native-bindings:eight-original-hashes:real-appearance-owner";
}catch(e){document.body.dataset.feraluneMedia="error:"+String(e.stack||e).slice(0,800);}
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
 const state=Buffer.concat(out).toString().match(/data-feralune-media="([^"]*)"/)?.[1]??"no-result";
 if(code!==0||!state.startsWith("pass:"))throw Error(state+" "+Buffer.concat(err).toString().slice(-500));
 console.log(state);
}finally{finish();server.close();}
