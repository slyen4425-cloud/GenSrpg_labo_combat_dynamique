/* Buissons et fleurs : la place et la couleur de chaque feuille viennent du dessin ; les fleurs en sont découpées. */
import D from './donnees.js';
export const LOT=D;
const U=1/220;
export function buildLot(T,k,tex){
  const d=D[k],G=new T.Group(),o=new T.Object3D(),C=new T.Color(),V=()=>new T.Vector3();
  let graine=[...k].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);
  const r=()=>(graine=(graine*1664525+1013904223)>>>0)/4294967296;
  const couleur=(p,l)=>C.setRGB(p[3]/255*l,p[4]/255*l,p[5]/255*l,T.SRGBColorSpace);
  const profondeur=p=>{const R=Math.max(p[2],Math.abs(p[0])+8);return Math.sqrt(R*R-p[0]*p[0])*(d.type==='buisson'?.85:.7)};
  const herbe=d.type==='herbe',planche=tex(k+'_b'),pos=[],col=[];
  const rayon=(x,hw)=>Math.max(hw,Math.abs(x)+14)*.92;
  if(d.type==='buisson'){
    /* bouquets de ton dessin : un tour complet en trois, celui de face reprend exactement ta peinture */
    const cellules={};
    const bouquet=(n,miroir,t)=>{const c=cellules[n+'_'+miroir+'_'+t]||=(()=>{const m=planche.clone();m.repeat.set((miroir?-1:1)/8,1/8);m.offset.set(((n%8)+(miroir?1:0))/8,1-(Math.floor(n/8)+1)/8);m.needsUpdate=true;
        const g=t<1?new T.Color(t,t,t):new T.Color(1,1,1);return new T.SpriteMaterial({map:m,color:g,alphaTest:.5})})();return new T.Sprite(c)};
    for(const [n,x,y,hw,T0] of d.bouquets){const R=rayon(x,hw),a0=Math.asin(Math.max(-1,Math.min(1,x/R)));
      [0,2.094,4.189].forEach((da,i)=>{const a=a0+da,s=bouquet(n,i===1,i?.9:1);
        s.position.set(Math.sin(a)*R*U,y*U,Math.cos(a)*R*.85*U);s.scale.setScalar(T0*U*(i?1.06:1));G.add(s)});
      if(n%2===0){const s=bouquet(n,true,.62);s.position.set(x*.35*U,y*.95*U,(r()-.5)*R*.6*U);s.scale.setScalar(T0*U*1.15);G.add(s)}}
  }else{
    /* pied de la plante : ton dessin placé en volume, en plans croisés */
    const h=d.bouquets[0][4],plans=herbe||d.type==='volume'?4:3,mc=new T.MeshBasicMaterial({map:planche,alphaTest:.45,side:T.DoubleSide});
    for(let i=0;i<plans;i++){const m=new T.Mesh(new T.PlaneGeometry(d.w*U,h*U),mc);m.position.y=h*U/2;m.rotation.y=i*Math.PI/plans;
      m.castShadow=true;m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:planche,alphaTest:.45});G.add(m)}}
  const brin=(a,b,c,larg,p,l)=>{const q=t=>[0,1,2].map(i=>(1-t)*(1-t)*a[i]+2*(1-t)*t*b[i]+t*t*c[i]);
    let X=-(c[2]-a[2]),Z=c[0]-a[0];const n=Math.hypot(X,Z);if(n<1e-3){X=1;Z=0}else{X/=n;Z/=n}
    for(let i=0;i<8;i++){const t=i/8,u=(i+1)/8,P=q(t),Q=q(u),w=larg*(1-t*.4),v=larg*(1-u*.4);
      const A=[P[0]-X*w,P[1],P[2]-Z*w],B=[P[0]+X*w,P[1],P[2]+Z*w],E=[Q[0]+X*v,Q[1],Q[2]+Z*v],H=[Q[0]-X*v,Q[1],Q[2]-Z*v];
      for(const [s,h,c2] of [[A,t,.8],[B,t,1.15],[E,u,1.15],[A,t,.8],[E,u,1.15],[H,u,.8]]){pos.push(s[0]*U,s[1]*U,s[2]*U);couleur(p,l*(.8+.3*h)*c2);col.push(C.r,C.g,C.b)}}};
  /* fleurs et tiges */
  const atlas=tex(k),vert=[0,0,0,86,128,34];
  const fleur=(f,x,y,z)=>{const [ax,ay,w,h]=f,t=atlas.clone();t.repeat.set(w/1024,h/1024);t.offset.set(ax/1024,1-(ay+h)/1024);t.needsUpdate=true;
    const s=new T.Sprite(new T.SpriteMaterial({map:t,alphaTest:.35}));s.scale.set(w*U,h*U,1);s.position.set(x*U,y*U,z*U);G.add(s)};
  /* corolle en volume : une coupe peinte avec ta fleur, tournée une fois pour toutes, avec son dos */
  const corolle=(f,P,n)=>{const [ax,ay,w,h]=f,g=new T.PlaneGeometry(w*U,h*U,8,8),gp=g.attributes.position,uv=g.attributes.uv,creux=Math.min(w,h)*.42*U;
    for(let i=0;i<gp.count;i++){const u=gp.getX(i)/(w*U/2),v=gp.getY(i)/(h*U/2);gp.setZ(i,creux*(Math.min(1.4,u*u+v*v)-.6));
      uv.setXY(i,(ax+uv.getX(i)*w)/1024,1-(ay+h-uv.getY(i)*h)/1024)}
    for(const [cote,t] of [[T.FrontSide,1],[T.BackSide,.66]]){const m=new T.Mesh(g,new T.MeshBasicMaterial({map:atlas,alphaTest:.4,side:cote,color:new T.Color(t,t,t)}));
      m.position.copy(P);m.lookAt(P.clone().add(n));m.castShadow=cote===T.FrontSide;m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:atlas,alphaTest:.4,side:T.DoubleSide});G.add(m)}};
  /* cloches, épis et pompons sont ronds : ta fleur sur trois faces croisées, fixes comme les corolles */
  const rond=(f,P,a0)=>{const [ax,ay,w,h]=f,g=new T.PlaneGeometry(w*U,h*U),uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,(ax+uv.getX(i)*w)/1024,1-(ay+h-uv.getY(i)*h)/1024);
    const mat=new T.MeshBasicMaterial({map:atlas,alphaTest:.4,side:T.DoubleSide}),ombre=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:atlas,alphaTest:.4,side:T.DoubleSide});
    for(let i=0;i<3;i++){const m=new T.Mesh(g,mat);m.position.copy(P);m.rotation.y=a0+i*Math.PI/3;m.castShadow=true;m.customDepthMaterial=ombre;G.add(m)}};
  const ronde=['flower_bluebell','flower_lily_valley','flower_lavender','flower_clover','flower_white_cluster','purple_spikes'].includes(k);
  d.fleurs.forEach((f,i)=>{const [,,w,h,x,y]=f;
    if(d.type==='tige'){
      /* chaque fleur a sa tige, depuis le pied ; la profondeur les répartit autour du centre */
      const z=((i*0.618)%1-.5)*d.w*.46,P=new T.Vector3(x*U,y*U,z*U),n=new T.Vector3(x/d.w*1.3,.55,.75+z/d.w).normalize();
      const creux=ronde?0:Math.min(w,h)*.3,fin=ronde?[x,y-h*.3,z]:[x-n.x*creux,y-n.y*creux,z-n.z*creux];
      brin([x*.08+(r()-.5)*14,0,z*.12],[x*.25,fin[1]*.78,z*.4],fin,5,vert,1);
      brin([x*.08+(r()-.5)*14,0,z*.12],[x*.25+2,fin[1]*.78,z*.4+4],fin,3.5,vert,.78);
      if(ronde)rond(f,P,.25+i*.37);else corolle(f,P,n)}
    else{const R=Math.max(d.w*.5*Math.sqrt(Math.max(.15,1-Math.pow(y/d.h*1.25-.5,2))),Math.abs(x)+14),z=Math.sqrt(R*R-x*x)*.85+22;
      fleur(f,x,y,z);
      if(!herbe)for(const a of [2.2,4.1])fleur(f,x*Math.cos(a)+z*Math.sin(a),y*(.9+.2*r()),-x*Math.sin(a)+z*Math.cos(a));
      else fleur(f,-x,y,-z*.5)}});
  if(pos.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
    const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));m.castShadow=d.type!=='tige';G.add(m)}
  /* pied : mousse et cailloux */
  const R=d.w*(d.type==='tige'?.24:.4)*U,sol=new T.Mesh(new T.CircleGeometry(R,28).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x55702a}));
  const sp=sol.geometry.attributes.position;for(let i=1;i<sp.count;i++){const e=.86+.28*r();sp.setX(i,sp.getX(i)*e);sp.setZ(i,sp.getZ(i)*e)}
  sol.position.y=.012;G.add(sol);
  const touffes=Math.round(d.w/7),mt=new T.InstancedMesh(new T.ConeGeometry(.016,.09,4),new T.MeshBasicMaterial(),touffes);
  for(let i=0;i<touffes;i++){const a=r()*6.2832,q=R*(.35+.75*r());o.position.set(Math.cos(a)*q,.035,Math.sin(a)*q);o.rotation.set((r()-.5)*.8,0,(r()-.5)*.8);o.scale.setScalar(.6+r());o.updateMatrix();mt.setMatrixAt(i,o.matrix);
    mt.setColorAt(i,C.setHex([0x6b8e28,0x87a832,0x4f7320][i%3]))}
  G.add(mt);
  const pierre=new T.MeshLambertMaterial({color:0x9a8c72,flatShading:true});
  for(let i=0;i<d.pierres;i++){const a=.5+i*1.9+r()*.4,m=new T.Mesh(new T.DodecahedronGeometry((9+r()*9)*U),pierre);
    m.position.set(Math.cos(a)*R*.85,.03,Math.abs(Math.sin(a))*R*.85*(i%3===2?-1:1));m.scale.y=.6;m.castShadow=true;G.add(m)}
  return G;
}
