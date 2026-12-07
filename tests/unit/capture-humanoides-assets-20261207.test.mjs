import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url));
const catalog=JSON.parse(read('data/assets/catalog/global-visual-assets.v1.json'));
const fixtures=[
  [
    "lupacier",
    "5666ab71eb91fb14d80e7c7593c19488bca201c2",
    "532490b1d92b4fdf5f7566fcd6f7858dcc40b119",
    "c1445fb1f80b8d5bbfdaee301e9bf8e86c66f98f"
  ],
  [
    "manteor",
    "a32b6686f98ffaddd209edf0ab7dc1fd15a6c29b",
    "0085c029d1abac48d837a75d0aa5f7a0fd5a1f37",
    "ae9010d13ce94a112ce8c6b43c6fe35c452b5471"
  ],
  [
    "feralune",
    "66c53c6d9c3fdbed25c78f65722efb67854612e3",
    "4c3269649c47e13a73106806956edf383de05e9f",
    "4c567c593572e324089b3be717986366e788dc79"
  ],
  [
    "volkarion",
    "c78dc70bacc01daae44c994676976df45e62317f",
    "7279302078e6c86a3abcfc78dcb10e0393716088",
    "b05a4097a635ffe8145428fb387d83c6c7d1f86a"
  ],
  [
    "najakhan",
    "1eac9f4204097a2792deb9a013b236199d9cf019",
    "334d00cd83d43dbe343e5b6236255cd92a7a2ba0",
    "99e49f6aec853747a0445241444d37d19a313bd3"
  ]
];
const hash=b=>createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');
test('five approved humanoids: exact source blobs, transparent PNG headers and canonical catalog bindings',()=>{
 assert.equal(catalog.counts.assets,catalog.assets.length);
 assert.equal(new Set(catalog.assets.map(a=>a.id)).size,catalog.assets.length);
 assert.equal(catalog.counts.portraits,catalog.assets.filter(a=>a.assetType==='portrait').length);
 for(const [id,face,dos,icon] of fixtures){
  const root='assets/library/capture/creatures/'+id+'/';
  const m=JSON.parse(read(root+id+'.meta.json'));
  assert.equal(m.id,id);
  for(const [role,suffix,sha] of [['opponent','face',face],['player','dos',dos],['icon','icone',icon]]){
   const file='runtime/'+id+'_'+suffix+'.png';
   assert.equal(m.views[role],file);
   const b=read(root+file);
   assert.equal(hash(b),sha);
   assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
   assert.equal(b.readUInt32BE(16),512);assert.equal(b.readUInt32BE(20),512);assert.equal(b[25],6);
   const a=catalog.assets.filter(x=>x.id===m.assetIds[role]);
   assert.equal(a.length,1);assert.equal('assets/library/'+a[0].resource.file,root+file);
   assert.equal(a[0].assetType,role==='icon'?'portrait':'sprite');
   assert.equal(a[0].resource.mime,'image/png');
  }
  assert.ok(Math.min(...m.verification.icon.margins)>=24);
 }
});
