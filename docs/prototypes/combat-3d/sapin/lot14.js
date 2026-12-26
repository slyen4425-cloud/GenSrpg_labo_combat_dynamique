/* Village japonais, lot 14 : glycines, érable, sapin (méthodes d'arbres validées), bambous et rocher */
import {chene,etages,S} from './arbres.js';
import {A} from './donnees.js';
import {PIERRES} from './pierres.js';
const at=(T,o,x,y,z)=>new T.Vector3((x-o[0])/S,(o[1]-y)/S,z);
const g=(d,p=0)=>[(d[0]-p*666.7)/1.302,d[1]/1.302];
export const LOT={};
for(const k of Object.keys(A))LOT[k]={nom:A[k].nom,tex:A[k].genre==='glycine'?['q','brins','t','h','g']:['q','brins','t','h']};
Object.assign(LOT,{sapin:{nom:'Sapin',tex:['s','t','h']},bambou:{nom:'Bambous',tex:['f']},rocher:{nom:'Rocher fleuri',tex:['p','s']}});
const hasard=n=>()=>(n=(n*16807)%2147483647)/2147483647;
function glycine(T,D,t,root){
  const rnd=hasard(31),mats=new Map(),souples=[];
  const mat=(i,miroir,l)=>{const c=Math.round(l*5),key=i+'/'+miroir+'/'+c;if(!mats.has(key)){const m=t.g.clone();m.repeat.set((miroir?-1:1)/6,1);m.offset.set((i+(miroir?1:0))/6,0);m.needsUpdate=true;
    const s=new T.SpriteMaterial({map:m,alphaTest:.45,color:new T.Color(.74,.68,.82).lerp(new T.Color(1,1,1),c/5)});mats.set(key,s)}return mats.get(key)};
  const ys=D.pads.map(p=>p[1]),y0=Math.min(...ys),y1=Math.max(...ys);
  for(const [x,y,z,r] of D.pads){const c=at(T,D.o,x,y,z),R=r/S,bas=(y-y0)/(y1-y0);
    const n=Math.round(2+bas*4);
    for(let i=0;i<n;i++){const a=i/n*6.283+rnd(),d=R*(.55+rnd()*.5),h=R*(1.0+rnd()*.95)*(.72+.34*bas);
      const s=new T.Sprite(mat((rnd()*6)|0,rnd()<.5?1:0,Math.min(1,.45+.55*Math.max(0,Math.sin(a+.6)*.5+.5))));s.center.set(.5,1);
      const p=new T.Vector3(c.x+Math.cos(a)*d,c.y-R*(.12+rnd()*.3),c.z+Math.sin(a)*d);
      p.y=Math.max(p.y,h+.55);s.position.copy(p);s.scale.set(h*.46,h,1);root.add(s);souples.push([s,rnd()*6.28])}}
  /* les rosettes de feuilles du dessin, posées sur le devant et le dessus de la couronne */
  const feu=[0,3].map(i=>{const m=t.q.clone();m.repeat.set(.25,180/540);m.offset.set((i%4)*.25,1-180/540);m.needsUpdate=true;return new T.SpriteMaterial({map:m,alphaTest:.45})});
  D.pads.forEach(([x,y,z,r],j)=>{if(j%3===2)return;const c=at(T,D.o,x,y,z),R=r/S;
    for(const [a,h,k] of [[j*2.4,.34,1],[j*2.4+3.14,.62,.8]]){const s=new T.Sprite(feu[(j+(k<1))%2]);s.position.set(c.x+Math.cos(a)*R*.9,c.y+R*h,c.z+Math.abs(Math.sin(a))*R*(k<1?-1.05:1.15));s.scale.set(R*1.25*k,R*.78*k,1);root.add(s)}});
  const avant=root.userData.vent;
  root.userData.vent=(tm,f)=>{avant&&avant(tm,f);for(const [s,ph] of souples)s.material.rotation=0,s.center.x=.5+Math.sin(tm*1.4+ph)*.09*f};
}
function sapin(T,t,root){
  /* le tronc et ses racines, comme le premier chêne ; les branches sortent entre les étages */
  const o=[255,478],limbs=[[[[255,478,0],[257,390,0],[254,280,0],[256,160,0],[255,60,0]],27,3,.4]];
  [[150,24,0],[205,62,1.9],[262,88,3.8]].forEach(([y,w,a])=>{const x=Math.sin(a)*w,z=Math.cos(a)*w/94;limbs.push([[[255,y,0],[255+x*.5,y+4,z*.5],[255+x,y+18,z]],7,2,.3])});
  const D={o,crown:[255,440],limbs,pads:[],roots:[[178,474,.3],[336,472,.3],[232,478,.75],[292,476,-.7],[205,470,-.55]],racine:.17,sansNeige:1,contour:0x2e1b14};
  root.add(chene(T,D,t.t,t.t,t.h,t.t));
  const e=[[132,64],[190,112],[252,146],[318,174],[386,200],[452,188]].map(([y,w])=>[y/1.302,w/1.302]);
  etages(T,D,{axe:255,haut:28,bas:e[e.length-1][0],etages:e,sansCalotte:1,long:1.3},t.s,root);
}
/* feuilles fixes : un plan peint, orienté une fois pour toutes (rien ne pivote avec la caméra) */
function plans(T,map,n){const m=[];for(let i=0;i<n;i++){const s=map.clone();s.repeat.set(1/n,1);s.offset.set(i/n,0);s.needsUpdate=true;
  m.push(new T.MeshBasicMaterial({map:s,alphaTest:.45,side:T.DoubleSide,vertexColors:false,alphaToCoverage:true}))}return m}
