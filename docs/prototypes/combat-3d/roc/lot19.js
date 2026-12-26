/* Bois et racines : chaque branche est relevée sur ton dessin, à la même place vue sous son angle. */
import D from './donnees.js';
import {plante3D,lotus} from './plantes.js';
export const LOT=Object.fromEntries(Object.entries(D).map(([k,d])=>[k,{nom:d.nom,tex:d.genre?(d.genre==='plat'?['d']:/_0[567]$/.test(k)?['f']:[]):d.st?['d','t','v','p']:['e','m','p']}]));
export const E=.6;
const U=1/200,SE=Math.sin(E),CE=Math.cos(E);
export function buildLot(T,k,tex){
  if(D[k].genre)return plante(T,k,tex);
  const d=D[k],G=new T.Group(),W=d.w,V=(x,y,z)=>new T.Vector3(x,y,z);
  let graine=[...k].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,11);
  const r=()=>(graine=(graine*1664525+1013904223)>>>0)/4294967296;
  const srgb=(t)=>new T.Color().setRGB(t[0]/255,t[1]/255,t[2]/255,T.SRGBColorSpace);
  const plantes=tex(k+'_p'),ecorce=tex(k+(d.st?'_t':'_e')),mousse=d.st?ecorce:tex(k+'_m');
  if(!d.st)for(const t of [ecorce,mousse]){t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true}
  const bois=new T.MeshBasicMaterial({map:ecorce,vertexColors:true,side:T.DoubleSide}),
        uni=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
        mm=new T.MeshBasicMaterial({map:mousse,vertexColors:true,alphaTest:.5,side:T.DoubleSide}),
        trait=new T.MeshBasicMaterial({color:0x4a3018,side:T.BackSide}),traitT=new T.MeshBasicMaterial({color:0x4a3018,side:T.FrontSide}),axes=[];
  const soleil=V(-.45,.8,.4).normalize(),solides=[];
  const ombre=n=>.6+.52*Math.max(0,n.dot(soleil))+.08*n.y;
  function ajoute(pos,nor,uv,idx,mat,teinte,dur){
    const g=new T.BufferGeometry(),col=[],n=V();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    if(idx)g.setIndex(idx);
    if(nor)g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));else g.computeVertexNormals();
    const N=g.attributes.normal,c=teinte||new T.Color(1,1,1);
    for(let i=0;i<N.count;i++){const s=ombre(n.fromBufferAttribute(N,i));col.push(c.r*s,c.g*s,c.b*s)}
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));
    const m=new T.Mesh(g,mat);m.castShadow=true;G.add(m);if(dur)solides.push(m);return m}

  /* profondeur : les bouts reposent au sol (ou à la profondeur donnée), le milieu suit */
  function chemin(b){
    const v0=d.v0,ar=[0];for(let i=1;i<b.length;i++)ar.push(ar[i-1]+Math.hypot(b[i][0]-b[i-1][0],b[i][1]-b[i-1][1]));
    const zsol=p=>(p[1]-v0+p[2]*.7*CE)/SE;
    const accroche=(p)=>{let m=null,best=1e9;for(const a of axes){const q=Math.hypot(a[0]-p[0],a[1]-p[1]);if(q<a[3]*1.3+14&&q<best){best=q;m=a[2]}}return m};
    const z=b.map((p,i)=>p[3]!==undefined?p[3]:(i===0||i===b.length-1)&&accroche(p)!==null?accroche(p):(i===0&&d.tronc_coupe&&p[1]<60?0:(i===0||i===b.length-1?zsol(p):undefined)));
    let a=0;for(let i=1;i<b.length;i++)if(z[i]!==undefined){for(let j=a+1;j<i;j++)z[j]=z[a]+(z[i]-z[a])*(ar[j]-ar[a])/(ar[i]-ar[a]);a=i}
    const res=b.map((p,i)=>{const h=Math.max(p[2]*.45,(z[i]*SE-(p[1]-v0))/CE),zz=(p[1]-v0+h*CE)/SE;return{p:V((p[0]-W/2)*U,h*U,zz*U),r:p[2]*U*(d.gros||1),e:[p[0],p[1],zz,p[2]]}});
    for(let i=1;i<res.length;i++)for(let j=0;j<8;j++){const t=j/8;axes.push(res[i-1].e.map((x,n)=>x+(res[i].e[n]-x)*t))}
    return res}

  /* une branche : tube noueux, écorce dans le sens du bois, contour et mousse */
  function tube(pts,o={}){
    const c=new T.CatmullRomCurve3(pts.map(q=>q.p),false,'centripetal'),L=c.getLength(),N=Math.max(8,Math.round(L/.045)),
      M=o.M||11,plat=o.plat||d.plat||1,F=c.computeFrenetFrames(N,false),ph=r()*9;
    const lens=c.getLengths(200),tPts=pts.map((q,i)=>i/(pts.length-1));
    const rayon=t=>{const x=c.getUtoTmapping(t)*(pts.length-1),i=Math.min(pts.length-2,Math.floor(x)),f=x-i;return pts[i].r+(pts[i+1].r-pts[i].r)*f};
    const rmax=Math.max(...pts.map(q=>q.r)),tour=Math.max(1,Math.round(6.2832*rmax/(160*U)));
    const anneaux=[];
    for(let i=0;i<=N;i++){const t=i/N,P=c.getPointAt(t),R=rayon(t),ta=c.getTangentAt(t);
      /* repère stable : « haut » reste en haut */
      let X=V().crossVectors(ta,V(0,1,0));if(X.lengthSq()<.02)X.crossVectors(ta,V(0,0,1));X.normalize();const Y=V().crossVectors(X,ta).normalize();
      anneaux.push({P,R,X,Y,s:t*L})}
    const faire=(mat,gonfle,a0,a1,m,uvf,teinte,dur,noeud=1)=>{const pos=[],uv=[],idx=[],nor=[];
      anneaux.forEach((A,i)=>{for(let j=0;j<=m;j++){const a=a0+(a1-a0)*j/m,ca=Math.cos(a),sa=Math.sin(a),
          b=1+noeud*(.09*Math.sin(3*a+A.s*11+ph)+.06*Math.sin(5*a-A.s*23)+.07*Math.sin(A.s*9+ph*2)),R=A.R*b+gonfle;
          const n=V().addScaledVector(A.X,ca*plat).addScaledVector(A.Y,sa);
          pos.push(A.P.x+A.X.x*ca*R+A.Y.x*sa*R*plat,A.P.y+A.X.y*ca*R+A.Y.y*sa*R*plat,A.P.z+A.X.z*ca*R+A.Y.z*sa*R*plat);
          n.normalize();nor.push(n.x,n.y,n.z);const q=uvf(A,j/m);uv.push(q[0],q[1])}
        if(i)for(let j=0;j<m;j++){const p=(i-1)*(m+1)+j,q=i*(m+1)+j;idx.push(p,p+1,q,p+1,q+1,q)}});
      return ajoute(pos,nor,uv,idx,mat,teinte,dur)};
    const dec=r();
    faire(o.mat||bois,0,0,6.2832,M,(A,f)=>[A.s/(330*U)+dec,f*tour],o.teinte,true);
    if(!o.sansTrait)faire(traitT,1.2*U,0,6.2832,M,()=>[0,0]);
    if(rmax>7*U&&!o.sansMousse)faire(mm,2.2*U,Math.PI*.18,Math.PI*.82,7,(A,f)=>[A.s/(240*U)+dec,f],null,false);
    /* bouts : bois clair, éclats si le bois est cassé */
    for(const [i,sens] of [[0,-1],[N,1]]){const A=anneaux[i],ta=c.getTangentAt(i/N).multiplyScalar(sens),R=A.R;
      if(o.sansBouts)continue;
      const clair=srgb(d.ton).lerp(srgb([226,180,120]),R>6*U?.65:.2);
      let av=null;
      for(const [q,h,ton] of [[1,0,.72],[.8,.14,1.06],[.56,.24,.8],[.4,.3,1.08],[.2,.36,.74],[0,.4,.9]]){
        const O=A.P.clone().addScaledVector(ta,R*h*(d.casse?.5:.6)),an=[];
        for(let j=0;j<=M;j++){const a=j/M*6.2832;an.push(O.clone().addScaledVector(A.X,Math.cos(a)*R*q).addScaledVector(A.Y,Math.sin(a)*R*q*plat))}
        if(av){const pos=[],idx=[];for(let j=0;j<=M;j++){pos.push(av[j].x,av[j].y,av[j].z,an[j].x,an[j].y,an[j].z);if(j){const c=j*2,b0=c-2;idx.push(b0,c,b0+1,b0+1,c,c+1)}}
          ajoute(pos,null,null,idx,uni,clair.clone().multiplyScalar(ton),true)}
        av=an}
      if(d.casse&&R>5*U)for(let n=0;n<22;n++){const a=r()*6.2832,q=.75*Math.sqrt(r()),ec=new T.ConeGeometry(R*(.09+.09*r()),R*(.7+1.2*r()),3);
        ec.translate(0,ec.parameters.height/2,0);const m=new T.Mesh(ec,new T.MeshBasicMaterial({color:srgb(d.ton).multiplyScalar(.7+.5*r()).lerp(srgb([222,176,118]),r()*.6)}));
        m.position.copy(A.P).addScaledVector(A.X,Math.cos(a)*q*R).addScaledVector(A.Y,Math.sin(a)*q*R*plat);m.quaternion.setFromUnitVectors(V(0,1,0),ta.clone().addScaledVector(A.Y,(r()-.5)*.25).normalize());m.castShadow=true;G.add(m)}}
  }
  /* tronc creux : écorce dehors, bois sombre dedans, tranche claire au bord de l'ouverture */
  if(d.creux){const c=d.creux,pos3=(u,z,h)=>V((u-W/2)*U,h*U,z*U),
      A=pos3(c.a[0],165,c.ra*.95),B=pos3(c.b[0],-75,c.rb*.95),axe=B.clone().sub(A),L=axe.length();axe.normalize();
    const X=V().crossVectors(axe,V(0,1,0)).normalize(),Y=V().crossVectors(X,axe).normalize(),N=34,M=26;
    const bosse=(a,s)=>1+.07*Math.sin(5*a+s*4)+.05*Math.sin(9*a-s*11)+.05*Math.sin(s*9+2*a);
    const pt=(t,a,k)=>{const R=(c.ra+(c.rb-c.ra)*t)*U*.95*bosse(a,t*L)*k;return A.clone().addScaledVector(axe,L*t).addScaledVector(X,Math.cos(a)*R).addScaledVector(Y,Math.sin(a)*R)};
    const nappe=(k,a0,a1,mat,uvf,teinte,dur,t0=0,t1=1)=>{const p=[],uv=[],idx=[];
      for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N;for(let j=0;j<=M;j++){const a=a0+(a1-a0)*j/M,q=pt(t,a,k);p.push(q.x,q.y,q.z);uv.push(...uvf(t,j/M))}
        if(i)for(let j=0;j<M;j++){const e=(i-1)*(M+1)+j,f=i*(M+1)+j;idx.push(e,e+1,f,e+1,f+1,f)}}
      return ajoute(p,null,uv,idx,mat,teinte,dur)};
    const grain=(t,f)=>[t*L/(330*U),f*4];
    nappe(1,0,6.2832,bois,grain,null,true);
    nappe(.74,0,6.2832,bois,grain,new T.Color(.5,.42,.36),true);
    nappe(1.035,0,6.2832,traitT,()=>[0,0]);
    nappe(1.05,Math.PI*.15,Math.PI*.85,mm,(t,f)=>[t*L/(240*U),f],null,false,.12,1);
    /* tranches : anneau de bois clair, bord déchiqueté */
    for(const [t,sens] of [[0,-1],[1,1]]){const clair=srgb(d.ton).lerp(srgb([226,180,120]),.55),couches=[[1,.86,.62],[.93,.86,1.02],[.86,.82,.7],[.8,.76,1.08],[.74,.72,.8]];
      for(let n=0;n+1<couches.length;n++){const p=[],idx=[];for(let j=0;j<=M;j++){const a=j/M*6.2832;for(const [k] of [couches[n],couches[n+1]]){const q=pt(t,a,k);
            if(k<.99&&k>.75)q.addScaledVector(axe,sens*U*(5+4*Math.sin(a*7)+3*Math.sin(a*13)));p.push(q.x,q.y,q.z)}
          if(j){const e=j*2,f=e-2;idx.push(f,e,f+1,f+1,e,e+1)}}
        ajoute(p,null,null,idx,uni,clair.clone().multiplyScalar(couches[n][2]),true)}
    }}

  /* souche : le fût évasé, le dessus avec ses cernes, les éclats restés debout */
  if(d.souche){const s=d.souche,cx=(s.u-W/2)*U,cz=(s.bas-d.v0)/SE*U,H=(d.v0+(s.bas-d.v0)-s.haut)/CE*U,Rh=s.rh*.9*U,Rb=s.rb*1.12*U,N=40,M=14,PR=.66;
    const pt=(a,t,k=1)=>{const y=H*t,R=(Rh+(Rb-Rh)*Math.pow(1-t,2.2))*(1+.07*Math.sin(7*a+t*3)+.045*Math.sin(13*a-t*5)+.1*(1-t)*Math.max(0,Math.sin(5*a+1)))*k;
      return V(cx+Math.cos(a)*R,y,cz+Math.sin(a)*R*PR)};
    const fut=(k,mat,dur)=>{const p=[],uv=[],idx=[];for(let i=0;i<=M;i++)for(let j=0;j<=N;j++){const q=pt(j/N*6.2832,i/M,k);p.push(q.x,q.y,q.z);uv.push(q.y/(330*U),j/N*4);
        if(i&&j){const e=(i-1)*(N+1)+j-1,f=i*(N+1)+j-1;idx.push(e,f,e+1,e+1,f,f+1)}}
      return ajoute(p,null,uv,idx,mat,null,dur)};
    fut(1,bois,true);fut(1.03,trait);
    const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
    x.fillStyle='#c99a62';x.fillRect(0,0,256,256);
    for(let i=15;i>0;i--){x.beginPath();for(let j=0;j<=60;j++){const a=j/60*6.2832,q=i*8*(1+.04*Math.sin(3*a+i)+.02*Math.sin(7*a+i*2));x[j?'lineTo':'moveTo'](118+Math.cos(a)*q,134+Math.sin(a)*q)}
      x.strokeStyle=i%3?'rgba(130,86,46,.55)':'rgba(105,66,34,.85)';x.lineWidth=i%3?2:3;x.stroke()}
    x.strokeStyle='#7a5030';x.lineWidth=2.5;for(const [a,l] of [[-.5,100],[1.9,70],[3.6,86]]){x.beginPath();x.moveTo(118,134);x.lineTo(118+Math.cos(a+.1)*l*.5,134+Math.sin(a+.1)*l*.5);x.lineTo(118+Math.cos(a)*l,134+Math.sin(a)*l);x.stroke()}
    const tc=new T.CanvasTexture(cv);tc.colorSpace=T.SRGBColorSpace;
    const p=[cx,H,cz],uv=[.5,.5],idx=[];for(let j=0;j<=N;j++){const a=j/N*6.2832,q=pt(a,1);p.push(q.x,q.y,q.z);uv.push(.5+Math.cos(a)*.5,.5-Math.sin(a)*.5);if(j)idx.push(0,j+1,j)}
    ajoute(p,null,uv,idx,new T.MeshBasicMaterial({map:tc,side:T.DoubleSide,vertexColors:true}),new T.Color(.92,.92,.92),true);
    const lisiere=[];for(let j=0;j<=N;j++){const q=pt(j/N*6.2832,1,1);lisiere.push(q.x,q.y,q.z,cx+(q.x-cx)*.9,q.y+.004,cz+(q.z-cz)*.9)}
    const li=[];for(let j=1;j<=N;j++){const e=j*2,f=e-2;li.push(f,e,f+1,f+1,e,e+1)}ajoute(lisiere,null,null,li,uni,srgb([120,84,52]),false);
    /* éclats : à l'arrière droit, comme sur le dessin */
    for(let n=0;n<34;n++){const a=-2.0+2.3*n/33+(r()-.5)*.08,q=pt(a,1,.8+.17*r()),h=U*(16+58*Math.pow(Math.max(0,Math.sin((n/33)*3.1416)),.7)*(.55+.55*r())),
        l=U*(9+8*r()),g=new T.CylinderGeometry(l*.12,l,h,4,1).translate(0,h/2,0);
      const m=new T.Mesh(g,new T.MeshBasicMaterial({color:srgb(d.ton).lerp(srgb([214,166,108]),.08+.6*r()).multiplyScalar(.6+.5*r())}));
      m.position.set(q.x,H-U*6,q.z);m.scale.z=.55;m.rotation.set((r()-.5)*.14,r()*6,(r()-.5)*.14);m.castShadow=true;G.add(m);solides.push(m)}}
  for(const b of d.br||[])tube(chemin(b));

  /* pierres : le contour relevé sur ton dessin, ta peinture devant, la même pierre sur les côtés et le dos */
  if(d.st){
    const dessin=tex(k+'_d');
    const face=new T.MeshBasicMaterial({map:dessin,vertexColors:true,side:T.DoubleSide});
    /* de face : ta peinture à sa place. Sur le dessus et les profils : un morceau de la même pierre, posé à plat
       selon les trois directions, et les deux se fondent au lieu de se couper net */
    const pierreT=ecorce,mousseT=tex(k+'_v');for(const t of [pierreT,mousseT]){t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true}
    face.onBeforeCompile=sh=>{sh.uniforms.pierreT={value:pierreT};sh.uniforms.mousseT={value:mousseT};
      sh.vertexShader='attribute vec3 aLoc;attribute vec4 aBox;varying vec3 vLoc,vNo;varying vec4 vBox;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLoc=aLoc;vBox=aBox;vNo=normal;');
      sh.fragmentShader=`uniform sampler2D pierreT,mousseT;varying vec3 vLoc,vNo;varying vec4 vBox;
        float hasard(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
        float nuage(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hasard(i),hasard(i+vec2(1,0)),f.x),mix(hasard(i+vec2(0,1)),hasard(i+vec2(1,1)),f.x),f.y);}
        /* deux lectures décalées de la même pierre, mêlées par taches : ni miroir ni carrelage */
        vec3 grain(sampler2D t,vec2 p){float m=smoothstep(.35,.65,nuage(p*1.9+3.7));return mix(texture2D(t,p).rgb,texture2D(t,p*.83+vec2(.37,.61)).rgb,m);}\n`+sh.fragmentShader.replace('#include <map_fragment>',`
        vec3 n=normalize(vNo),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;
        vec2 o=vBox.xy*.0137,px=vec2(vLoc.z,vLoc.y)/150.+o,py=vec2(vLoc.x,vLoc.z)/150.+o,pz=vec2(vLoc.x,vLoc.y)/150.+o;
        vec3 flanc=grain(pierreT,px)*w.x+grain(pierreT,py)*w.y+grain(pierreT,pz)*w.z;
        float mo=smoothstep(.55,.9,n.y)*smoothstep(.62,.82,nuage(py*2.3+11.));
        flanc=mix(flanc,grain(mousseT,py*1.8),mo*.45);
        diffuseColor.rgb*=mix(flanc,texture2D(map,vMapUv).rgb,smoothstep(.45,.72,abs(n.z)));`)};
    const cerne=new T.MeshBasicMaterial({color:0x2b2a24,side:T.BackSide});
    const pierre=(q,zc,miroir,sombre=1)=>{
      const c=q.c,n=c.length,long=[0];for(let i=0;i<n;i++)long.push(long[i]+Math.hypot(c[(i+1)%n][0]-c[i][0],c[(i+1)%n][1]-c[i][1]));
      const N=36,bord=[];for(let i=0,s=0;i<N;i++){const l=i/N*long[n];while(long[s+1]<l)s++;const a=c[s],b=c[(s+1)%n],f=(l-long[s])/(long[s+1]-long[s]);bord.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}
      const cx=c.reduce((t,p)=>t+p[0],0)/n,cy=c.reduce((t,p)=>t+p[1],0)/n;
      /* une pierre symétrique : la face de ton dessin, et la même face retournée de l'autre côté.
         La hauteur ne dépend pas de la profondeur, donc le contour est le tien de face comme de dos. */
      const AN=q.d?[[-1,.62],[-.76,.9],[0,1],[.76,.9],[1,.62]]:[[-1,.46],[-.72,.82],[0,1],[.72,.82],[1,.46]];
      const demi=(Math.max(...c.map(a=>a[0]))-Math.min(...c.map(a=>a[0])))/2,prof=Math.min(q.p,demi*.72);
      const pt=(u,v,dz)=>{const y=Math.max(0,(d.v0+q.z*SE-v)/CE),x=((miroir?d.w-u:u)-d.w/2);return V(x*U,y*U,(zc+dz)*U)};
      const jeux=bord.map(()=>[1+(r()-.5)*.11,(r()-.5)*.2]),jeux2=bord.map(()=>[1+(r()-.5)*.11,(r()-.5)*.2]);
      const A=AN.map(([dz,e],j)=>bord.map(([x,y],i)=>{const [jeu,dj]=j===2?[1,0]:(j===0||j===4?jeux:jeux2)[i];const u=cx+(x-cx)*e*jeu,v=cy+(y-cy)*e*jeu;return{p:pt(u,v,dz*prof*(1+dj)),u,v}}));
      const av={p:pt(cx,cy,prof*1.1),u:cx,v:cy},ar={p:pt(cx,cy,-prof*1.1),u:cx,v:cy};
      const F={pos:[],uv:[]},tout=[];
      const tri=(devant,...v)=>{for(const s of v){F.pos.push(s.p.x,s.p.y,s.p.z);tout.push(s.p.x,s.p.y,s.p.z);F.uv.push(s.u/d.w,1-s.v/d.h)}};
      for(let j=0;j+1<A.length;j++)for(let i=0;i<N;i++){const m=(i+1)%N,a=A[j][i],b=A[j+1][i],cc=A[j+1][m],dd=A[j][m];tri(j>=2,a,b,cc);tri(j>=2,a,cc,dd)}
      const L=A.length-1;for(let i=0;i<N;i++){const m=(i+1)%N;tri(true,A[L][i],av,A[L][m]);tri(false,A[0][i],A[0][m],ar)}
      /* facettes adoucies : la peinture passe d'un côté à l'autre sans cassure */
      {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(F.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(F.uv,2));
        g.computeVertexNormals();const P=g.attributes.position,nb=g.attributes.normal,centre=pt(cx,cy,0),somme=new Map(),cle=i=>P.getX(i).toFixed(4)+','+P.getY(i).toFixed(4)+','+P.getZ(i).toFixed(4),plat=[];
        for(let i=0;i<P.count;i++){const n=V().fromBufferAttribute(nb,i),o=V().fromBufferAttribute(P,i-i%3).add(V().fromBufferAttribute(P,i-i%3+1)).add(V().fromBufferAttribute(P,i-i%3+2)).divideScalar(3).sub(centre);if(n.dot(o)<0)n.negate();plat.push(n);
          const k=cle(i);somme.has(k)?somme.get(k).add(n):somme.set(k,n.clone())}
        const nor=[],col=[],loc=[],box=[];const hu=Math.max(8,demi*.6),hv=Math.max(8,(Math.max(...c.map(a=>a[1]))-Math.min(...c.map(a=>a[1])))*.3);
        for(let i=0;i<P.count;i++){const n=somme.get(cle(i)).clone().normalize().lerp(plat[i],.3).normalize();nor.push(n.x,n.y,n.z);
          const s=(.86+.2*Math.max(0,n.x*-.3+n.y*.85+Math.abs(n.z)*.4))*sombre;col.push(s,s,s);
          loc.push((P.getX(i)-centre.x)/U,(P.getY(i)-centre.y)/U,P.getZ(i)/U-zc);box.push(cx,cy,hu,hv)}
        g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
        g.setAttribute('aLoc',new T.Float32BufferAttribute(loc,3));g.setAttribute('aBox',new T.Float32BufferAttribute(box,4));
        const m=new T.Mesh(g,face);m.castShadow=true;G.add(m);solides.push(m)}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(tout,3));g.computeBoundingBox();const o=g.boundingBox.getCenter(V()),t=g.boundingBox.getSize(V());
      g.translate(-o.x,-o.y,-o.z);const l=new T.Mesh(g,cerne);l.position.copy(o);const e=2.6*U;l.scale.set(1+e/Math.max(t.x,.05),1+e/Math.max(t.y,.05),1+e/Math.max(t.z,.05));
      /* le contour ne suit que si la pierre est bien orientée */
      let vol=0;const P=g.attributes.position,a=V(),b=V(),cc=V();for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);cc.fromBufferAttribute(P,i+2);vol+=a.dot(b.cross(cc))}
      if(vol<0)l.material=traitT;G.add(l)};
    for(const q of d.st)pierre(q,q.z,false);
  }

  /* placement « comme sur le dessin » : on vise depuis l'angle du dessin et on pose sur le bois touché */
  G.updateMatrixWorld(true);const rc=new T.Raycaster(),vers=V(0,-SE,-CE);
  const pose=(u,v)=>{const s=(v-d.v0)*U,O=V((u-W/2)*U,-s*CE,s*SE).addScaledVector(vers,-20);rc.set(O,vers);
    const h=rc.intersectObjects(solides,false)[0];if(h)return h.point;let best=90,z=null;for(const a of axes){const q=Math.hypot(a[0]-u,a[1]-v);if(q<best){best=q;z=a[2]}}
    if(z===null)return V((u-W/2)*U,0,s/SE);const y=Math.max(0,(z*SE-(v-d.v0))/CE);return V((u-W/2)*U,y*U,(v-d.v0+y*CE)/SE*U)};
  const places=[];
  d.pl.forEach(([typ,x0,y0,x1,y1,pos],i)=>{const c=d.cases[i];for(const [u,v,z] of pos){
      let p=pose(u,v-(typ==='f'?4:6));if(d.st&&z!==undefined){const zz=Math.max(z,(p.z/U));p=V((u-d.w/2)*U,Math.max(0,(d.v0+zz*SE-v)/CE)*U,zz*U)}
      const q=typ==='f'&&(y1-y0)>100?.74:1;places.push([c,p,(x1-x0)*U*q,(y1-y0)*U/CE*.95*q,typ])}});
  for(const [c,p,w,h,typ] of places){const g=new T.PlaneGeometry(w,h,1,1),uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,(c[0]+uv.getX(i)*c[2])/1024,1-(c[1]+(1-uv.getY(i))*c[3])/512);
    g.translate(0,h*.42,0);const mat=new T.MeshBasicMaterial({map:plantes,alphaTest:.4,side:T.DoubleSide}),
      om=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:plantes,alphaTest:.4,side:T.DoubleSide});
    for(let i=0;i<3;i++){const m=new T.Mesh(g,mat);m.position.copy(p);m.rotation.y=i*Math.PI/3;m.scale.setScalar(i?.85:1);m.castShadow=true;m.customDepthMaterial=om;m.userData.feuille=r()*6;G.add(m)}}
  /* champignons du bois */
  for(const [u,v,R] of d.champ||[]){const p=pose(u,v),g=new T.Group();
    const cap=new T.Mesh(new T.SphereGeometry(R*U,14,6,0,6.2832,0,Math.PI/2),new T.MeshBasicMaterial({color:srgb([188,122,66])}));cap.scale.y=.55;
    const des=new T.Mesh(new T.CircleGeometry(R*U,14).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:srgb([224,196,150])}));
    const lis=new T.Mesh(new T.SphereGeometry(R*U*.55,10,4,0,6.2832,0,Math.PI/2),new T.MeshBasicMaterial({color:srgb([214,158,96])}));lis.scale.y=.6;lis.position.y=R*U*.38;
    const bord=new T.Mesh(new T.SphereGeometry(R*U*1.09,14,6,0,6.2832,0,Math.PI/2),trait);bord.scale.y=.57;
    const pied=new T.Mesh(new T.CylinderGeometry(R*U*.25,R*U*.3,R*U*.9,7),new T.MeshBasicMaterial({color:srgb([200,170,128])}));pied.position.y=-R*U*.45;
    g.add(cap,des,lis,bord,pied);g.position.copy(p).z+=R*U*.45;g.position.y+=R*U*.35;G.add(g)}
  const feuilles=G.children.filter(m=>m.userData.feuille!==undefined);
  G.userData.vent=(t,f)=>{for(const m of feuilles)m.rotation.z=Math.sin(t*1.7+m.userData.feuille)*.07*f};
  return G;
}

