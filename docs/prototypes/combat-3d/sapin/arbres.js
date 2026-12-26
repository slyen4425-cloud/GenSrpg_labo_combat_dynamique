/* Lot 8 : arbres enneigés. Le dessin en volume : bois gonflé, feuillage en plans croisés, pied rond. */
/* méthodes d’arbres validées (lot 8), sans la neige */
const S=94;
/* le tronc peint « gonflé » : de face c'est exactement le dessin, et chaque branche a une section ronde */
const gonfles=new Map();
function gonfle(THREE,map){
  if(gonfles.has(map))return gonfles.get(map);
  const P=4,n=512/P+1,c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(map.image,0,0,512,512);
  const a=g.getImageData(0,0,512,512).data,dur=(x,y)=>x>=0&&y>=0&&x<512&&y<512&&a[(y*512+x)*4+3]>110;
  const IN=new Uint8Array(n*n),D=new Float32Array(n*n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i;IN[k]=dur(Math.min(511,i*P),Math.min(511,j*P))?1:0;D[k]=IN[k]?1e9:0}
  /* distance au bord, puis rayon local : la section devient un arrondi */
  const sweep=(dir)=>{for(let jj=0;jj<n;jj++)for(let ii=0;ii<n;ii++){const j=dir>0?jj:n-1-jj,i=dir>0?ii:n-1-ii,k=j*n+i;
    for(const [u,v,w] of [[-1,0,1],[0,-1,1],[-1,-1,1.414],[1,-1,1.414]]){const x=i+u*dir,y=j+v*dir;if(x>=0&&y>=0&&x<n&&y<n)D[k]=Math.min(D[k],D[y*n+x]+w)}}};
  sweep(1);sweep(-1);
  const Z=new Float32Array(n*n),R=9;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i;if(!D[k])continue;let m=D[k];
    for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){const x=i+u,y=j+v;if(x>=0&&y>=0&&x<n&&y<n&&D[y*n+x]>m&&u*u+v*v<=D[y*n+x]**2+2)m=D[y*n+x]}
    Z[k]=Math.sqrt(D[k]*Math.max(0,2*m-D[k]))*P}
  const pos=[],uv=[],col=[];
  const put=(i,j,s)=>{const k=j*n+i,z=Z[k]*s,flank=1-Math.min(1,D[k]/3),l=(s>0?1:.82)*(1-.2*flank);pos.push(i*P,j*P,z);uv.push(i*P/512,1-j*P/512);col.push(l,l,l)};
  for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){if(!(IN[j*n+i]||IN[j*n+i+1]||IN[(j+1)*n+i]||IN[(j+1)*n+i+1]))continue;
    for(const s of [1,-1])for(const [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])put(i+u,j+v,s)}
  const r={pos,uv,col};gonfles.set(map,r);return r;
}
/* le bas du tronc « tourné » comme sur un tour : rond de tous les côtés, avec le dessin enroulé dessus */
function fut(THREE,D,map,root,haut,ech){
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(map.image,0,0,512,512);
  const a=g.getImageData(0,0,512,512).data,dur=(x,y)=>a[(y*512+x)*4+3]>110,rows=[];let cx=D.o[0];
  for(let y=haut;y<512;y+=6){let best=null;for(let x=0;x<512;x++){if(!dur(x,y))continue;let e=x;while(e+1<512&&dur(e+1,y))e++;
      const d=cx<x?x-cx:cx>e?cx-e:0,score=(e-x)-d*4;if(!best||score>best.score)best={x,e,score};x=e}
    if(!best||best.e-best.x<8)continue;const m=(best.x+best.e)/2;cx=cx*.6+m*.4;rows.push({y,c:cx,r:(best.e-best.x)/2})}
  if(rows.length<2)return;
  const n=24,end=rows[rows.length-1].y,pos=[],uv=[],col=[];
  const put=(row,k)=>{const t=k/n*6.2832,racine=Math.max(0,1-(end-row.y)/45),m=1+(.05+.2*racine)*Math.cos(5*t),r=row.r*ech*m,l=.74+.26*Math.max(0,Math.cos(t+.6));
    pos.push((row.c-D.o[0]+r*Math.sin(t))/S,(D.o[1]-row.y)/S,r*Math.cos(t)/S);uv.push((row.c+row.r*.86*Math.sin(t))/512,1-row.y/512);col.push(l,l,l)};
  for(let i=0;i+1<rows.length;i++)for(let k=0;k<n;k++)for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])put(rows[i+u],k+v);
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map,vertexColors:true,side:THREE.DoubleSide}));mesh.castShadow=true;root.add(mesh);
}
function troncEpais(THREE,D,map,root){
  const b=gonfle(THREE,map),geo=new THREE.BufferGeometry(),p=new Float32Array(b.pos.length);
  for(let i=0;i<p.length;i+=3){p[i]=(b.pos[i]-D.o[0])/S;p[i+1]=(D.o[1]-b.pos[i+1])/S;p[i+2]=b.pos[i+2]/S}
  geo.setAttribute('position',new THREE.BufferAttribute(p,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(b.uv,2));geo.setAttribute('color',new THREE.Float32BufferAttribute(b.col,3));
  const mat=new THREE.MeshBasicMaterial({map,alphaTest:.5,side:THREE.DoubleSide,vertexColors:true}),depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map,alphaTest:.5});
  
  for(const yaw of [0]){const m=new THREE.Mesh(geo,mat);m.castShadow=true;m.customDepthMaterial=depth;root.add(m)}
}
/* la copie en croix du bois s'efface quand on la voit par la tranche */
function profil(g){g.traverse(o=>{if(!o.isMesh)return;const m=o.material.clone();o.material=m;
  m.onBeforeCompile=sh=>{sh.vertexShader='varying float vFace;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvFace=abs(dot(normalize(normalMatrix*vec3(0.,0.,1.)),normalize(-(modelViewMatrix*vec4(0.,position.y,0.,1.)).xyz)));');
    sh.fragmentShader='varying float vFace;\n'+sh.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\nif(vFace<.3)discard;')}})}
/* feuillage riche : douze bouquets à bord dentelé (retournés, inclinés), des petites feuilles qui dépassent,
   un coeur plus sombre, plus clair en haut qu'en bas, et un léger balancement */
function feuillageRiche(THREE,D,sheet,brins,root,at,V,rnd,ball,ombre){
  const mats=new Map(),souples=[];
  const matiere=(source,cols,lignes,n,miroir,rot,clarte)=>{const c=Math.round(Math.min(1,Math.max(0,clarte))*6),key=[source===sheet?'b':'f',n,miroir,rot,c].join();
    if(!mats.has(key)){const t=source.clone(),x=n%cols,y=(n/cols)|0;t.repeat.set((miroir?-1:1)/cols,(source===sheet?180/540:1));
      t.offset.set((x+(miroir?1:0))/cols,source===sheet?1-(y+1)*180/540:0);t.needsUpdate=true;
      mats.set(key,new THREE.SpriteMaterial({map:t,alphaTest:.45,rotation:(rot-1)*.16,color:new THREE.Color(...(D.ombreF||[.62,.72,.9])).lerp(new THREE.Color(1,1,1),c/6)}))}
    return mats.get(key)};
  const poser=(m,p,w,h,ampli)=>{const sp=new THREE.Sprite(m);sp.position.copy(p);sp.scale.set(w,h,1);root.add(sp);const ph=rnd()*6.28;sp.userData.vent=[ampli,ph];souples.push([sp,p.clone(),ampli,ph])};
  const hauts=D.pads.map(([x,y])=>at(x,y,0).y),y0=Math.min(...hauts)-.5,y1=Math.max(...hauts)+.4;
  const clarte=y=>.38+.62*(y-y0)/(y1-y0);
  let k=0;
  for(const [x,y,z,r] of D.pads){const c=at(x,y,z),R=r/S;
    /* le coeur sombre */
    for(let i=0;i<3;i++){const a=i*2.094+x;poser(matiere(brins,4,1,i%4,i&1,i%3,.22),V(c.x+Math.cos(a)*R*.42,c.y-R*.18+(rnd()-.5)*R*.3,c.z+Math.sin(a)*R*.42),R*.9,R*.82,.012)}
    /* les bouquets */
    const haut=c.y>y0+(y1-y0)*.45,choix=haut?[0,1,3,4,5,6,2,7]:[2,7,8,9,5,4,11,1];
    const bq=(p,t,l)=>poser(matiere(sheet,4,3,choix[(k++*3+((rnd()*3)|0))%choix.length],rnd()<.5?1:0,(rnd()*3)|0,l),p,t,t*.7,.025);
    bq(c.clone(),R*1.72,clarte(c.y)+.24);
    for(let i=0;i<4;i++){const a=i*1.571+x*.05,h=[.04,-.2,-.06,-.28][i];bq(V(c.x+Math.cos(a)*R*.62,c.y+h*R,c.z+Math.sin(a)*R*.66),R*(.98+rnd()*.26),clarte(c.y+h*R*1.6)+.14)}
    /* le coussin de neige, posé sur le dessus */
    for(let i=0;i<3;i++){const a=i*2.094+z*3;poser(matiere(sheet,4,3,[0,1,3][(k+i)%3],(k+i)&1,1,clarte(c.y)+.35),V(c.x+Math.cos(a)*R*.3,c.y+R*.3,c.z+Math.sin(a)*R*.3),R*1.3,R*.84,.02)}
    /* les petites feuilles du pourtour */
    for(let i=0;i<11;i++){const a=i/11*6.283+rnd()*.3,h=-.42+rnd()*.3,d=R*(.92+rnd()*.24),t=R*(.38+rnd()*.22);
      poser(matiere(brins,4,1,(rnd()*4)|0,rnd()<.5?1:0,(rnd()*3)|0,clarte(c.y+h*R*2.4)+.08),V(c.x+Math.cos(a)*d,c.y+h*R,c.z+Math.sin(a)*d),t,t*.92,.055)}
    const m=new THREE.Mesh(ball,ombre);m.position.copy(c);m.scale.set(R*.8,R*.45,R*.8);m.castShadow=true;root.add(m)}
  root.userData.vent=(t,force)=>{for(const [sp,p,a,ph] of souples){const v=a*force;sp.position.set(p.x+Math.sin(t*1.3+ph+p.y)*v,p.y+Math.sin(t*2.1+ph)*v*.4,p.z+Math.cos(t*1.1+ph)*v*.6)}};
}
/* comme le premier chêne : tronc et branches en volume, racines, et bouquets peints posés autour */
const NEIGE_V=`attribute vec3 haut;attribute float force;varying vec3 vP,vN;varying float vF;
void main(){vP=position;vN=haut;vF=force;vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;vN=mat3(instanceMatrix)*haut;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p;}`;
const NEIGE_F=`uniform vec3 soleil;varying vec3 vP,vN;varying float vF;
float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float br(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
 vec3 n=normalize(vN);
 float m=n.y-.93+.42*vF+(br(vP*3.1)-.5)*1.25+(br(vP*9.)-.5)*.5+(br(vP*23.)-.5)*.18;
 if(m<0.)discard;
 float l=clamp(dot(n,soleil)*.75+.3+(br(vP*7.)-.5)*.8+(br(vP*17.)-.5)*.3,0.,1.);
 vec3 c=mix(vec3(.55,.62,.82),vec3(.94,.96,1.),smoothstep(.1,.85,l));
 c=mix(vec3(.47,.54,.77),c,smoothstep(.0,.2,m));
 c+=step(.82,br(vP*31.))*.05;
 gl_FragColor=vec4(c,clamp(m/.05,0.,1.));}`;
function chene(THREE,D,sheet,skin,creux,brins){
  let n=7;const rnd=()=>(n=(n*16807)%2147483647)/2147483647,V=(x,y,z)=>new THREE.Vector3(x,y,z),at=(x,y,z)=>V((x-D.o[0])/S,(D.o[1]-y)/S,z);
  const bois={p:[],c:[],u:[]},neige={p:[],n:[],e:[]},contour={p:[]},sun=V(-.6,.45,.66).normalize();
  const [bas,hautc]=D.teinte||[0,0],sombre=bas?new THREE.Color(bas,bas*.95,bas*1.12):new THREE.Color(.34,.3,.46),clair=bas?new THREE.Color(hautc,hautc*.98,hautc*.97):new THREE.Color(1.2,1.12,1.0);
  /* la carte de relief de l'écorce : le même dessin que la peinture, creusé dans le bois */
  let H=null;if(creux&&creux.image){const c=document.createElement('canvas');c.width=192;c.height=384;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(creux.image,0,0,192,384);H=g.getImageData(0,0,192,384).data}
  const haut=(u,v)=>{if(!H)return .6;const fx=((u%1)+1)%1*192,fy=(1-(((v%1)+1)%1))*384,i=Math.floor(fx),j=Math.floor(fy),a=fx-i,b=fy-j,l=(x,y)=>H[(((y%384)*192)+(x%192))*4]/255;
    return (l(i,j)*(1-a)+l(i+1,j)*a)*(1-b)+(l(i,j+1)*(1-a)+l(i+1,j+1)*a)*b};
  function membre(pts,r0,r1,twist,{sides=14,lobes=4,amp=.12,neigeux=true,racine=false}={}){
    const c=new THREE.CatmullRomCurve3(pts),len=c.getLength(),N=Math.max(5,Math.ceil(len/(r0>.2?.085:.12))),reps=Math.max(1,Math.round(6.2832*(r0+r1)/2/1.35)),F=c.computeFrenetFrames(N,false);
    const rad=t=>r0+(r1-r0)*t+r0*.35*Math.pow(1-t,4);
    /* la hauteur dans l'image avance d'autant moins que le bois est gros : l'écorce garde ses proportions */
    const vs=[0];for(let i=1;i<=N;i++)vs.push(vs[i-1]+len/N*reps/(2*6.2832*rad((i-.5)/N)));
    const q=(i,k,o=0)=>{const t=i/N,a=k/sides*6.2832+t*len*twist,m=rad(t)*(1+amp*.6*Math.cos(lobes*k/sides*6.2832)+(r0>.2?.2:.1)*(haut(k/sides*reps,vs[i])-.6))+o;
      return c.getPointAt(t).addScaledVector(F.normals[i],Math.cos(a)*m).addScaledVector(F.binormals[i],Math.sin(a)*m)};
    const put=(i,k)=>{const v=q(i,k),t=i/N,out=v.clone().sub(c.getPointAt(t)).normalize(),l=Math.min(1,Math.max(0,.55*out.dot(sun)+.55)),
        ombre=.86+.14*Math.min(1,Math.cos(lobes*k/sides*6.2832)*.5+.8),col=sombre.clone().lerp(clair,l).multiplyScalar(ombre);
      bois.p.push(v.x,v.y,v.z);if(racine&&D.racineBrune)col.multiply(new THREE.Color(...D.racineBrune));bois.c.push(col.r,col.g,col.b);bois.u.push(k/sides*reps,vs[i])};
    const carre=[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]];
    for(let i=0;i<N;i++)for(let k=0;k<sides;k++){for(const [a,b] of carre)put(i+a,k+b);
      for(const [a,b] of carre){const v=q(i+a,k+b,.02);contour.p.push(v.x,v.y,v.z)}
    }
    /* la neige : une coque sur le dessus, épaisse et bosselée ; le bord est découpé point par point par le dessin du shader */
    if(neigeux&&!D.sansNeige&&!(racine&&D.racineBrune)){
      const g=(i,k)=>{const t=i/N,haut=q(i,k).sub(c.getPointAt(t)).normalize(),h=Math.min(1,Math.max(0,(haut.y-.25)/.7));
        const v=q(i,k,0),bosse=.7+.3*Math.sin(v.x*17+v.z*13)*Math.sin(v.y*19+v.x*7);
        const e=.012+h*h*bosse*Math.min(.085,.02+rad(t)*.42);return {v:q(i,k,e*.55).add(V(0,e*.6,0)),haut,f:(D.neige??.35)*(racine?.6:1)}};
      for(let i=0;i<N;i++)for(let k=0;k<sides;k++){const Q=carre.map(([a,b])=>g(i+a,k+b));
        for(const t of [0,3]){const T=Q.slice(t,t+3);if(Math.max(...T.map(e=>e.haut.y))<-.05)continue;
          for(const e of T){neige.p.push(e.v.x,e.v.y,e.v.z);neige.n.push(e.haut.x,e.haut.y,e.haut.z);neige.e.push(e.f)}}}
    }
    const bout=c.getPointAt(1).addScaledVector(c.getTangentAt(1),r1);
    for(let k=0;k<sides;k++){put(N,k);put(N,k+1);bois.p.push(bout.x,bout.y,bout.z);bois.c.push(.8,.75,.8);bois.u.push(0,vs[N])}
  }
  for(const [pts,r0,r1,tw] of D.limbs)membre(pts.map(p=>at(...p)),r0*.8/S,r1/S,tw,{sides:r0>40?40:18,lobes:r0>40?5:3});
  const pied=at(D.crown[0],D.crown[1],0);
  for(const [x,y,z] of D.roots){const fin=at(x,y,z),m=pied.clone().lerp(fin,.42),e=pied.clone().lerp(fin,.74);m.y=pied.y*.52;e.y=Math.max(.09,fin.y+.05);fin.y=Math.max(.03,fin.y);
    membre([pied,m,e,fin],D.racine||.24,.04,.5,{sides:16,lobes:3,racine:true})}
  const geo=o=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));if(o.c)g.setAttribute('color',new THREE.Float32BufferAttribute(o.c,3));if(o.u)g.setAttribute('uv',new THREE.Float32BufferAttribute(o.u,2));return g};
  const map=skin.clone();map.wrapS=map.wrapT=THREE.RepeatWrapping;map.anisotropy=8;map.needsUpdate=true;
  const root=new THREE.Group(),w=new THREE.Mesh(geo(bois),new THREE.MeshBasicMaterial({map,vertexColors:true,side:THREE.DoubleSide}));w.castShadow=true;root.add(w);
  const gn=new THREE.BufferGeometry();gn.setAttribute('position',new THREE.Float32BufferAttribute(neige.p,3));gn.setAttribute('haut',new THREE.Float32BufferAttribute(neige.n,3));gn.setAttribute('force',new THREE.Float32BufferAttribute(neige.e,1));
  root.add(new THREE.Mesh(gn,new THREE.ShaderMaterial({side:THREE.DoubleSide,alphaToCoverage:true,uniforms:{soleil:{value:sun}},vertexShader:NEIGE_V,fragmentShader:NEIGE_F})));
  root.add(new THREE.Mesh(geo(contour),new THREE.MeshBasicMaterial({color:D.contour||0x4a3436,side:THREE.BackSide})));
  /* bouquets du dessin, toujours tournés vers la caméra */
  const maps=[0,1,2,3].map(i=>{const t=sheet.clone();t.repeat.set(.25,1);t.offset.set(i*.25,0);t.needsUpdate=true;return t}),mats=new Map();
  const card=(p,size,l)=>{const v=(rnd()*4)|0,s=Math.round(Math.min(1,Math.max(0,l))*4),key=v+'/'+s;
    if(!mats.has(key))mats.set(key,new THREE.SpriteMaterial({map:maps[v],alphaTest:.5,color:new THREE.Color(.72,.76,.86).lerp(new THREE.Color(1,1,1),s/4)}));
    const sp=new THREE.Sprite(mats.get(key));sp.position.copy(p);sp.scale.set(size,size*.7,1);root.add(sp)};
  const ombre=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}),ball=new THREE.IcosahedronGeometry(1,1);
  if(brins){feuillageRiche(THREE,D,sheet,brins,root,at,V,rnd,ball,ombre);return root}
  for(const [x,y,z,r] of D.pads){const c=at(x,y,z),R=r/S,l=.75+z*.25;
    card(c,R*2.05,l+.15);
    for(let i=0;i<3;i++){const a=i*2.094+x*.05,h=i?-.1:.2;card(V(c.x+Math.cos(a)*R*.5,c.y+h*R,c.z+Math.sin(a)*R*.55),R*(1.3+rnd()*.2),l+h-.1)}
    const m=new THREE.Mesh(ball,ombre);m.position.copy(c);m.scale.set(R*.8,R*.45,R*.8);m.castShadow=true;root.add(m)}
  return root;
}
/* conifère en étages : des jupes peintes l'une sur l'autre, à pointes tombantes, une seule cime. Mesures relevées sur chaque dessin. */
const SAPINS={"fir_tall_03":{"axe":257.0,"haut":33,"bas":421,"etages":[[110.6,39.5],[172.7,53.5],[234.8,101.0],[296.8,130.5],[358.9,122.5],[421.0,123.0]]},"fir_tiered_01":{"axe":261.0,"haut":27,"bas":420,"etages":[[120.6,52.5],[195.4,75.5],[270.3,102.5],[345.1,118.0],[420.0,136.5]]},"fir_wide_02":{"axe":247.0,"haut":27,"bas":435,"etages":[[108.6,41.0],[173.9,86.0],[239.2,115.0],[304.4,138.0],[369.7,168.5],[435.0,147.5]]},"spruce_dense_01":{"axe":282.0,"haut":75,"bas":448,"etages":[[163.8,73.0],[234.9,120.0],[305.9,147.0],[377.0,182.0],[448.0,155.5]]},"spruce_slender_01":{"axe":266.0,"haut":29,"bas":423,"etages":[[88.7,30.0],[136.5,47.5],[184.2,64.0],[232.0,76.5],[279.7,78.5],[327.5,91.0],[375.2,94.0],[423.0,84.0]]},"sapling_01":{"axe":272.0,"haut":122,"bas":458,"etages":[[220.8,69.0],[299.9,106.5],[378.9,138.0],[458.0,140.0]]}};
function etages(THREE,D,m,strip,root){
  strip.wrapS=THREE.RepeatWrapping;strip.needsUpdate=true;
  const pos=[],uv=[],col=[],NS=56,NV=6;let n=5;const rnd=()=>(n=(n*16807)%2147483647)/2147483647;
  const ax=(m.axe-D.o[0])/S,Y=y=>(D.o[1]-y)/S,ne=m.etages.length,pas=(m.bas-m.haut)/ne/S;
  const jupe=(yb,R,cime,echelle,teinte,tour,pointes)=>{
    const bas=Y(yb),top=cime?Y(m.haut):bas+pas*(m.long||1.75),r0=0,reps=Math.max(1,Math.round(6.283*R/(3.4*Math.hypot(top-bas,R)))),ph=rnd();
    const P=(i,j)=>{const a=i/NS*6.2832,v=j/NV,c=Math.cos(a*pointes+tour*7),long=1+v*v*(.085*c+.035*Math.sin(a*3+tour));
      const r=(r0+(R-r0)*Math.pow(v,cime?1:.82))*long*echelle,y=top-(top-bas)*v+(top-bas)*(.1*v*v*v-.09*v*v*Math.max(0,c));
      const l=teinte*(.86+.2*v)*(.93+.09*Math.cos(a-.7));
      return[[ax+Math.sin(a+tour)*r,y,Math.cos(a+tour)*r],[i/NS*reps+ph,cime?.5-.5*v:1-v],[l*.97,l*.99,l]]};
    for(let i=0;i<NS;i++)for(let j=0;j<NV;j++)for(const [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){const [p,t,c]=P(i+u,j+v);pos.push(...p);uv.push(...t);col.push(...c)}
    if(!cime||m.sansCalotte)return;
    /* la calotte de neige : la même pointe, à peine plus large, au bord festonné */
    const C=(i,k)=>{const a=i/NS*6.2832,v=k*.46*(1+.22*Math.max(0,Math.cos(a*7))),[p]=P(i,v*NV);
      return[[ax+(p[0]-ax)*1.08,p[1]+.03,p[2]*1.08],[.5,.95],k<.7?[1,1,1]:[.86,.9,1]]};
    for(let i=0;i<NS;i++)for(const [k0,k1] of [[0,.7],[.7,1]])for(const [u,k] of [[0,k0],[0,k1],[1,k1],[0,k0],[1,k1],[1,k0]]){const [p,t,c]=C(i+u,k);pos.push(...p);uv.push(...t);col.push(...c)}};
  m.etages.forEach(([yb,r],i)=>{const R=Math.max(r,14)/S,pointes=9+((i*3)%5);
    jupe(yb-pas*S*.22,R,i===0,1,1.04,i*2.4,pointes);
    if(i)jupe(yb-pas*S*.5,R,false,.78,.7,i*2.4+1.3,pointes+2)});
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  const mat=new THREE.MeshBasicMaterial({map:strip,alphaTest:.5,side:THREE.DoubleSide,vertexColors:true,alphaToCoverage:true}),depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:strip,alphaTest:.5});
  const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;mesh.customDepthMaterial=depth;root.add(mesh);
}
/* saule : des mèches de ta peinture qui montent du tronc puis retombent, sur trois couronnes */
function saule(THREE,D,strip,root){
  const pos=[],uv=[],col=[],NT=10;let n=9;const rnd=()=>(n=(n*16807)%2147483647)/2147483647;
  const [x0,y0,x1,y1]=D.bb,R=(x1-x0)/2/S,H=(D.o[1]-y0)/S,ax=((x0+x1)/2-D.o[0])/S;
  for(const [kr,kh,kl,nb,large] of [[.9,.74,.6,15,1.05],[.64,.86,.52,11,1.05],[.34,.95,.44,8,1],[.05,.97,.34,4,.9]])for(let q=0;q<nb;q++){
    const a=q/nb*6.2832+kr*5+(rnd()-.5)*.3,Rr=R*kr*(.86+rnd()*.24),Hh=H*kh*(.95+rnd()*.08),L=H*kl*(.85+rnd()*.3),W=large*(.9+rnd()*.3),k=(rnd()*4)|0,l=.86+rnd()*.14;
    const P=t=>{const s=Math.min(1,t*2),r=Rr*Math.sin(s*1.5708)+t*.12,y=Hh+H*.06*Math.sin(s*3.1416)-L*t*t;
      return[ax+Math.sin(a)*r,y,Math.cos(a)*r]};
    for(let i=0;i<NT;i++)for(const [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){const t=(i+v)/NT,c=P(t),w=W*(.45+.55*Math.min(1,t*3))*(u-.5);
      pos.push(c[0]+Math.cos(a)*w,c[1],c[2]-Math.sin(a)*w);uv.push((k+u*.98+.01)/4,1-t);col.push(l,l,l)}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  const mat=new THREE.MeshBasicMaterial({map:strip,alphaTest:.35,side:THREE.DoubleSide,vertexColors:true,alphaToCoverage:true}),depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:strip,alphaTest:.35});
  const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;mesh.customDepthMaterial=depth;root.add(mesh);
}

export{chene,etages,fut,S};
