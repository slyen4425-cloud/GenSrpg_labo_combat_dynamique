// Bounded image-only ZIP reader; no filesystem extraction or remote dependencies.
export const ARENA_ZIP_MAX_BYTES=32*1024*1024;
export const ARENA_ZIP_MAX_IMAGES=64;
const types={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'};
const bad=()=>{throw Error('ZIP d’arènes invalide ou non pris en charge.');};
const crcTable=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0);return n>>>0;});
function crc32(bytes){let n=0xffffffff;for(const b of bytes)n=(n>>>8)^crcTable[(n^b)&255];return (n^0xffffffff)>>>0;}
async function inflateBounded(bytes,length){
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
 const out=new Uint8Array(length);let offset=0;
 try{for(;;){const {done,value}=await reader.read();if(done)break;
  if(offset+value.length>length){await reader.cancel();bad();}
  out.set(value,offset);offset+=value.length;
 }}finally{reader.releaseLock();}
 if(offset!==length)bad();return out;
}
export async function unpackArenaImagesZipV1(file,{inflate=inflateBounded}={}){
 if(!(file instanceof Blob)||file.size<22||file.size>ARENA_ZIP_MAX_BYTES)bad();
 const b=new Uint8Array(await file.arrayBuffer()),v=new DataView(b.buffer);
 const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);
 let end=b.length-22;const lower=Math.max(0,b.length-65557);
 while(end>=lower&&!(u32(end)===0x06054b50&&end+22+u16(end+20)===b.length))end--;
 if(end<lower||u16(end+4)||u16(end+6)||u16(end+8)!==u16(end+10))bad();
 const count=u16(end+10),start=u32(end+16),size=u32(end+12);
 if(!count||count>128||start+size!==end)bad();
 const out=[],names=new Set(),ranges=[];let p=start,total=0;
 for(let i=0;i<count;i++){
  if(p+46>end||u32(p)!==0x02014b50)bad();
  const flags=u16(p+8),method=u16(p+10),sum=u32(p+16),packed=u32(p+20),length=u32(p+24);
  const n=u16(p+28),extra=u16(p+30),comment=u16(p+32),local=u32(p+42);
  if(p+46+n+extra+comment>end||flags&1||u16(p+34)||![0,8].includes(method))bad();
  const nameBytes=b.subarray(p+46,p+46+n),name=new TextDecoder('utf-8',{fatal:true}).decode(nameBytes);
  p+=46+n+extra+comment;
  if(!name||name.includes('\\')||name.includes('\0')||name.startsWith('/')||
     name.split('/').some((part,j,a)=>part==='.'||part==='..'||part.includes(':')||(!part&&j!==a.length-1))||
     names.has(name.toLowerCase()))bad();
  names.add(name.toLowerCase());
  if(name.endsWith('/')){if(length||packed)bad();continue;}
  const type=types[name.split('.').at(-1)?.toLowerCase()];
  if(!type||!length||!packed||out.length>=ARENA_ZIP_MAX_IMAGES)bad();
  total+=length;if(total>ARENA_ZIP_MAX_BYTES||length>8*1024*1024)bad();
  if(local+30>start||u32(local)!==0x04034b50||u16(local+6)!==flags||u16(local+8)!==method)bad();
  const ln=u16(local+26),lx=u16(local+28),offset=local+30+ln+lx;
  if(offset+packed>start||ln!==n||!nameBytes.every((x,j)=>x===b[local+30+j]))bad();
  if(ranges.some(([a,z])=>local<z&&offset+packed>a))bad();
  ranges.push([local,offset+packed]);
  const raw=method===0?b.subarray(offset,offset+packed):await inflate(b.subarray(offset,offset+packed),length);
  if(raw.length!==length||crc32(raw)!==sum)bad();
  const blob=new Blob([raw],{type});Object.defineProperty(blob,'name',{value:name.split('/').at(-1)});
  out.push(blob);
 }
 if(p!==end||!out.length)bad();
 return out;
}