function bambou(T,t,root){
  const o=g([330,600]),rnd=hasard(12),mats=plans(T,t.f,8),teintes=mats.map(m=>{const s=m.clone();s.color.setRGB(.66,.76,.66);return s});
  const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,64,0);for(const [p,k] of [[0,'#3d5a1c'],[.22,'#8cae38'],[.34,'#b4cc58'],[.55,'#789a2e'],[.8,'#557723'],[1,'#3d5a1c']])gr.addColorStop(p,k);
  x.fillStyle=gr;x.fillRect(0,0,64,128);x.fillStyle='#2f4616';x.fillRect(0,0,64,5);x.fillStyle='#d3dc86';x.fillRect(0,5,64,5);x.fillStyle='#2f4616';x.fillRect(0,126,64,2);
  const peau=new T.CanvasTexture(c);peau.colorSpace=T.SRGBColorSpace;peau.wrapS=peau.wrapT=T.RepeatWrapping;
  const bois=new T.MeshBasicMaterial({map:peau}),trait=new T.MeshBasicMaterial({color:0x26340f,side:T.BackSide}),coupe=new T.MeshBasicMaterial({color:0xd9c987}),creux=new T.MeshBasicMaterial({color:0x6f5a2a});
  const geo=new T.PlaneGeometry(1,1);
  const feuille=(p,s,sombre)=>{const i=(rnd()*8)|0,a=rnd()*6.283;for(const da of [0,1.571]){const m=new T.Mesh(geo,(sombre?teintes:mats)[i]);m.position.copy(p);m.scale.set(s,s,1);
      m.rotation.set((rnd()-.5)*.7,a+da,(rnd()-.5)*.6);m.castShadow=da===0;m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:m.material.map,alphaTest:.45});root.add(m)}};
  const tige=(haut,bas,z,r,coupee)=>{const A0=at(T,o,...g(bas),z*.6),B=at(T,o,...g(haut),z);A0.y=0;const d=B.clone().sub(A0),len=d.length(),n=Math.max(1,Math.round(len/.55)),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());
    for(let i=0;i<n;i++){const k=1-.3*i/n,cy=new T.CylinderGeometry(r*k*.96,r*k,len/n,10,1,true),m=new T.Mesh(cy,bois);m.position.copy(A0).addScaledVector(d,(i+.5)/n);m.quaternion.copy(q);m.castShadow=true;root.add(m);
      const l=new T.Mesh(cy,trait);l.position.copy(m.position);l.quaternion.copy(q);l.scale.set(1.16,1,1.16);root.add(l);
      const nd=new T.Mesh(new T.TorusGeometry(r*k*1.04,r*.14,5,14).rotateX(Math.PI/2),trait);nd.position.copy(A0).addScaledVector(d,i/n);nd.quaternion.copy(q);root.add(nd)}
    if(coupee){const k=1-.3*(n-1)/n;for(const [rr,mm,h] of [[r*k,coupe,.004],[r*k*.62,creux,.009]]){const dsc=new T.Mesh(new T.CircleGeometry(rr,14).rotateX(-Math.PI/2),mm);dsc.position.copy(B).addScaledVector(d,h/len);dsc.quaternion.copy(q);root.add(dsc)}}
    return [A0,d]};
  for(const [h,b,z,r] of [[[170,205],[250,590],.3,.085],[[270,125],[312,600],-.1,.095],[[335,178],[336,600],.35,.095],[[385,118],[357,590],-.45,.085],[[422,237],[378,600],.55,.095],[[487,172],[420,560],-.3,.08],[[495,245],[432,580],.1,.08],[[275,240],[292,590],.7,.095],[[215,190],[280,560],-.65,.07],[[320,110],[322,560],-.85,.07],[[440,150],[395,560],-.8,.07]]){
    const [A0,d]=tige(h,b,z*1.2,r,true);
    for(let i=0;i<5;i++){const u=.58+i*.11+rnd()*.04,p=A0.clone().addScaledVector(d,Math.min(1.07,u)),a=i*2.4+rnd(),e=.18+rnd()*.3;p.x+=Math.cos(a)*e;p.z+=Math.sin(a)*e;feuille(p,.7+rnd()*.34,i===1)}}
  for(const [h,b,z] of [[[270,515],[280,590],.9],[[355,575],[356,622],1.0],[[410,525],[402,598],.8]])tige(h,b,z,.12,true);
  for(let i=0;i<16;i++){const a=rnd()*6.283,d=.45+rnd()*.75,p=new T.Vector3(Math.cos(a)*d,.22+rnd()*.3,Math.sin(a)*d*.8);feuille(p,.45+rnd()*.3,i%2)}
}
/* une pierre : son contour relevé sur le dessin, épaissi en facettes, avec la peinture du dessin dessus */
function pierre(T,t,root,o,k,z,prof,graine){
  const Q=PIERRES[k],rnd=hasard(graine),[x0,y0,x1,y1]=Q.b,cx=(x0+x1)/2,cy=(y0+y1)/2,N=44;
  const long=[0];for(let i=0;i<Q.p.length;i++){const a=Q.p[i],b=Q.p[(i+1)%Q.p.length];long.push(long[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const bord=[];for(let i=0,s=0;i<N;i++){const d=i/N*long[Q.p.length];while(long[s+1]<d)s++;const a=Q.p[s],b=Q.p[(s+1)%Q.p.length],f=(d-long[s])/(long[s+1]-long[s]);bord.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}
  /* anneaux de l'arrière vers l'avant ; celui du milieu donne exactement la silhouette dessinée */
  const AN=[[-1,.5],[-.66,.85],[-.15,1],[.4,.96],[.78,.8],[1,.46]];
  const A=AN.map(([pz,e],j)=>bord.map(([x,y],i)=>{const jeu=j===2?1:1+(rnd()-.5)*.09;return[cx+(x-cx)*e*jeu,cy+(y-cy)*e*jeu,pz*prof+(j===2?0:(rnd()-.5)*prof*.16)]}));
  const pos=[],uv=[],col=[],borne=v=>Math.min(.99,Math.max(.01,v));
  /* chaque bande garde une seule façon de poser la peinture : pas de raccords en dents de scie sur les côtés */
  const pose=(p,genre,i)=>{let su=(p[0]-x0)/(x1-x0),sv=(p[1]-y0)/(y1-y0),l=1,cel=Q.i;
    if(genre===1){const q=bord[((i%N)+N)%N],dx=(q[0]-cx)/(x1-x0),dy=(q[1]-cy)/(y1-y0),r=Math.hypot(dx,dy)||1;l=.88-.08*dx/r-.12*dy/r;cel=5;
      /* les flancs : la pierre entière posée de côté ; le dessus la voit d'en haut */
      su=.5+(dx<0?1:-1)*p[2]/prof*.42;if(-dy/r>.7){su=(p[0]-x0)/(x1-x0);sv=.3+p[2]/prof*.25}}
    else if(genre===2){cel=5;su=1-su;l=.9}
    pos.push((p[0]-o[0])/S,(o[1]-p[1])/S,p[2]);uv.push(((cel%3)+borne(su))/3,1-((cel/3|0)+borne(sv))/2);col.push(l,l,l)};
  const tri=(genre,...v)=>{for(const [p,i] of v)pose(p,genre,i)};
  for(let j=0;j+1<A.length;j++){const genre=j===0?2:j<3?1:0;for(let i=0;i<N;i++){const n=(i+1)%N,a=[A[j][i],i],b=[A[j+1][i],i],c=[A[j+1][n],i+1],d=[A[j][n],i+1];tri(genre,a,b,c);tri(genre,a,c,d)}}
  const av=[cx,cy,prof*1.1],ar=[cx,cy,-prof*1.05];for(let i=0;i<N;i++){const n=(i+1)%N;tri(0,[A[5][i],i],[av,i],[A[5][n],i+1]);tri(2,[A[0][i],i],[A[0][n],i+1],[ar,i])}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:t.s,vertexColors:true,side:T.DoubleSide}));m.position.z=z;m.castShadow=true;root.add(m);
  geo.computeBoundingBox();const c=geo.boundingBox.getCenter(new T.Vector3()),l=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x262b2a,side:T.BackSide}));
  l.scale.setScalar(1.022);l.position.set(-c.x*.022,-c.y*.022,z-c.z*.022);root.add(l);
}
function rocher(T,t,root){
  const o=g([1668,562],2);
  pierre(T,t,root,o,'haut',-.45,.62,3);pierre(T,t,root,o,'gauche',.12,.6,11);pierre(T,t,root,o,'droite',.02,.6,23);pierre(T,t,root,o,'devant',.72,.52,41);pierre(T,t,root,o,'petit',1.05,.36,57);pierre(T,t,root,o,'caillou',1.42,.15,61);
  /* le dos, non dessiné : deux pierres reprises derrière */
  pierre(T,t,root,o,'gauche',-.9,.5,71);pierre(T,t,root,o,'droite',-.95,.45,83);
  const mats=plans(T,t.p,8),geo=new T.PlaneGeometry(1,1).translate(0,.5,0);
  const plante=(i,px,py,s,z,a)=>{const p=at(T,o,...g([px,py],2),z);p.y=Math.max(0,p.y);
    for(const da of [0,1.571]){const m=new T.Mesh(geo,mats[i]);m.position.copy(p);m.scale.set(s,s,1);m.rotation.y=a+da;m.castShadow=true;m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:mats[i].map,alphaTest:.45});root.add(m)}};
  plante(0,1500,315,1.05,.25,-.6);plante(1,1835,310,1.0,.1,.5);plante(2,1878,495,1.15,.85,.3);plante(3,1500,522,1.2,.95,-.4);
  plante(4,1440,400,.9,.3,.2);plante(5,1882,360,.8,-.1,-.3);plante(6,1668,425,.75,1.05,-.8);plante(7,1800,555,1.05,1.0,-.8);
  /* côtés et dos, non dessinés : les mêmes plantes */
  plante(4,1600,430,.75,-1.2,3.1);plante(6,1730,455,.75,-1.25,2.2);plante(0,1690,540,.9,-1.3,3.3);
  plante(4,1545,540,.7,-.9,1.9);plante(1,1780,540,.95,-1.05,3.4);plante(7,1650,550,.8,-1.3,2.6);plante(2,1560,535,.85,-.75,4.2);plante(5,1850,545,.7,-.5,1.2);
}
export function buildLot(T,k,tex){
  const root=new T.Group(),t={};for(const n of LOT[k].tex)t[n]=tex(k+'_'+n);
  if(A[k]){const D=A[k];root.add(chene(T,D,t.q,t.t,t.h,t.brins));const a=root.children[0];if(D.genre==='glycine')glycine(T,D,t,root);root.userData.vent=((v,w)=>(s,f)=>{v&&v(s,f);w&&w(s,f)})(a.userData.vent,root.userData.vent)}
  else({sapin,bambou,rocher})[k](T,t,root);
  return root;
}