/* plantes d'eau : debout, ton dessin en trois plans croisés ; à plat, ton dessin couché sur l'eau, les fleurs relevées */
function plante(T,k,tex){
  if(D[k].genre!=='plat')return plante3D(T,k,tex);
  const d=D[k],G=new T.Group(),W=d.w*U,H=d.h*U,dessin=tex(k+'_d'),bouge=[];
  const mat=(map,t)=>new T.MeshBasicMaterial({map,alphaTest:.45,side:T.DoubleSide,color:new T.Color(t,t,t)});
  const ombre=map=>new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map,alphaTest:.45,side:T.DoubleSide});
  if(d.genre==='plat'){
    const g=new T.PlaneGeometry(W,H/SE,1,1).rotateX(-Math.PI/2),m=new T.Mesh(g,mat(dessin,1));m.position.y=.06;m.castShadow=true;m.customDepthMaterial=ombre(dessin);G.add(m);
    /* fleurs et boutons : de vrais pétales */
    for(const [x,y,w,h,u,v] of d.fleurs){const bouton=w<40,f=lotus(T,bouton?w*U*.36:w*U*.56,bouton);f.position.set((u-d.w/2)*U,bouton?h*U*.5:.09,(v-d.h/2)*U/SE-(bouton?0:h*U*.25));G.add(f);bouge.push([f,u*.03])}
    if(d.fleurs.length)for(const [u,v] of [[97,112],[189,121]]){const f=lotus(T,13*U,true);f.position.set((u-d.w/2)*U,.08,(v-d.h/2)*U/SE);G.add(f);bouge.push([f,u*.03])}
  }
  G.userData.vent=(t,f)=>{for(const [m,ph] of bouge)m.rotation.z=Math.sin(t*1.6+ph)*.04*f};
  return G;
}
