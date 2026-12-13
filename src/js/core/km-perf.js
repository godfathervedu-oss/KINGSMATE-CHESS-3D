
/* KMPerf 1.0 — device-aware optimisation layer for three.js games. Game-agnostic, nothing here removes content.
   Companion to KMEngine (culling / LOD / texture tiers). Reuse in any three.js project:
     KMPerf.autoTier(software, mobile, cores, memGB)   -> 'vlow'|'low'|'med'|'high'  (GPU-family aware start preset)
     KMPerf.attach({R:renderer, scene, camera, pieces:Object3D, view:Element})      -> enables the runtime passes
     KMPerf.skipFrame(t)                                -> call first in your rAF loop; true = skip this frame (idle throttle)
     KMPerf.setLod(bool) / KMPerf.report()              -> switches + live statistics
   Passes: (0) anti-aliasing pass (strength slider)  (1) GPU-family profile  (2) screen-size LOD for heavy meshes  (3) idle/menu frame throttle on phones
           (4) 'lite' UI mode on weak GPUs (no backdrop blur over a live WebGL canvas).
   URL switches for A/B testing:  ?kmperf=off   ?kmperf=nolod   ?kmperf=noidle   ?kmperf=nolite */
(()=>{"use strict";
const Q=new URLSearchParams(location.search+"&"+location.hash.replace(/^#/,"")),FLAG=Q.get("kmperf")||"";
const KP={version:"1.0",flag:FLAG,off:FLAG==="off",profile:null,o:null,
  stats:{lodMeshes:0,lodTrisSaved:0,lodQueue:0,lodBuilt:0,framesRun:0,framesSkipped:0,idle:false}};
const ORDER=["vlow","low","med","high"],nowMs=()=>performance.now();
/* ---------------- 1. GPU-family profile ---------------- */
function probe(){let r="";try{const c=document.createElement("canvas"),gl=c.getContext("webgl2")||c.getContext("webgl");
  if(gl){const e=gl.getExtension("WEBGL_debug_renderer_info");r=String(e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER));const l=gl.getExtension("WEBGL_lose_context");l&&l.loseContext()}}catch(e){}return r}
function classify(r,ua){
  const mobile=/Android|iPhone|iPad|iPod|Mobi/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua)),n=s=>{const m=r.match(s);return m?+m[1]:0};
  let family="unknown",tier=null,note="";
  if(/swiftshader|llvmpipe|software|softpipe|basic render/i.test(r)){family="software";tier="vlow";note="CPU rasteriser"}
  else if(/xclipse/i.test(r)){family="xclipse";const g=n(/xclipse\s*(\d{3})/i);tier=g>=900?"med":"low";note="Samsung/AMD RDNA (Exynos), immediate-mode: triangle count and overdraw matter"}
  else if(/immortalis/i.test(r)){family="mali";tier="med";note="Arm Immortalis (tile-based)"}
  else if(/mali/i.test(r)){family="mali";const g=n(/-g(\d{2,3})/i);tier=g>=710?"med":"low";note="Arm Mali (tile-based): avoid tiny triangles, overdraw, MSAA"}
  else if(/adreno/i.test(r)){family="adreno";const g=n(/adreno[^\d]*(\d{3})/i);tier=g>=730?"med":"low";note="Qualcomm Adreno"}
  else if(/powervr|img/i.test(r)){family="powervr";tier="low";note="PowerVR (tile-based)"}
  else if(/apple/i.test(r)){family="apple";tier=mobile?"med":"high";note="Apple GPU (tile-based, unified memory)"}
  else if(/nvidia|geforce|rtx|gtx|quadro/i.test(r)){family="nvidia";tier="high";note="NVIDIA"}
  else if(/radeon|amd/i.test(r)){family="amd";tier=/radeon\s*(rx|pro)|\brx\s*\d/i.test(r)?"high":"med";note="AMD"}
  else if(/intel/i.test(r)){family="intel";tier="med";note="Intel integrated"}
  return{renderer:r,family,tier,mobile,note,weak:tier==="vlow"||tier==="low"}}
KP.getProfile=()=>KP.profile||(KP.profile=classify(probe(),navigator.userAgent));
KP.autoTier=function(software,mobile,cores,mem){
  const fallback=software?"vlow":mobile?(cores<=4||mem<=3?"low":"med"):(cores<=4||mem<=4?"med":"high");
  if(KP.off)return fallback;let p;try{p=KP.getProfile()}catch(e){return fallback}
  if(software)return"vlow";if(!p.tier)return fallback;let i=ORDER.indexOf(p.tier);
  if(mobile&&mem<=3)i=Math.min(i,0+(mem<=2?0:1));else if(mobile&&cores<=4)i=Math.min(i,1);
  return ORDER[Math.max(0,i)]};
/* ---------------- 4. lite UI on weak GPUs ---------------- */
function liteUI(){if(KP.off||FLAG==="nolite")return;const p=KP.getProfile();if(!(p.weak&&p.mobile)&&p.family!=="software")return;
  const s=document.createElement("style");s.id="kmperf-lite";s.textContent="*{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}";document.head.append(s);KP.lite=true}
/* ---------------- 3. idle / menu frame throttle (phones only) ---------------- */
const I={last:0,chg:0,inp:0,sig:"",fps:0,n:0};
function sigOf(o){const c=o.camera,u=c.position,q=c.quaternion;let s=u.x+u.y*3+u.z*7+q.x*11+q.y*13+q.z*17+q.w*19;
  o.pieces.traverse(c=>{if(c.isMesh||c.isGroup){const p=c.position;s+=p.x*1.7+p.y*2.3+p.z*3.1+c.rotation.y}});return Math.round(s*1e4)}
["pointerdown","pointermove","pointerup","touchstart","touchmove","keydown","wheel"].forEach(t=>addEventListener(t,()=>{I.inp=nowMs()},{capture:true,passive:true}));
KP.skipFrame=function(t){
  if(KP.off||!KP.o){KP.stats.framesRun++;return false}
  const o=KP.o;if((++I.n&3)===0)lodPass();
  if(!I.fps){KP.stats.framesRun++;return false}
  const s=sigOf(o);if(s!==I.sig){I.sig=s;I.chg=t}
  const active=window.__kmBusy||t-I.chg<800||nowMs()-I.inp<1800;KP.stats.idle=!active;
  if(active){I.last=t;KP.stats.framesRun++;return false}
  if(t-I.last<1000/I.fps-1.5){KP.stats.framesSkipped++;return true}
  I.last=t;KP.stats.framesRun++;return false};
/* ---------------- 2. screen-size LOD for heavy meshes ---------------- */
const L={on:true,list:[],listT:0,q:[],busy:false,map:new WeakMap(),T0:54,T1:26};
const tri=g=>g.index?g.index.count/3:(g.attributes.position?g.attributes.position.count/3:0);
function entry(g){let e=L.map.get(g);if(!e){e={l:[g,null,null]};L.map.set(g,e)}return e}
function pump(){if(L.busy||!L.q.length)return;L.busy=true;setTimeout(()=>{L.busy=false;const j=L.q.shift();KP.stats.lodQueue=L.q.length;
  if(j){let c=null;try{c=window.KMEngine&&KMEngine.cluster(j.g,j.lv===1?64:32,j.lv===1?24:16)}catch(e){}
    j.e.l[j.lv]=(c&&tri(c)<tri(j.g)*.7)?c:false;if(j.e.l[j.lv])KP.stats.lodBuilt++}pump()},45)}
function lodPass(){const o=KP.o;if(!L.on||!o||FLAG==="nolod")return;const t=nowMs();
  if(t-L.listT>800){L.listT=t;const a=[];o.pieces.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.index&&!m.isSkinnedMesh)a.push(m)});L.list=a}
  const cam=o.camera;cam.updateMatrixWorld();const e=cam.matrixWorld.elements,k=o.R.domElement.height/2/Math.tan(cam.fov*Math.PI/360);let saved=0,n=0;
  for(const m of L.list){const src=m.userData.kmSrc||(m.userData.kmSrc=m.geometry);if(tri(src)<2500)continue;
    const en=entry(src);if(!src.boundingSphere)src.computeBoundingSphere();const bs=src.boundingSphere,w=m.matrixWorld.elements;
    const x=w[0]*bs.center.x+w[4]*bs.center.y+w[8]*bs.center.z+w[12],y=w[1]*bs.center.x+w[5]*bs.center.y+w[9]*bs.center.z+w[13],z=w[2]*bs.center.x+w[6]*bs.center.y+w[10]*bs.center.z+w[14];
    const sc=Math.max(Math.hypot(w[0],w[1],w[2]),Math.hypot(w[4],w[5],w[6]),Math.hypot(w[8],w[9],w[10])),d=Math.max(.01,Math.hypot(x-e[12],y-e[13],z-e[14])),px=bs.radius*sc*k/d;
    let cur=m.userData.kmLv||0,want=px>=L.T0?0:px>=L.T1?1:2;
    if(want>cur&&px>(cur===0?L.T0:L.T1)*.88)want=cur;                  /* hysteresis: only go coarser when clearly smaller */
    if(want>0&&en.l[want]===null){en.l[want]=undefined;L.q.push({g:src,e:en,lv:want});KP.stats.lodQueue=L.q.length;pump()}
    let g=en.l[want];if(!g){g=want===2&&en.l[1]?en.l[1]:src;want=g===src?0:g===en.l[1]?1:want}
    if(m.geometry!==g)m.geometry=g;m.userData.kmLv=want;saved+=tri(src)-tri(g);n++}
  KP.stats.lodMeshes=n;KP.stats.lodTrisSaved=Math.round(saved)}
