// Real editor, published official KO catalog and HTTPS strips. No mock KO media.
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {extname,resolve,sep} from "node:path";
import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";
const root=process.cwd();
const mime={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".css":"text/css",".json":"application/json"};
const probe=`<script type="module">
const one=selector=>document.querySelector(selector);
const delay=ms=>new Promise(ok=>setTimeout(ok,ms));
const check=(condition,message)=>{if(!condition)throw Error(message);};
const change=(element,value,event="change")=>{element.value=value;element.dispatchEvent(new Event(event,{bubbles:true}));};
try{
 const library=one("[data-creature-library-select]");
 const front=one("[data-creature-ko-front-visual]"),back=one("[data-creature-ko-back-visual]");
 const faceId="pack:capture:creature-voltige-ko-opponent-release-v2",backId="pack:capture:creature-voltige-ko-player-release-v2";
 for(let i=0;i<100;i++){
   if([...library.options].some(o=>o.value==="crea_voltik")&&[...front.options].some(o=>o.value===faceId)&&[...back.options].some(o=>o.value===backId))break;
   await delay(250);
 }
 check([...library.options].some(o=>o.value==="crea_voltik"),"Voltige missing");
 check([...front.options].some(o=>o.value===faceId)&&[...back.options].some(o=>o.value===backId),"published KO absent from editor");
 check(![...front.options].some(o=>o.value===backId)&&![...back.options].some(o=>o.value===faceId),"inverted KO camera");
 change(library,"crea_voltik");
 check(front.options[0].textContent.includes("Voltige")&&back.options[0].textContent.includes("Voltige"),"automatic existing KO not displayed");
 for(const select of [front,back]){
   const filter=select.previousElementSibling;
   check(filter?.matches("[data-reference-element-filter]"),"KO element filter missing");
   const element=[...filter.options].find(o=>o.value)?.value;
   if(element){
     change(filter,element);
     check(select.options[0].textContent.includes("Voltige"),"element filter erased automatic KO label");
     change(filter,"");
     check(select.options[0].textContent.includes("Voltige"),"clearing element filter erased automatic KO label");
   }
 }
 for(const side of ["front","back"]){
   const button=one("[data-creature-ko-"+side+"-play]"),canvas=one("[data-creature-ko-"+side+"-preview]");
   const status=one("[data-creature-ko-"+side+"-status]");
   check(!button.disabled,"automatic KO not previewable");
   // A late editor sync (asset list or model refresh) legitimately cancels a
   // preview still loading its HTTPS strip: press Play again, as an author would.
   for(let attempt=0;attempt<3&&canvas.hidden;attempt++){
     button.click();
     for(let i=0;i<100&&canvas.hidden;i++)await delay(200);
   }
   check(!canvas.hidden&&canvas.width>0&&canvas.height>0,"real KO preview failed "+side+" ("+(status?.textContent??"")+")");
 }
 change(front,faceId);change(back,backId);
 change(one("[data-creature-ko-front-scale]"),"1.4","input");
 change(one("[data-creature-ko-back-speed]"),"2","input");
 one("[data-creature-update]").click();
 check(one("[data-creature-library-state]").textContent.includes("mise à jour"),"KO save rejected");
 change(library,"crea_ailevent");change(library,"crea_voltik");
 check(front.value===faceId&&back.value===backId,"KO selections not saved");
 check(Math.abs(Number(one("[data-creature-ko-front-scale]").value)-1.4)<1e-10,"KO size lost");
 check(one("[data-creature-ko-back-speed]").value==="2","KO speed lost");
 document.body.dataset.koEditorSmoke="pass:voltige:automatic:both-real-strips:save-reopen";
}catch(e){document.body.dataset.koEditorSmoke="fail:"+e.message;}
</script>`;
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname),file=resolve(root,"."+path);
  if(!file.startsWith(root+sep))return void res.writeHead(403).end();
  let body=await readFile(file);
  if(path.endsWith("/capture-editor-v2.html"))body=Buffer.from(body.toString("utf8").replace("</head>",probe+"</head>"));
  res.writeHead(200,{"Content-Type":mime[extname(path)]??"application/octet-stream"}).end(body);
 }catch(e){res.writeHead(404).end(String(e));}
});
server.listen(0,"127.0.0.1");await once(server,"listening");
try{
 const bin=[process.env.CHROME_PATH,"google-chrome","google-chrome-stable","chromium","chromium-browser"].filter(Boolean).find(v=>spawnSync("which",[v]).status===0);
 if(!bin)throw Error("Chromium required");
 const url="http://127.0.0.1:"+server.address().port+"/examples/dom-demo/capture-editor-v2.html";
 const child=spawn(bin,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--no-first-run","--virtual-time-budget=70000","--dump-dom",url],{stdio:["ignore","pipe","pipe"]});
 const out=[],errors=[];
 child.stdout.on("data",c=>out.push(c));child.stderr.on("data",c=>errors.push(c));
 const exit=await Promise.race([once(child,"close").then(([code])=>code),new Promise((_,reject)=>{const timer=setTimeout(()=>{child.kill("SIGKILL");reject(Error("KO browser timed out"));},100000);timer.unref();child.once("close",()=>clearTimeout(timer));})]);
 const result=Buffer.concat(out).toString("utf8").match(/data-ko-editor-smoke="([^"]*)"/)?.[1]??"missing";
 if(exit!==0||!result.startsWith("pass:"))throw Error("KO editor real Chromium: "+result+"; "+Buffer.concat(errors).toString("utf8").slice(-500));
 console.log("KO editor real Chromium: "+result);
}finally{server.close();}
