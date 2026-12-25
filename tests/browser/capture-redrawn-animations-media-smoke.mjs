// Real Chromium proof of the animations redrawn on 2026-12-25: every catalogue row
// resolves to the published media-site file, decodes, and has its declared size.
import {createServer} from "node:http";
import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";
import {GLOBAL_VISUAL_LIBRARY,globalVisualAssetUrl} from "../../src/assets/global-visual-library.js";

const get=url=>{
  const p=spawnSync("curl",["--fail","--location","--silent","--show-error","--retry","3","--max-time","45",url],
    {encoding:null,maxBuffer:22*1024*1024,timeout:120000});
  if(p.status!==0)throw Error("Official media unavailable: "+url+" "+p.stderr);
  return p.stdout;
};
const catalog=JSON.parse(get(GLOBAL_VISUAL_LIBRARY.catalogUrl).toString("utf8"));
const redrawn=/^capture\/creatures\/(gemmor|gorice|lumilo|scarabacier|selachombre|sylvorne|veuve-jaune)\/release-v1\//;
const rows=catalog.assets.filter(a=>redrawn.test(a.resource?.file??""));
if(rows.length!==68)throw Error("Redrawn catalogue rows: "+rows.length);
const bytes=rows.map(a=>get(globalVisualAssetUrl(a.resource.file)));
const expected=rows.map(a=>[a.id,a.resource.format==="sprite-strip"?512*a.resource.frameCount:512]);
const html='<!doctype html><body><script type="module">try{const list='+JSON.stringify(expected)+';'+
  'for(let i=0;i<list.length;i++){const img=new Image();img.src="/m/"+i;await img.decode();'+
  'if(img.naturalWidth!==list[i][1]||img.naturalHeight!==512)throw Error("size "+list[i][0]+" "+img.naturalWidth);}'+
  'document.body.dataset.result="pass:"+list.length}catch(e){document.body.dataset.result="error:"+e.message}'+
  'finally{await fetch("/done",{method:"POST"})}</script><img src="/hold" alt=""></body>';
let release;
const released=new Promise(resolve=>{release=resolve;});
const server=createServer(async(req,res)=>{
  if(req.url==="/")return void res.writeHead(200,{"Content-Type":"text/html"}).end(html);
  if(req.url==="/done"){release();return void res.end("ok");}
  if(req.url==="/hold"){await released;return void res.writeHead(204).end();}
  const body=bytes[Number(req.url.slice(3))];
  if(!body)return void res.writeHead(404).end();
  res.writeHead(200,{"Content-Type":"image/webp"}).end(body);
});
server.listen(0,"127.0.0.1");await once(server,"listening");
try{
  const chrome=[process.env.CHROME_PATH,"google-chrome","google-chrome-stable","chromium","chromium-browser"]
    .filter(Boolean).find(n=>spawnSync("which",[n]).status===0);
  if(!chrome)throw Error("Chromium is required for true media proof");
  const child=spawn(chrome,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage",
    "--no-first-run","--virtual-time-budget=50000","--dump-dom","http://127.0.0.1:"+server.address().port+"/"],
    {stdio:["ignore","pipe","pipe"],timeout:90000});
  const out=[];child.stdout.on("data",x=>out.push(x));child.stderr.resume();
  await once(child,"close");
  const result=Buffer.concat(out).toString("utf8").match(/data-result="([^"]*)"/)?.[1]??"missing";
  if(!result.startsWith("pass:"))throw Error("Redrawn animations media: "+result);
  console.log("PASS redrawn animations: "+result);
}finally{server.close();}
