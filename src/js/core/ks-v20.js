/* King’s Mate v20 offline — developer tools (password gated). Additive layer; no game rules touched. */
(()=>{"use strict";
const KS_DEV_HASH="a39d71874d0c80634328e91e1f54ef16a30f649cc88bd38ad2ed80028585906c";
function sha256(a){a=unescape(encodeURIComponent(a));function rr(v,n){return(v>>>n)|(v<<(32-n))}var mp=Math.pow,mw=mp(2,32),i,j,res="",w=[],bl=a.length*8,h=[],k=[],pc=0,ic={};for(var c=2;pc<64;c++){if(!ic[c]){for(i=0;i<313;i+=c)ic[i]=c;h[pc]=(mp(c,.5)*mw)|0;k[pc++]=(mp(c,1/3)*mw)|0}}a+="\x80";while(a.length%64-56)a+="\x00";for(i=0;i<a.length;i++){j=a.charCodeAt(i);w[i>>2]|=j<<((3-i)%4)*8}w[w.length]=(bl/mw)|0;w[w.length]=bl;for(j=0;j<w.length;){var x=w.slice(j,j+=16),oh=h;h=h.slice(0,8);for(i=0;i<64;i++){var w15=x[i-15],w2=x[i-2],A=h[0],E=h[4],t1=h[7]+(rr(E,6)^rr(E,11)^rr(E,25))+((E&h[5])^(~E&h[6]))+k[i]+(x[i]=i<16?x[i]:(x[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+x[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10))|0)),t2=(rr(A,2)^rr(A,13)^rr(A,22))+((A&h[1])^(A&h[2])^(h[1]&h[2]));h=[(t1+t2)|0].concat(h);h[4]=(h[4]+t1)|0}for(i=0;i<8;i++)h[i]=(h[i]+oh[i])|0}for(i=0;i<8;i++)for(j=3;j+1;j--){var b=(h[i]>>(j*8))&255;res+=(b<16?0:"")+b.toString(16)}return res}
let DEVEN=false;try{DEVEN=localStorage.getItem("ksdev")==="1"}catch(e){}
let AUTH=DEVEN,fails=0,lockUntil=0;
Object.defineProperty(window,"__devAuth",{get:()=>AUTH,set(){},configurable:false});
const E=(t,p,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;(p||document.body).appendChild(e);return e};
const css=E("style",document.head);
css.textContent="#dvb{display:none!important}#ks-m{position:fixed;inset:0;z-index:100000;background:#000c;display:flex;align-items:center;justify-content:center}#ks-m .bx{background:#14100a;border:1px solid #7a6330;border-radius:14px;padding:20px;width:min(340px,88vw);color:#e8d9b0;font:14px system-ui,sans-serif}#ks-m h3{margin:0 0 4px;font:600 20px Georgia,serif}#ks-m p{margin:0 0 6px;opacity:.85}#ks-m input{width:100%;box-sizing:border-box;padding:11px;margin:8px 0;border-radius:10px;border:1px solid #7a6330;background:#0d0905;color:#f6e2a4;font-size:16px}#ks-m .er{color:#f08a7a;min-height:18px}.ksb{padding:8px 12px;margin:2px;border-radius:10px;border:1px solid #7a6330;background:#2a1f0e;color:#f6e2a4;font:600 12px system-ui,sans-serif;cursor:pointer}.ksb.on{background:#6b4f1c}"
+"#ks-db{position:fixed;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 28px);z-index:9000;height:38px;padding:0 16px;border-radius:19px;border:1px solid #9a7a35;background:#14100acc;color:#f6e2a4;font:700 11px system-ui,sans-serif;letter-spacing:.14em;display:none}"
+"#ks-p{position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 34px);z-index:99999;width:min(232px,60vw);max-height:42vh;overflow:auto;background:#0b0805dd;border:1px solid #7a6330;border-radius:12px;padding:8px 10px;color:#dccfae;font:12px/1.4 system-ui,sans-serif}"
+"#ks-p .hd{display:flex;align-items:center;gap:6px;margin-bottom:4px}#ks-p .hd b{flex:1;letter-spacing:.14em;color:#f6e2a4}#ks-p h4{margin:8px 0 3px;font:700 10px system-ui,sans-serif;letter-spacing:.14em;color:#b99a52;text-transform:uppercase}"
+"#ks-p .r{display:flex;align-items:center;gap:4px;margin:2px 0}#ks-p .r b{width:14px;color:#f6e2a4}#ks-p .r input[type=number]{flex:1;min-width:0;padding:5px;border-radius:7px;border:1px solid #5b4a22;background:#0d0905;color:#f6e2a4;font:12px ui-monospace,monospace;text-align:center}#ks-p .r .ksb{padding:6px 11px;margin:0;font-size:14px}#ks-p label.l{display:flex;align-items:center;gap:6px;margin:3px 0}#ks-p input[type=range]{flex:1;min-width:0}#ks-p pre{margin:4px 0 0;white-space:pre-wrap;font:11px/1.35 ui-monospace,monospace;color:#cbbd9a}"
+"#ks-hud{position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 6px);z-index:99997;pointer-events:none;background:#000b;border:1px solid #5b4a22;border-radius:8px;padding:3px 8px;color:#cbe9b0;font:10px/1.35 ui-monospace,monospace;white-space:pre;display:none}"
+"#ks-oc{position:fixed;z-index:99998;border:2px solid #c9a85c;border-radius:6px;box-sizing:border-box;touch-action:none;cursor:grab;display:none}";
/* ---------- password gate ---------- */
function openGate(done){if(document.getElementById("ks-m"))return;const m=E("div");m.id="ks-m";const c=E("div",m,"bx");E("h3",c,"","Developer access");E("p",c,"","Enter the developer password to continue.");
const inp=E("input",c);inp.type="password";inp.autocomplete="off";inp.setAttribute("aria-label","Developer password");const err=E("p",c,"er","");const ok=E("button",c,"ksb","Unlock"),no=E("button",c,"ksb","Cancel");
if(!KS_DEV_HASH){err.textContent="Developer access is not configured in this build.";inp.disabled=ok.disabled=true}
const go=()=>{const now=Date.now();if(now<lockUntil){err.textContent="Too many attempts. Wait "+Math.ceil((lockUntil-now)/1e3)+"s.";return}
if(sha256(inp.value)===KS_DEV_HASH){AUTH=true;fails=0;m.remove();done&&done()}else{fails++;inp.value="";err.textContent="Incorrect password.";if(fails>=5){lockUntil=Date.now()+3e4;fails=0}}};
ok.onclick=go;no.onclick=()=>m.remove();inp.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Enter")go();if(e.key==="Escape")m.remove()});setTimeout(()=>inp.focus(),50)}
/* ---------- helpers ---------- */
const dv=()=>window.__dv;const ovEl=()=>document.getElementById("ov");
const inGame=()=>{const o=ovEl();return !!o&&o.classList.contains("hid")};
const S={on:0,obs:0,ghost:1,ovl:1,sz:.55,az:.9,el:.5,dist:24,frame:0,every:3,dt:[],last:performance.now(),calls:0,tris:0,rt:null,rtW:0,rtH:0,quad:null,qsc:null,qcam:null,oc:null,boxes:null,scn:null,lastScn:0,vis:null,init:null,info:null};
let P,pre,db,oc2,hud,axI={},fovR,spdR,lookC;
/* ---------- Settings -> Developer (password) controls whether the in-game DEV button exists ---------- */
function setDev(v){DEVEN=v;AUTH=v;try{localStorage.setItem("ksdev",v?"1":"0")}catch(e){}if(!v&&dv()&&dv().on)devExit();syncBtn()}
function injectSettings(){const h=[...document.querySelectorAll("h2")].find(e=>e.textContent.trim()==="Settings");if(!h||document.getElementById("ks-devrow"))return;
const box=h.parentElement,row=E("div",box);row.id="ks-devrow";row.style.cssText="margin-left:auto;flex:0 0 auto";
const lab=E("div",row,"","Developer");lab.style.cssText="font:700 10px system-ui,sans-serif;letter-spacing:.14em;color:#b99a52;text-transform:uppercase;margin-bottom:4px";
const b=E("button",row,"ksb",DEVEN?"Dev tools: ON":"Developer…");
b.onclick=()=>{if(DEVEN){setDev(false);b.textContent="Developer…"}else openGate(()=>{setDev(true);b.textContent="Dev tools: ON"})}}
/* ---------- in-game DEV button ---------- */
function syncBtn(){if(!db)return;const g=inGame();db.style.display=g&&DEVEN?"block":"none";db.textContent=dv()&&dv().on?"DEV ●":"DEV";if((!g||!DEVEN)&&dv()&&dv().on)devExit()}
function setup(){db=E("button",null,"","DEV");db.id="ks-db";db.setAttribute("aria-label","Developer tools");
db.onclick=()=>{if(!DEVEN)return;if(!dv()||!dv().on)devEnter();else P&&P.style.display==="block"?closePanel():showPanel()};
const cardEl=document.getElementById("card");new MutationObserver(injectSettings).observe(cardEl||document.body,{childList:true});injectSettings();
hud=E("div");hud.id="ks-hud";if(navigator.getBattery)navigator.getBattery().then(b=>{S.bat=b}).catch(()=>{});
document.addEventListener("pointerdown",e=>{if(P&&P.style.display==="block"&&!P.contains(e.target)&&e.target!==db&&!(oc2&&oc2.contains(e.target)))closePanel()},true);
const o=ovEl();if(o)new MutationObserver(syncBtn).observe(o,{attributes:true,attributeFilter:["class"]});syncBtn();
oc2=E("canvas");oc2.id="ks-oc";
const ptr=new Map();let pd=0;
oc2.addEventListener("pointerdown",e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);oc2.setPointerCapture(e.pointerId);e.preventDefault();if(ptr.size===2){const q=[...ptr.values()];pd=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])}});
oc2.addEventListener("pointermove",e=>{const p=ptr.get(e.pointerId);if(!p)return;
if(ptr.size>=2){ptr.set(e.pointerId,[e.clientX,e.clientY]);const q=[...ptr.values()],d=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);if(pd>0&&d>0)S.dist=Math.max(6,Math.min(80,S.dist*pd/d));pd=d;return}
S.az-=(e.clientX-p[0])*.01;S.el=Math.max(.08,Math.min(1.5,S.el+(e.clientY-p[1])*.008));p[0]=e.clientX;p[1]=e.clientY});
const up=e=>{ptr.delete(e.pointerId);pd=0};oc2.addEventListener("pointerup",up);oc2.addEventListener("pointercancel",up);
oc2.addEventListener("wheel",e=>{e.preventDefault();S.dist=Math.max(6,Math.min(80,S.dist*(e.deltaY>0?1.1:.9)));S.force=1},{passive:false});
addEventListener("keydown",e=>{if(e.shiftKey&&e.code==="F2"&&AUTH){e.preventDefault();P&&P.style.display!=="none"?devExit():devEnter()}},true)}
/* ---------- enter / exit ---------- */
function devEnter(){const d=dv();if(!d||!window.__devMode){alert("Developer tools are not ready yet. Start a game first.");return}
window.__devMode(1);if(!d.on)return;S.init={x:d.v.x,y:d.v.y,z:d.v.z,yaw:d.y,pitch:d.p};window.__dvFov=null;window.__dvSpeed=1;showPanel();syncBtn()}
function closePanel(){if(P)P.style.display="none"}
function devExit(){const d=dv();if(d&&d.on&&window.__devMode)window.__devMode(0);S.obs=0;S.on=0;S.ghost=1;window.__dvFov=null;obsShow(0);if(P)P.style.display="none";if(hud)hud.style.display="none";if(S.info)S.info.autoReset=true;syncBtn()}
/* ---------- panel ---------- */
function hold(b,fn){let t=null,iv=null;const stop=()=>{clearTimeout(t);clearInterval(iv)};b.addEventListener("pointerdown",e=>{e.preventDefault();fn();t=setTimeout(()=>{iv=setInterval(fn,70)},320)});["pointerup","pointercancel","pointerleave"].forEach(n=>b.addEventListener(n,stop))}
function showPanel(){S.on=1;hud.style.display="block";if(P){P.style.display="block";return}
P=E("div");P.id="ks-p";const hd=E("div",P,"hd");E("b",hd,"","DEV");const cl=E("button",hd,"ksb","Exit dev");cl.onclick=devExit;
E("h4",P,"","Free camera");
for(const k of["x","y","z"]){const r=E("div",P,"r");E("b",r,"",k.toUpperCase());const m=E("button",r,"ksb","−"),i=E("input",r),p=E("button",r,"ksb","+");i.type="number";i.step=".5";i.inputMode="decimal";axI[k]=i;
hold(m,()=>{dv()&&dv().on&&(dv().v[k]-=.5)});hold(p,()=>{dv()&&dv().on&&(dv().v[k]+=.5)});
i.addEventListener("keydown",e=>e.stopPropagation());i.addEventListener("change",()=>{const n=parseFloat(i.value);dv()&&isFinite(n)&&(dv().v[k]=n)})}
let l=E("label",P,"l");E("span",l,"","FOV");fovR=E("input",l);fovR.type="range";fovR.min=30;fovR.max=110;fovR.step=1;fovR.value=50;fovR.oninput=()=>{window.__dvFov=+fovR.value};
l=E("label",P,"l");E("span",l,"","Speed");spdR=E("input",l);spdR.type="range";spdR.min=.25;spdR.max=4;spdR.step=.25;spdR.value=1;spdR.oninput=()=>{window.__dvSpeed=+spdR.value};
l=E("label",P,"l");lookC=E("input",l);lookC.type="checkbox";lookC.checked=true;E("span",l,"","Drag on screen looks around (untick to play moves)");
lookC.onchange=()=>{const c=document.getElementById("dvc");if(c)c.style.pointerEvents=lookC.checked?"":"none"};
const rs=E("button",P,"ksb","Reset camera");rs.onclick=()=>{const d=dv(),i=S.init;if(d&&i){d.v.set(i.x,i.y,i.z);d.y=i.yaw;d.p=i.pitch;window.__dvFov=null;fovR.value=50}};
E("h4",P,"","Observer camera");
const ob=E("button",P,"ksb","Observer: OFF");ob.onclick=()=>{S.obs=S.obs?0:1;ob.textContent="Observer: "+(S.obs?"ON":"OFF");ob.classList.toggle("on",!!S.obs);S.force=1;if(!S.obs)obsShow(0)};
const sz=E("div",P,"r");[["S",.4],["M",.55],["L",.78]].forEach(([t,v])=>{const b=E("button",sz,"ksb",t);b.style.fontSize="12px";b.onclick=()=>{S.sz=v;S.force=1}});
const zm=E("button",sz,"ksb","−");zm.style.fontSize="14px";hold(zm,()=>{S.dist=Math.min(80,S.dist*1.08);S.force=1});const zp=E("button",sz,"ksb","+");zp.style.fontSize="14px";hold(zp,()=>{S.dist=Math.max(6,S.dist*.92);S.force=1});
l=E("label",P,"l");let c1=E("input",l);c1.type="checkbox";c1.checked=true;E("span",l,"","Show frustum + zone boxes");c1.onchange=()=>{S.ovl=c1.checked?1:0;S.force=1};
l=E("label",P,"l");let c2=E("input",l);c2.type="checkbox";c2.checked=true;E("span",l,"","Show not-drawn parts as red ghost");c2.onchange=()=>{S.ghost=c2.checked?1:0;S.force=1};
E("div",P,"","").style.cssText="opacity:.6;margin-top:3px";P.lastChild.textContent="Drag the small view to orbit, ± to zoom. Tap anywhere outside this menu to close it. Green box = zone drawn, red = zone culled. Red ghost = not drawn by the main camera.";
E("h4",P,"","Stats");pre=E("pre",P);
setInterval(refresh,250)}
function obsShow(v){if(oc2)oc2.style.display=v?"block":"none";if(!v&&S.rt){S.rt.dispose();S.rt=null;S.rtW=0}}
const f1=(v,n)=>v==null||!isFinite(v)?"n/a":v.toFixed(n);
function refresh(){const d=dv();if(!S.on)return;if(!d||!d.on){devExit();return}
const a=S.dt;let fps="--",ms="--",worst="--";if(a.length){let t=0,mx=0;for(const v of a){t+=v;if(v>mx)mx=v}const avg=t/a.length;fps=f1(1e3/avg,0);ms=f1(avg,1);worst=f1(1e3/mx,0)}
let dr=0,zt=0;if(S.Z)for(const k in S.Z){zt++;if(S.Z[k].visible)dr++}
const bat=S.bat?Math.round(S.bat.level*100)+"%"+(S.bat.charging?"+":""):"n/a";
const tri=S.tris>1e4?(S.tris/1e3).toFixed(0)+"k":S.tris;
const ke=window.KMEngine?KMEngine.stats:null;
hud.textContent="FPS "+fps+" ("+ms+" ms) low "+worst+" · "+S.calls+" calls · "+tri+" tris\nzones "+dr+"/"+zt+(ke?" · LOD saves "+(ke.lodTrisSaved>1e3?(ke.lodTrisSaved/1e3).toFixed(0)+"k":ke.lodTrisSaved)+" tris":"")+" · bat "+bat+" · temp n/a";
if(P)P.style.top=(hud.offsetTop+hud.offsetHeight+8)+"px";
if(!P||P.style.display==="none")return;
for(const k of["x","y","z"])if(document.activeElement!==axI[k])axI[k].value=d.v[k].toFixed(1);
if(!window.__dvFov&&S.cam&&document.activeElement!==fovR)fovR.value=Math.round(S.cam.fov);
const L=[];L.push("FPS "+fps+"  ("+ms+" ms)  worst "+worst);L.push("Draw calls "+S.calls+"  Tris "+tri);
if(S.scn)L.push("Objects "+S.scn.v+"/"+S.scn.t+" visible · meshes "+S.scn.m);
if(window.__KMG){L.push("King’s Mate v20 · gfx preset "+__KMG.cur+" · render scale "+(__KMG.rs()*(window.__dr||1)).toFixed(2)+" (dyn "+((window.__dr||1)*100|0)+"%)")}
if(window.KMEngine){const k=KMEngine.stats;L.push("Engine: LOD on "+k.lodMeshes+" meshes (saves "+k.lodTrisSaved+" tris) · zones culled "+k.groupsCulled+"/"+k.groupsTotal+" · textures scaled "+k.texScaled)}
if(S.cnt)L.push("Meshes not drawn by main cam: "+S.cnt.fr+" outside view, "+S.cnt.zn+" in culled zones (of "+S.cnt.all+")");
if(S.Z){const zn={n:"North",s:"South",e:"East",w:"West",m:"Room"};L.push("Zones drawn "+dr+"/"+zt+":",Object.keys(S.Z).map(k=>(zn[k]||k)+(S.Z[k].visible?" ✓":" ✗")).join("  "))}
const pm=performance.memory;if(pm)L.push("JS heap "+(pm.usedJSHeapSize/1048576).toFixed(0)+" MB");
if(S.tex!=null)L.push("Textures "+S.tex+" · geometries "+S.geo);
pre.textContent=L.join("\n")}
/* ---------- per-frame hook (called from the game's render function) ---------- */
function ensureRT(K,r,w,h){if(S.rt&&S.rtW===w&&S.rtH===h)return;S.rt&&S.rt.dispose();const half=r.extensions.has("EXT_color_buffer_half_float")||r.extensions.has("EXT_color_buffer_float");
S.rt=new K.RT(w,h,{type:half?1016:1009,format:1023,depthBuffer:true,samples:0});S.rtW=w;S.rtH=h;
if(!S.quad){S.qsc=new K.Scene();S.qcam=new K.Ortho(-1,1,1,-1,0,1);const mat=new K.Basic({toneMapped:false,depthTest:false,depthWrite:false});mat.color.setScalar(.92);S.quad=new K.Mesh(new K.Plane(2,2),mat);S.quad.frustumCulled=false;S.qsc.add(S.quad)}S.quad.material.map=S.rt.texture;S.quad.material.needsUpdate=true}
function planesOf(c){c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();const P=c.projectionMatrix.elements,V=c.matrixWorldInverse.elements,m=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=P[k*4+j]*V[i*4+k];m[i*4+j]=s}
const R=j=>[m[j],m[4+j],m[8+j],m[12+j]],r3=R(3),pl=[];for(const a of[R(0),R(1),R(2)])for(const sg of[1,-1]){const p=[r3[0]+sg*a[0],r3[1]+sg*a[1],r3[2]+sg*a[2],r3[3]+sg*a[3]],l=Math.hypot(p[0],p[1],p[2])||1;pl.push(p.map(v=>v/l))}return pl}
function proj(v,cam,W,H){const p=v.clone().project(cam);return[(p.x*.5+.5)*W,(1-(p.y*.5+.5))*H,p.z]}
function behind(v,cam){return v.clone().applyMatrix4(cam.matrixWorldInverse).z>-.05}
function drawOverlay(K,main,Z,W,H,cam){const c=oc2;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const g=c.getContext("2d");g.clearRect(0,0,W,H);if(!S.ovl)return;
g.lineWidth=1.5;g.font="bold 11px system-ui,sans-serif";
const seg=(a,b,col)=>{if(behind(a,cam)||behind(b,cam))return;const A=proj(a,cam,W,H),B=proj(b,cam,W,H);g.strokeStyle=col;g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()};
/* zone boxes */
if(Z){if(!S.boxes){S.boxes={};for(const k in Z){const B=Z[k].userData.kmBox||KMEngine.boxOf(Z[k]);S.boxes[k]={min:{x:B[0],y:B[1],z:B[2]},max:{x:B[3],y:B[4],z:B[5]}}}}
const names={n:"N wall",s:"S wall",e:"E wall",w:"W wall",m:"Room"};
for(const k in Z){const b=S.boxes[k],v=Z[k].visible,col=v?"rgba(90,230,120,.9)":"rgba(255,90,80,.95)";const mn=b.min,mx=b.max;
const C=[];for(let i=0;i<8;i++)C.push(K.V3(i&1?mx.x:mn.x,i&2?mx.y:mn.y,i&4?mx.z:mn.z));
[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]].forEach(e=>seg(C[e[0]],C[e[1]],col));
const ct=K.V3((mn.x+mx.x)/2,(mn.y+mx.y)/2,(mn.z+mx.z)/2);if(!behind(ct,cam)){const q=proj(ct,cam,W,H);g.fillStyle=col;g.fillText((names[k]||k)+(v?" ✓":" ✗"),q[0]-18,q[1])}}}
/* main-camera frustum */
const pts=[];for(const z of[-1,1])for(const y of[-1,1])for(const x of[-1,1])pts.push(K.V3(x,y,z).applyMatrix4(main.projectionMatrixInverse).applyMatrix4(main.matrixWorld));
const nr=pts.slice(0,4),fr=pts.slice(4).map((p,i)=>{const n=nr[i],dl=p.clone().sub(n),len=dl.length();return n.clone().add(dl.multiplyScalar(Math.min(1,34/len)))});
const ring=(q)=>{[[0,1],[1,3],[3,2],[2,0]].forEach(e=>seg(q[e[0]],q[e[1]],"#ffd24a"))};ring(nr);ring(fr);for(let i=0;i<4;i++)seg(nr[i],fr[i],"#ffd24a");
const cp=main.position;g.fillStyle="#ffd24a";if(!behind(cp,cam)){const q=proj(cp,cam,W,H);g.beginPath();g.arc(q[0],q[1],4,0,7);g.fill();g.fillText("camera",q[0]+6,q[1]-4)}}
window.__ksAfter=function(r,sc,cam,Z,nt,K){if(!S.on||!K)return;
try{const now=performance.now(),dt=now-S.last;S.last=now;if(dt<2e3){S.dt.push(dt);if(S.dt.length>90)S.dt.shift()}
S.r=r;S.cam=cam;S.Z=Z;S.info=r.info;const I=r.info;I.autoReset=false;S.calls=I.render.calls;S.tris=I.render.triangles;S.geo=I.memory.geometries;S.tex=I.memory.textures;I.reset();
if(now-S.lastScn>1500){let t=0,v=0,m=0;sc.traverse(()=>t++);sc.traverseVisible(o=>{v++;if(o.isMesh)m++});S.scn={t,v,m};S.lastScn=now}
if(!S.obs)return;
const cw=r.domElement.clientWidth,chh=r.domElement.clientHeight,w=Math.round(Math.min(cw*S.sz,520)),h=Math.round(w*.75),x=cw-w-8,top=60,yb=chh-top-h;
Object.assign(oc2.style,{left:x+"px",top:top+"px",width:w+"px",height:h+"px",display:"block"});
if(!S.oc||Math.abs(S.oc.aspect-w/h)>.001)S.oc=new cam.constructor(50,w/h,.5,500);
const oc=S.oc,cx=Math.cos(S.el),tg=K.V3(0,2,0);
oc.position.set(tg.x+S.dist*cx*Math.sin(S.az),tg.y+S.dist*Math.sin(S.el),tg.z+S.dist*cx*Math.cos(S.az));oc.lookAt(tg);oc.aspect=w/h;oc.updateProjectionMatrix();oc.updateMatrixWorld(true);
if(!S.list||now-S.listT>2500){const ms=[],al=[];sc.traverse(o=>{al.push(o);if(o.isMesh&&o.geometry)ms.push(o)});S.list=ms;S.all=al;S.listT=now}
const zs=new Set(Z?Object.values(Z):[]),pl=planesOf(cam),tv=S.tmp||(S.tmp=K.V3(0,0,0)),fr=[],zn=[];
for(const m of S.list){if(!m.visible)continue;let zc=false,hid=false;for(let a=m.parent;a&&a!==sc;a=a.parent)if(!a.visible){if(zs.has(a))zc=true;else{hid=true;break}}if(hid)continue;
if(zc){zn.push(m);continue}
if(m.frustumCulled===false)continue;const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const bs=g.boundingSphere;if(!bs)continue;
tv.copy(bs.center).applyMatrix4(m.matrixWorld);const rad=bs.radius*m.matrixWorld.getMaxScaleOnAxis();let out=false;for(const p of pl)if(p[0]*tv.x+p[1]*tv.y+p[2]*tv.z+p[3]<-rad){out=true;break}if(out)fr.push(m)}
S.cnt={fr:fr.length,zn:zn.length,all:S.list.length};
const sa=r.shadowMap.autoUpdate,ac=r.autoClear;r.shadowMap.autoUpdate=false;
r.setScissorTest(true);r.setViewport(x,yb,w,h);r.setScissor(x,yb,w,h);
for(const m of fr)m.visible=false;
try{r.autoClear=true;r.render(sc,oc)}finally{for(const m of fr)m.visible=true}
if(S.ghost&&(fr.length||zn.length)){const vs=S.all.map(o=>o.visible),gs=new Set(fr.concat(zn)),an=new Set();gs.forEach(m=>{for(let a=m;a&&a!==sc;a=a.parent)an.add(a)});
S.all.forEach(o=>{o.visible=gs.has(o)||an.has(o)});
if(!S.gm)S.gm=new K.Basic({color:0xff3b2f,transparent:true,opacity:.3,depthWrite:false,side:2});
sc.overrideMaterial=S.gm;r.autoClear=false;
try{r.render(sc,oc)}finally{sc.overrideMaterial=null;S.all.forEach((o,i)=>{o.visible=vs[i]})}}
r.setScissorTest(false);r.setViewport(0,0,cw,chh);r.autoClear=ac;r.shadowMap.autoUpdate=sa;
if(S.force||++S.frame%S.every===0){S.force=0;drawOverlay(K,cam,Z,w,h,oc)}
I.reset()}
catch(e){console.warn("dev observer disabled",e);S.obs=0;obsShow(0)}};
if(document.readyState==="loading")addEventListener("DOMContentLoaded",setup);else setup();
})();