KP.setLod=function(on){L.on=!!on;if(!on&&KP.o)for(const m of L.list){if(m.userData.kmSrc&&m.geometry!==m.userData.kmSrc){m.geometry=m.userData.kmSrc;m.userData.kmLv=0}}};
/* ---------------- 5. anti-aliasing: FXAA-style pass with strength control (works on phones, no MSAA needed) ---------------- */
const FX=`uniform sampler2D t;uniform vec2 px;uniform float sp;uniform float th;varying vec2 vUv;
float lm(vec3 c){return sqrt(max(dot(c,vec3(.299,.587,.114)),0.));}
void main(){vec3 M=texture2D(t,vUv).rgb,NW=texture2D(t,vUv+vec2(-1.,-1.)*px).rgb,NE=texture2D(t,vUv+vec2(1.,-1.)*px).rgb,SW=texture2D(t,vUv+vec2(-1.,1.)*px).rgb,SE=texture2D(t,vUv+vec2(1.,1.)*px).rgb;
float lM=lm(M),a=lm(NW),b=lm(NE),c=lm(SW),d=lm(SE),lo=min(lM,min(min(a,b),min(c,d))),hi=max(lM,max(max(a,b),max(c,d)));
vec2 dir=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float dr=max((a+b+c+d)*.03125,.0078125),rc=1./(min(abs(dir.x),abs(dir.y))+dr);dir=clamp(dir*rc,-8.,8.)*px;
vec3 A=.5*(texture2D(t,vUv+dir*(1./3.-.5)).rgb+texture2D(t,vUv+dir*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(t,vUv+dir*-.5).rgb+texture2D(t,vUv+dir*.5).rgb);
float lB=lm(B);vec3 r=(lB<lo||lB>hi)?A:B;float e=smoothstep(th,th*3.,hi-lo);gl_FragColor=vec4(mix(M,r,e*sp),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
const A={rt:null,w:0,h:0,mat:null,scn:null,cam:null,busy:false,bad:false};
function aaSetup(o){const C=o.ctor;A.mat=new C.SM({uniforms:{t:{value:null},px:{value:new C.V2(1,1)},sp:{value:1},th:{value:.05}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:FX,depthTest:false,depthWrite:false});
  A.scn=new C.Scene();A.cam=new C.Ortho(-1,1,1,-1,0,1);const q=new C.Mesh(new C.Plane(2,2),A.mat);q.frustumCulled=false;A.scn.add(q);A.v=new C.V2()}
function aaRT(o){o.R.getDrawingBufferSize(A.v);const w=Math.max(2,A.v.x|0),h=Math.max(2,A.v.y|0);if(A.rt&&A.w===w&&A.h===h)return A.rt;A.rt&&A.rt.dispose();
  A.rt=new o.ctor.RT(w,h,{type:1016,magFilter:1006,minFilter:1006,depthBuffer:true});A.w=w;A.h=h;return A.rt}
function wrapRender(o){if(!o.ctor||!o.aa)return;const R=o.R,orig=R.render;
  try{if(!(R.extensions.has("EXT_color_buffer_float")||R.extensions.has("EXT_color_buffer_half_float")))A.bad=true}catch(e){A.bad=true}
  R.render=function(sc,cam){const c=o.aa();if(!c||!c.on||A.busy||A.bad||sc!==o.scene||this.getRenderTarget()!==null||(o.isPost&&o.isPost()))return orig.call(this,sc,cam);
    try{if(!A.mat)aaSetup(o);const rt=aaRT(o);A.busy=true;this.setRenderTarget(rt);orig.call(this,sc,cam);if(!rt.samples){let g=this.getContext();g.invalidateFramebuffer(g.FRAMEBUFFER,[g.DEPTH_ATTACHMENT])}this.setRenderTarget(null);
      const u=A.mat.uniforms;u.t.value=rt.texture;u.px.value.set(1/A.w,1/A.h);u.sp.value=.3+.7*Math.min(1,Math.max(0,c.q));orig.call(this,A.scn,A.cam)}
    catch(e){A.bad=true;this.setRenderTarget(null);console.warn("[KMPerf] anti-aliasing disabled",e);orig.call(this,sc,cam)}finally{A.busy=false}}}
KP.aaStatus=()=>({supported:!A.bad,active:!!A.mat});
/* ---------------- wiring ---------------- */
KP.attach=function(o){if(KP.off)return;KP.o=o;try{wrapRender(o)}catch(e){console.warn("[KMPerf] aa wrap",e)}let p;try{p=KP.getProfile()}catch(e){p={mobile:false}}
  I.fps=FLAG==="noidle"?0:(p.family==="software"?20:p.mobile?60:0);liteUI()};
KP.report=()=>({profile:KP.profile,idleFps:I.fps,lod:L.on,lite:!!KP.lite,stats:KP.stats});
window.KMPerf=KP;
})();
