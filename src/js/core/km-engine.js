/* KMEngine 1.0 — renderer-side optimisation layer for three.js scenes.
   Game-agnostic: no chess, room or UI code in here. Reuse it in any three.js project:
     KMEngine.prepare({zones, root})        build culling boxes, tighten per-object bounds
     KMEngine.cullGroups(zones, camera)     frustum-cull whole groups with exact boxes
     KMEngine.frame(scene, camera, view)    screen-size LOD (generated at runtime, shared per geometry)
     KMEngine.setTier(name, level, roots)   texture size + anisotropy + LOD bias per quality tier
   Nothing here removes content: every object stays in the scene, only its cost changes. */
(()=>{"use strict";
const KM={version:"1.0"};
KM.stats={lodMeshes:0,lodTrisSaved:0,groupsCulled:0,groupsTotal:0,texScaled:0,lodBuilt:0};
/* ---------------- frustum maths (no three.js classes needed) ---------------- */
KM.planesOf=function(c){c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();
 const P=c.projectionMatrix.elements,V=c.matrixWorldInverse.elements,m=new Array(16);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=P[k*4+j]*V[i*4+k];m[i*4+j]=s}
 const R=j=>[m[j],m[4+j],m[8+j],m[12+j]],r3=R(3),pl=[];
 for(const a of[R(0),R(1),R(2)])for(const sg of[1,-1]){const p=[r3[0]+sg*a[0],r3[1]+sg*a[1],r3[2]+sg*a[2],r3[3]+sg*a[3]],l=Math.hypot(p[0],p[1],p[2])||1;pl.push([p[0]/l,p[1]/l,p[2]/l,p[3]/l])}
 return pl};
KM.testAABB=function(pl,B){for(const p of pl){const x=p[0]>0?B[3]:B[0],y=p[1]>0?B[4]:B[1],z=p[2]>0?B[5]:B[2];if(p[0]*x+p[1]*y+p[2]*z+p[3]<0)return false}return true};
KM.testSphere=function(pl,x,y,z,r){for(const p of pl)if(p[0]*x+p[1]*y+p[2]*z+p[3]<-r)return false;return true};
/* world-space AABB of an object tree from its geometry bounds (matrices must be current) */
KM.boxOf=function(root){root.updateMatrixWorld(true);const B=[1e9,1e9,1e9,-1e9,-1e9,-1e9];
 root.traverse(o=>{if(!o.isMesh||!o.geometry)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,e=o.matrixWorld.elements;
  for(let i=0;i<8;i++){const x=i&1?b.max.x:b.min.x,y=i&2?b.max.y:b.min.y,z=i&4?b.max.z:b.min.z;
   const X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14];
   if(X<B[0])B[0]=X;if(Y<B[1])B[1]=Y;if(Z<B[2])B[2]=Z;if(X>B[3])B[3]=X;if(Y>B[4])B[4]=Y;if(Z>B[5])B[5]=Z}});
 return B};
KM.prepare=function(o){o=o||{};
 if(o.zones)for(const k in o.zones){const z=o.zones[k];z.userData.kmBox=KM.boxOf(z)}
 if(o.root)o.root.traverse(m=>{if(!m.isMesh||!m.geometry)return;if(m.frustumCulled===false&&!m.userData.kmKeep)m.frustumCulled=true;if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere()})};
/* whole-group culling with exact boxes; returns true when it handled the groups */
KM.cullGroups=function(groups,cam){let any=false,n=0,t=0;const pl=KM.planesOf(cam);
 for(const k in groups){const z=groups[k],B=z.userData.kmBox;if(!B)continue;any=true;t++;const v=KM.testAABB(pl,B);z.visible=v;if(!v)n++}
 KM.stats.groupsCulled=n;KM.stats.groupsTotal=t;return any};
/* ---------------- runtime LOD: vertex-clustering decimation, shared per source geometry ---------------- */
const rootOf=new WeakMap(),lodCache=new WeakMap(),state=new WeakMap();
const triCount=g=>g.index?g.index.count/3:(g.attributes.position?g.attributes.position.count/3:0);
KM.cluster=function(geo,res,uvq){const pos=geo.attributes.position,nor=geo.attributes.normal,uv=geo.attributes.uv,idx=geo.index;
 if(!idx||!pos||pos.itemSize!==3||!idx.constructor)return null;
 if(geo.attributes.color||geo.attributes.skinIndex||geo.attributes.skinWeight)return null;
 if(geo.morphAttributes&&Object.keys(geo.morphAttributes).length)return null;
 if(!geo.boundingBox)geo.computeBoundingBox();const bb=geo.boundingBox;
 const cell=Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z)/res;if(!(cell>0))return null;
 const n=pos.count,map=new Map(),remap=new Uint32Array(n),P=[],N=[],U=[],C=[];let m=0;uvq=uvq||48;
 for(let i=0;i<n;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
  let key=Math.floor((x-bb.min.x)/cell)+","+Math.floor((y-bb.min.y)/cell)+","+Math.floor((z-bb.min.z)/cell);
  if(uv)key+=","+Math.floor(uv.getX(i)*uvq)+","+Math.floor(uv.getY(i)*uvq);
  let j=map.get(key);if(j===undefined){j=m++;map.set(key,j);P.push(0,0,0);N.push(0,0,0);U.push(0,0);C.push(0)}
  remap[i]=j;P[j*3]+=x;P[j*3+1]+=y;P[j*3+2]+=z;if(nor){N[j*3]+=nor.getX(i);N[j*3+1]+=nor.getY(i);N[j*3+2]+=nor.getZ(i)}if(uv){U[j*2]+=uv.getX(i);U[j*2+1]+=uv.getY(i)}C[j]++}
 const fp=new Float32Array(m*3),fn=nor?new Float32Array(m*3):null,fu=uv?new Float32Array(m*2):null;
 for(let j=0;j<m;j++){const c=C[j];fp[j*3]=P[j*3]/c;fp[j*3+1]=P[j*3+1]/c;fp[j*3+2]=P[j*3+2]/c;
  if(fn){const a=N[j*3],b=N[j*3+1],d=N[j*3+2],l=Math.hypot(a,b,d)||1;fn[j*3]=a/l;fn[j*3+1]=b/l;fn[j*3+2]=d/l}
  if(fu){fu[j*2]=U[j*2]/c;fu[j*2+1]=U[j*2+1]/c}}
 const tri=[];for(let t=0;t<idx.count;t+=3){const a=remap[idx.getX(t)],b=remap[idx.getX(t+1)],c=remap[idx.getX(t+2)];if(a!==b&&b!==c&&a!==c)tri.push(a,b,c)}
 if(tri.length<30)return null;
 const A=idx.constructor,g=new geo.constructor();
 g.setAttribute("position",new A(fp,3));if(fn)g.setAttribute("normal",new A(fn,3));if(fu)g.setAttribute("uv",new A(fu,2));
 g.setIndex(new A(m>65535?new Uint32Array(tri):new Uint16Array(tri),1));g.computeBoundingSphere();g.computeBoundingBox();return g};
function lodsFor(geo){let L=lodCache.get(geo);if(L!==undefined)return L;L=null;
 try{if(triCount(geo)>=1500){const a=KM.cluster(geo,32,12),b=KM.cluster(geo,16,8);
  if(a&&b&&triCount(a)<triCount(geo)*.85){L=[geo,a,b];rootOf.set(a,geo);rootOf.set(b,geo);KM.stats.lodBuilt++}}}catch(e){L=null;console.warn("KMEngine LOD skipped",e)}
 lodCache.set(geo,L);return L}
let list=[],listT=-1e9,fr=0;
KM.frame=function(scene,cam,viewH,bias){const now=performance.now();bias=bias||1;
 if(now-listT>1500){listT=now;const a=[];scene.traverse(m=>{if(m.isMesh&&!m.isSkinnedMesh&&m.geometry&&m.geometry.index&&!m.userData.kmNoLOD&&!(window.__kmNoLod&&window.__kmNoLod(m))&&triCount(m.geometry)>=1500)a.push(m)});list=a}
 if(++fr%4)return;
 const e=cam.matrixWorld.elements,cx=e[12],cy=e[13],cz=e[14],k=viewH/2/Math.tan(cam.fov*Math.PI/360),T1=75*bias,T2=26*bias;
 let nm=0,saved=0;
 for(const m of list){const root=rootOf.get(m.geometry)||m.geometry,L=lodsFor(root);if(!L)continue;nm++;
  let s=state.get(m);if(!s){s={lv:L.indexOf(m.geometry)<0?0:L.indexOf(m.geometry)};state.set(m,s)}
  const g0=L[0];if(!g0.boundingSphere)g0.computeBoundingSphere();const bs=g0.boundingSphere,w=m.matrixWorld.elements;
  const x=w[0]*bs.center.x+w[4]*bs.center.y+w[8]*bs.center.z+w[12],y=w[1]*bs.center.x+w[5]*bs.center.y+w[9]*bs.center.z+w[13],z=w[2]*bs.center.x+w[6]*bs.center.y+w[10]*bs.center.z+w[14];
  const sc=Math.max(Math.hypot(w[0],w[1],w[2]),Math.hypot(w[4],w[5],w[6]),Math.hypot(w[8],w[9],w[10])),d=Math.max(.01,Math.hypot(x-cx,y-cy,z-cz)),px=bs.radius*sc*k/d;
  let want=px>T1?0:px>T2?1:2,cur=s.lv;
  if(want<cur){const thr=want===0?T1:T2;if(px<thr*1.12)want=cur}
  if(want!==cur){s.lv=want;m.geometry=L[want]}
  saved+=triCount(g0)-triCount(m.geometry)}
 KM.stats.lodMeshes=nm;KM.stats.lodTrisSaved=Math.round(saved)};
/* ---------------- texture tiers (size + anisotropy), restorable ---------------- */
/* v21: LOD bias is ONE constant for every preset (optimisation layer). tex/aniso below are GRAPHICS settings (visible), selected by preset name. */
const LODB=1.0;const TIERS={vlow:{tex:.5,aniso:1,lod:LODB},low:{tex:.65,aniso:2,lod:LODB},med:{tex:.8,aniso:4,lod:LODB},high:{tex:1,aniso:6,lod:LODB},ultra:{tex:1,aniso:8,lod:LODB}};
KM.tiers=TIERS;KM.bias=1;let origImg=new WeakMap(),curTier=null,retry=0;
const MAPS=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","bumpMap","lightMap"];
function applyTex(roots,tier){const seen=new Set();let n=0,pending=0;
 const each=o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)if(m)for(const k of MAPS){const t=m[k];if(t&&!seen.has(t)){seen.add(t);
  const img=t.image;if(!img)continue;const w=img.width||img.naturalWidth||0,h=img.height||img.naturalHeight||0;if(!w||!h||img.complete===false){pending++;continue}
  let o0=origImg.get(t);if(!o0){o0=img;origImg.set(t,img)}
  const ow=o0.width||o0.naturalWidth,oh=o0.height||o0.naturalHeight;
  const tw=Math.max(8,Math.round(ow*tier.tex)),th=Math.max(8,Math.round(oh*tier.tex));
  let change=false;
  if(tier.tex<1&&Math.max(ow,oh)>1024){if(img===o0||(img.width!==tw)){const c=document.createElement("canvas");c.width=tw;c.height=th;c.getContext("2d").drawImage(o0,0,0,tw,th);t.dispose();t.image=c;change=true;n++}}
  else if(img!==o0){t.dispose();t.image=o0;change=true}
  if(t.anisotropy!==tier.aniso){t.anisotropy=tier.aniso;change=true}
  if(change)t.needsUpdate=true}}};
 roots.forEach(r=>r.traverse(each));KM.stats.texScaled=n;return pending}
KM.setTier=function(name,level,roots){const key=TIERS[name]?name:["low","med","high","ultra"][Math.max(0,Math.min(3,level|0))];const tier=TIERS[key];KM.bias=tier.lod;
 const sig=key+"|"+roots.length;if(curTier===sig&&!retry)return;curTier=sig;
 const run=()=>{const p=applyTex(roots,tier);if(p&&retry<8){retry++;setTimeout(run,1200)}else retry=0};retry=0;run()};
window.KMEngine=KM;
})();
