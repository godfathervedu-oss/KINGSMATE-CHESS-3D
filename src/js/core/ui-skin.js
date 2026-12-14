
/* ===== ROYAL CHESS 3D · v16 UI skin. Presentation only: never touches engine, 3D, camera or multiplayer code. ===== */
(()=>{try{
const $=s=>document.querySelector(s),body=document.body,card=$('#card'),ov=$('#ov');
if(!card||!ov)return;
document.title='King’s Mate';
const defs=document.createElement('div');
defs.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e2a4"/><stop offset=".5" stop-color="#c9a85c"/><stop offset="1" stop-color="#85642a"/></linearGradient>
<symbol id="king" viewBox="0 0 100 120"><g fill="currentColor"><path d="M22 112h58a3 3 0 0 0 0-8H22a3 3 0 0 0 0 8z"/><path d="M27 102h48l-1-7H28z"/><path fill-rule="evenodd" d="M30 95C29 80 33 68 42 58 33 59 27 63 20 70L11 63C10 55 14 48 21 41 26 36 30 29 33 22L34 8 44 15C49 12 55 10 61 10 78 14 90 36 88 62 87 75 84 87 82 95Z M47 35a3.4 3.4 0 1 0 .1 0Z"/></g><path d="M47 25C60 26 72 40 73 62M54 22C66 28 74 44 72 66M14 62q5 3 10 1" fill="none" stroke="#0b0805" stroke-width="2" stroke-linecap="round" opacity=".5"/></symbol>
<symbol id="pawn" viewBox="0 0 60 90"><g fill="currentColor"><circle cx="30" cy="18" r="12"/><path d="M22 32h16l2 8q10 6 10 26H10q0-20 10-26z"/><rect x="8" y="66" width="44" height="8" rx="4"/><rect x="4" y="76" width="52" height="9" rx="4.5"/></g></symbol></defs></svg>`;
body.appendChild(defs);
const act=a=>{const b=document.createElement('button');b.dataset.a=a;b.hidden=true;body.appendChild(b);b.click();b.remove()};
const mk=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const toast=m=>{const t=mk(`<div id="toast">${m}</div>`);body.appendChild(t);setTimeout(()=>t.remove(),3200)};
/* fullscreen: tried immediately; browsers only allow it after a first tap/click/key, so that gesture triggers it */
let fsTry=0;const fs=()=>{const d=document,e=d.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;if(f&&!d.fullscreenElement&&!d.webkitFullscreenElement){try{const p=f.call(e,{navigationUI:'hide'});p&&p.catch&&p.catch(()=>{})}catch(_){}}};
fs();['pointerdown','keydown','touchend'].forEach(t=>addEventListener(t,()=>{if(fsTry++<2)fs()},true));
/* artwork */
const CREST=`<svg class="crest" viewBox="0 0 100 120" aria-hidden="true"><circle cx="50" cy="62" r="52" fill="#120d07" stroke="url(#gg)" stroke-width="2.4"/><circle cx="50" cy="62" r="47" fill="none" stroke="url(#gg)" stroke-width=".8" opacity=".6"/><g transform="translate(14 14) scale(.72)" fill="url(#gg)"><path d="M22 112h58a3 3 0 0 0 0-8H22a3 3 0 0 0 0 8z"/><path d="M27 102h48l-1-7H28z"/><path fill-rule="evenodd" d="M30 95C29 80 33 68 42 58 33 59 27 63 20 70L11 63C10 55 14 48 21 41 26 36 30 29 33 22L34 8 44 15C49 12 55 10 61 10 78 14 90 36 88 62 87 75 84 87 82 95Z M47 35a3.4 3.4 0 1 0 .1 0Z"/><path d="M47 25C60 26 72 40 73 62M54 22C66 28 74 44 72 66M14 62q5 3 10 1" fill="none" stroke="#0b0805" stroke-width="2" stroke-linecap="round" opacity=".5"/></g></svg>`;
const kingG=`<svg class="crest" viewBox="0 0 100 120" aria-hidden="true"><use href="#king" style="color:#c9a85c"/></svg>`.replace('<svg class="crest"','<svg');
const SV={
ai:`<svg viewBox="0 0 200 120"><use href="#king" x="8" y="6" width="84" height="100" style="color:#efe4cc"/><use href="#king" x="108" y="6" width="84" height="100" style="color:#2a221b;stroke:#c9a85c;stroke-width:1.5"/><path d="M96 60h8" stroke="url(#gg)" stroke-width="3" stroke-linecap="round"/></svg>`,
local:`<svg viewBox="0 0 200 120"><use href="#pawn" x="26" y="10" width="62" height="92" style="color:#efe4cc"/><use href="#pawn" x="112" y="10" width="62" height="92" style="color:#2a221b;stroke:#c9a85c;stroke-width:1.5"/><g fill="url(#gg)"><rect x="20" y="104" width="160" height="6" rx="3"/></g></svg>`,
lan:`<svg viewBox="0 0 200 120" fill="none" stroke="url(#gg)" stroke-width="3"><rect x="58" y="16" width="84" height="58" rx="8"/><path d="M78 74v16h44V74M84 32v24M100 32v24M116 32v24M100 90v14M72 108h56"/></svg>`,
net:`<svg viewBox="0 0 200 120" fill="none" stroke="url(#gg)" stroke-width="3"><circle cx="100" cy="60" r="46"/><ellipse cx="100" cy="60" rx="20" ry="46"/><path d="M54 60h92M62 38h76M62 82h76"/><use href="#pawn" x="128" y="52" width="38" height="56" style="color:#efe4cc;stroke:none"/></svg>`,
join:`<svg viewBox="0 0 200 120" fill="none" stroke="url(#gg)" stroke-width="3" stroke-linecap="round"><path d="M64 110V54a36 36 0 0 1 72 0v56z"/><circle cx="100" cy="70" r="8"/><path d="M100 78v16"/><path d="M82 26l9 9 9-14 9 14 9-9-4 14H86z" fill="url(#gg)" stroke="none"/></svg>`};
const IC={cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',you:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-8 8-8s8 3 8 8"/>',fsb:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',play:'<path d="M7 4l13 8-13 8z"/>',set:'<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',exit:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',pause:'<path d="M8 5v14M16 5v14"/>',gfx:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',look:'<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/>',game:'<path d="M6 8h12a3 3 0 0 1 3 3l-1 6a2 2 0 0 1-3 1l-2-2H9l-2 2a2 2 0 0 1-3-1l-1-6a3 3 0 0 1 3-3zM8 11v3M6.5 12.5h3"/>',aud:'<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7"/>',voice:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const $$=(s,r=card)=>[...r.querySelectorAll(s)];
let build=false,fromHud=false;
const detect=()=>{const q=s=>card.querySelector(s),h2=(q('h2')||{}).textContent||'';
if(q('.modes'))return'modes';if(q('h1')&&q('[data-a=scrAI]'))return'home';if(/^Paused/.test(h2))return'pause';if(/^Settings/.test(h2))return'settings';
if(/Play the computer/i.test(h2))return'ai';if(/Same device/i.test(h2))return'local';if(q('[data-a=lan]'))return'mp';if(q('[data-a=host]'))return'room0';if(q('#out')||q('#in'))return'room';if(q('[data-a=pr]'))return'promo';if(/^Credits/i.test(h2))return'credits';return'other'};
function home(){const res=!!card.querySelector('[data-a=resume]');
card.innerHTML=`<div class="brand">${CREST}<h1 class="word"><span>KING’S</span><b><i></i>MATE<i></i></b></h1></div><nav class="menu">${res?`<button class="mi" data-a="resume">${ic('play')}<span>RESUME GAME</span></button>`:''}<button class="mi pri" data-u="modes">${ic('play')}<span>PLAY</span></button><button class="mi" data-a="set">${ic('set')}<span>SETTINGS</span></button><button class="mi" data-u="exit">${ic('exit')}<span>EXIT</span></button></nav><p class="tag">THINK · PLAN · WIN</p>${(()=>{try{const p=JSON.parse(localStorage.getItem("stn_prof")||"null");if(!p)return"";const n=esc(String(p.name||"").trim().slice(0,16));return`<p class="tag" style="color:#e8cf8f;letter-spacing:.08em">WELCOME${n?", "+n.toUpperCase():" BACK"}</p>`}catch(e){return""}})()}<button class="lnk" data-a="credits">Credits &amp; licences</button>`}
function modes(){const M=[['a','scrAI','Play vs Computer','Challenge the engine','ai'],['a','scrLocal','Pass & Play','Two players, one device','local'],['a','kmMP','Multiplayer','Online · friends & invites','net'],['a','kmLAN','LAN','Same Wi‑Fi · find & invite','lan'],['u','join','Join a Room','Enter a room code','join']];
card.innerHTML=`<div class="mhead"><button class="back" data-u="home" aria-label="Back"></button><h2>Select Game Mode</h2></div><div class="modes">${M.map(([t,a,n,s,k])=>`<button class="mcard m-${k}" data-${t==='a'?'a':'u'}="${a}"><span class="emb">${SV[k]}</span><span class="tx"><b>${n}</b><small>${s}</small></span></button>`).join('')}</div>`}
function pause(){const g=a=>card.querySelector(`[data-a=${a}]`),msg=card.querySelector('.m'),net=/Online/.test(msg?msg.textContent:'');
const mkb=(a,t,c)=>{const b=g(a);if(!b)return'';b.className=c||'';b.textContent=t;return b.outerHTML};
card.innerHTML=`<h2 class="ptitle">Paused</h2><div class="dia"><i></i><s></s><i></i></div>${msg?`<p class="m" style="text-align:center">${msg.textContent}</p>`:''}<div class="plist">${'<button class="pri" data-a="resume">Resume</button>'}<button data-a="rematch">Restart game</button><button data-a="set">Settings</button><button data-a="quit">Quit to menu</button></div><div class="psub"><button data-a="draw">Offer draw</button><button data-a="resign">Resign</button></div>`}
function steps(s){const n=s==='room0'?1:2;const el=mk(`<div class="steps"><b class="${n===1?'on':''}">1</b>Create<u></u><b class="${n===2?'on':''}">2</b>Share code<u></u><b>3</b>Connect</div>`);const h=card.querySelector('h2');h&&h.after(el)}
const SETS={wood:['#d8b27a','#5a3a1e'],ivory:['#f2e9d4','#1c1713'],poly:['#e8e1cf','#34343c']};
function settings(){const kids=[...card.children],back=kids.find(e=>e.classList.contains('back')),h2=card.querySelector('h2');
const P={gfx:[],cam:[],you:[],look:[],game:[],aud:[],voice:[]};let cur='gfx';
kids.forEach(e=>{if(e===back||e===h2)return;if(e.tagName==='H3'){const t=e.textContent;cur=/Sound/.test(t)?'aud':/Gameplay/.test(t)?'game':/Voice pack/.test(t)?'voice':'gfx';e.remove();return}
if(e.querySelector&&e.querySelector('#theme,#view,#env')){P.look.push(e);return}
if(e.querySelector&&e.querySelector('#elk'))cur='voice';if(e.querySelector&&e.querySelector('#fsa'))cur='game';P[cur].push(e)});
const N=[['gfx','Graphics'],['cam','Camera'],['you','Player'],['look','Appearance'],['game','Gameplay'],['aud','Audio'],['voice','Voice']];
const hd=mk('<div class="shead"></div>');back&&hd.appendChild(back);hd.appendChild(h2);
const nav=mk(`<nav class="snav">${N.map(([k,t],i)=>`<button type="button" data-u="tab" data-t="${k}" class="${i?'':'on'}">${ic(k)}<span>${t}</span></button>`).join('')}</nav>`);
const pn=mk('<div class="spane"></div>');
N.forEach(([k],i)=>{const d=mk(`<div class="pane ${i?'':'on'}" data-p="${k}"></div>`);P[k].forEach(e=>d.appendChild(e));pn.appendChild(d)});
card.innerHTML='';card.append(hd,mk('<div class="sx"></div>'));const sx=card.querySelector('.sx');sx.append(nav,pn);fillSet();
const sel=card.querySelector('#theme');
if(sel){const lab=sel.closest('label');lab.hidden=true;const lbl=mk('<h3 style="margin:14px 0 0">Chess set</h3>');
const grid=mk(`<div class="sets">${[...sel.options].map(o=>{const c=SETS[o.value]||['#ddd','#333'];return`<button type="button" class="set${sel.value===o.value?' on':''}" data-u="set" data-v="${o.value}"><svg viewBox="0 0 120 76"><use href="#king" x="10" y="0" width="52" height="64" style="color:${c[0]}"/><use href="#pawn" x="70" y="8" width="40" height="58" style="color:${c[1]}"/></svg><b>${o.text.replace(' (new)','')}</b></button>`}).join('')}</div>`);lab.before(lbl,grid)}}
function decorate(){$$('label').forEach(l=>{if(l.querySelector('input[type=checkbox]'))l.classList.add('chk');if(l.querySelector('input[type=range]')&&!l.querySelector('output')){l.classList.add('rng');const r=l.querySelector('input'),o=document.createElement('output'),f=()=>o.textContent=Math.round(r.value*100)+'%';f();r.addEventListener('input',f);l.insertBefore(o,r)}})}
function skin(){if(build)return;build=true;try{const s=detect();
if(s==='home')home();else if(s==='pause')pause();else if(s==='settings')settings();else if(s==='room0'||s==='room')steps(s);
decorate();ov.dataset.scr=s;card.dataset.scr=s;card.classList.remove('in');void card.offsetWidth;card.classList.add('in');
const f=card.querySelector('.pri,.mi,.mcard');f&&f.focus({preventScroll:true})}finally{mo.takeRecords();build=false}sync()}
const mo=new MutationObserver(()=>{if(!build)skin()});mo.observe(card,{childList:true});
document.addEventListener('click',e=>{const u=e.target.closest('[data-u]'),a=e.target.closest('[data-a]');
if(u){const k=u.dataset.u;if(k==='cam')camPop();else if(k==='fsb')toggleFs();else if(k==='cs')camSet(u.dataset.k,u.dataset.v);else if(k==='pf')pfSet(u.dataset.k,u.dataset.v,u);else if(k==='modes')modes();else if(k==='home')act('menu');else if(k==='exit')quit();else if(k==='join'){act('onl');act('joinui')}
else if(k==='hudset'){act('pause');act('set');fromHud=true}
else if(k==='tab'){$$('.snav button').forEach(b=>b.classList.toggle('on',b===u));$$('.pane').forEach(p=>p.classList.toggle('on',p.dataset.p===u.dataset.t));const sp=card.querySelector('.spane');sp&&(sp.scrollTop=0)}
else if(k==='set'){const s=card.querySelector('#theme');if(s){s.value=u.dataset.v;s.dispatchEvent(new Event('input',{bubbles:true}));$$('.set').forEach(b=>b.classList.toggle('on',b===u))}}
e.preventDefault();return}
if(fromHud&&a){const n=a.dataset.a;if(n==='back')setTimeout(()=>{fromHud=false;act('resume')},0);else if(n!=='set')fromHud=false}},true);
function quit(){try{window.close()}catch(_){}setTimeout(()=>{const d=document;d.fullscreenElement&&d.exitFullscreen&&d.exitFullscreen();toast('You can now close this tab or window.')},250)}
/* ===== v17 additions: camera, fullscreen, profile, settings ===== */
const A=()=>window.__API,LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(_){return null}};
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let lastS=null;const saved=LS("stn_prof"),prof=Object.assign({name:"",level:"intermediate",cam:"cine"},saved||{});
const st=document.createElement("style");st.textContent=`
#card .mcard.m-ai{background-image:linear-gradient(180deg,rgba(48,56,120,.55),rgba(8,8,22,.82)),repeating-conic-gradient(rgba(255,255,255,.06) 0 25%,transparent 0 50%);background-size:auto,40px 40px}
#card .mcard.m-local{background-image:linear-gradient(180deg,rgba(26,92,70,.55),rgba(6,18,14,.82)),repeating-conic-gradient(rgba(255,255,255,.06) 0 25%,transparent 0 50%);background-size:auto,40px 40px}
#card .mcard.m-net{background-image:linear-gradient(180deg,rgba(120,34,40,.55),rgba(20,6,8,.82)),repeating-conic-gradient(rgba(255,255,255,.06) 0 25%,transparent 0 50%);background-size:auto,40px 40px}
#card .mcard.m-join{background-image:linear-gradient(180deg,rgba(140,96,28,.55),rgba(22,14,4,.82)),repeating-conic-gradient(rgba(255,255,255,.06) 0 25%,transparent 0 50%);background-size:auto,40px 40px}
#card .mcard.m-ai .emb svg{filter:drop-shadow(0 0 16px rgba(120,140,255,.5))}#card .mcard.m-local .emb svg{filter:drop-shadow(0 0 16px rgba(80,220,160,.45))}
#card .mcard.m-net .emb svg{filter:drop-shadow(0 0 16px rgba(255,100,100,.45))}#card .mcard.m-join .emb svg{filter:drop-shadow(0 0 16px rgba(255,200,90,.5))}
#card .mcard[class*=m-]:hover{filter:brightness(1.18)}
.cr{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}
.cr button,#camp button,#setup .go,#fsb{font:600 14px system-ui,sans-serif;color:#efe4cc;background:rgba(30,22,14,.85);border:1px solid #7a6330;border-radius:12px;padding:10px 14px;min-height:42px;cursor:pointer}
.cr button.on,#camp button.on{background:linear-gradient(#c9a85c,#85642a);color:#1a1209;border-color:#f6e2a4}
#camp{position:fixed;z-index:9;left:50%;bottom:calc(env(safe-area-inset-bottom) + 84px);transform:translateX(-50%);background:rgba(14,10,6,.94);border:1px solid #7a6330;border-radius:16px;padding:10px 14px;color:#efe4cc;font-family:system-ui,sans-serif}
#camp h4,#setup h4{margin:6px 0 0;font:600 11px system-ui;letter-spacing:.12em;text-transform:uppercase;color:#b6a584}
#fsb{position:fixed;z-index:6;top:calc(env(safe-area-inset-top) + 12px);right:calc(env(safe-area-inset-right) + 14px);width:44px;padding:0;display:flex;align-items:center;justify-content:center}
#fsb svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2}body.play #fsb{display:none}
#setup{position:fixed;inset:0;z-index:99999;background:rgba(4,3,2,.82);display:flex;align-items:center;justify-content:center;padding:16px}
#setup .sc{width:min(420px,100%);background:#17110a;border:1px solid #7a6330;border-radius:20px;padding:22px;color:#efe4cc;font-family:system-ui,sans-serif;max-height:94dvh;overflow:auto}
#setup h2{margin:0 0 10px;font:600 24px Georgia,serif}#setup input,.pin{width:100%;box-sizing:border-box;padding:11px;margin:6px 0 8px;border-radius:10px;border:1px solid #7a6330;background:#0d0905;color:#efe4cc;font-size:16px}
#setup .go{width:100%;margin-top:8px;background:linear-gradient(#c9a85c,#85642a);color:#1a1209}
#setup .setup-step{font:700 10px system-ui;letter-spacing:.18em;color:#bda36d;margin-bottom:9px}
#setup .setup-desc{color:#c5b99f;font:13px/1.5 system-ui;margin:0 0 15px}
#setup .setup-later{font:11px/1.45 system-ui;color:#9f9278;text-align:center;margin:12px 0 4px}
#setup .setup-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0 4px}
#setup .setup-card{min-width:0;padding:8px 7px 10px;border:1px solid #55452b;border-radius:13px;background:linear-gradient(155deg,#292015,#100c08);color:#eee2c8;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:6px;transition:border-color .16s,background .16s,transform .16s}
#setup .setup-card.on{border-color:#e0bd69;background:linear-gradient(155deg,#4a3820,#191108);box-shadow:0 0 0 1px rgba(224,189,105,.22),0 8px 22px #0008}
#setup .setup-card:active{transform:scale(.98)}
#setup .setup-card b{font:700 12px system-ui;color:#f4e6c9}
#setup .setup-card small{font:10px/1.4 system-ui;color:#bdb098}
#setup .setup-art{height:72px;border-radius:9px;display:flex;align-items:center;justify-content:center;font:48px Georgia;background:radial-gradient(circle at 50% 35%,#a88a4c55,transparent 65%),linear-gradient(145deg,#514027,#19120a);color:#e9d3a1;text-shadow:0 5px 12px #000}
#setup .beginner-art{color:#e5d8bd}#setup .intermediate-art{color:#d9c18c}#setup .advanced-art{color:#f1d17e}
#setup .camera-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
#setup .camera-card{padding:8px}
#setup .camera-art{height:116px;border-radius:9px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#80633566,transparent 60%),linear-gradient(145deg,#302417,#0c0906)}
#setup .camera-art em{position:absolute;bottom:7px;left:0;right:0;text-align:center;font:700 8px system-ui;letter-spacing:.13em;color:#d5bd88;font-style:normal}
#setup .cam-piece{font:52px Georgia;color:#f0d99f;z-index:1;text-shadow:0 4px 14px #000}
#setup .orbit{position:absolute;border:1px solid #d9b76b88;border-radius:50%;width:78px;height:42px;transform:rotate(-25deg)}#setup .orbit.o2{width:104px;height:60px;transform:rotate(28deg);border-color:#d9b76b44}
#setup .pro-art{background:linear-gradient(145deg,#172b2b,#0a1110)}
#setup .top-board{width:82px;height:82px;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.25;font:18px/1.25 Georgia;color:#e8d6ad;background:repeating-conic-gradient(#b79a65 0% 25%,#473a27 0% 50%) 50%/26px 26px;border:3px solid #c2a56e;box-shadow:0 5px 14px #0009;transform:perspective(180px) rotateX(12deg)}
#setup .clock-mark{position:absolute;right:10px;top:9px;font:24px system-ui;color:#e8c878;text-shadow:0 2px 8px #000}
@media(max-width:360px){#setup .setup-cards{gap:5px}#setup .setup-card{padding:6px 5px}#setup .setup-card small{font-size:9px}#setup .setup-art{height:62px}}`;document.head.appendChild(st);
function applyProf(){window.__pname=(prof.name||"").trim().slice(0,16)||null;const a=A();if(a){a.S.assist=prof.level==="beginner"?"on":prof.level==="advanced"?"off":"auto";a.save()}}
function refreshCam(){const a=A();if(!a)return;const v=a.S.view==="top"?"top":"player",m=a.S.cine?"cine":"pro";document.querySelectorAll("[data-k=view]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));document.querySelectorAll("[data-k=mode]").forEach(b=>b.classList.toggle("on",b.dataset.v===m));document.querySelectorAll("[data-k=cm]").forEach(b=>b.classList.toggle("on",+b.dataset.v===(+a.S.camMove===0?0:1)))}
function camSet(k,v){const a=A();if(!a)return;if(k==="view")a.setView(v);else if(k==="cm")a.setCamMove(+v);else{prof.cam=v;LS("stn_prof",prof);a.setCam(v)}refreshCam();const p=$("#camp");p&&p.remove()}
const camBtns=()=>`<h4>Camera angle</h4><div class="cr"><button data-u="cs" data-k="view" data-v="player">Player view</button><button data-u="cs" data-k="view" data-v="top">Top-down</button></div><h4>Camera mode</h4><div class="cr"><button data-u="cs" data-k="mode" data-v="cine">Cinematic</button><button data-u="cs" data-k="mode" data-v="pro">Professional</button></div><h4>Camera movement (Cinematic)</h4><div class="cr"><button data-u="cs" data-k="cm" data-v="1">On</button><button data-u="cs" data-k="cm" data-v="0">Off</button></div>`;
function camPop(){let p=$("#camp");if(p){p.remove();return}p=mk(`<div id="camp">${camBtns()}</div>`);body.appendChild(p);refreshCam();const f=e=>{if(!e.target.closest("#camp,[data-u=cam]")){p.remove();removeEventListener("pointerdown",f,true)}};addEventListener("pointerdown",f,true)}
function toggleFs(){const d=document,e=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}const f=e.requestFullscreen||e.webkitRequestFullscreen;if(!f){toast(/iPhone|iPad/.test(navigator.userAgent)?"Tap Share, then Add to Home Screen, for full screen.":"Fullscreen is not available in this browser.");return}try{const p=f.call(e,{navigationUI:"hide"});p&&p.catch&&p.catch(()=>toast("Fullscreen was blocked by the browser."))}catch(_){toast("Fullscreen is not available here.")}}
const LV=(g)=>["beginner","intermediate","advanced"].map(l=>`<button type="button" data-u="pf" data-k="level" data-v="${l}" class="${prof.level===l?"on":""}">${l[0].toUpperCase()+l.slice(1)}</button>`).join("");
function fillSet(){const c=card.querySelector("[data-p=cam]"),y=card.querySelector("[data-p=you]");
if(c){c.innerHTML=camBtns()+`<p class="m">Professional keeps the camera still: no orbiting, zooming or sway. Cinematic keeps the dramatic capture and checkmate camera. You can also switch angle in-game with the camera button (or press C).</p>`;refreshCam()}
if(y){y.innerHTML=`<h3>Display name</h3><input class="pin" id="pn" maxlength="16" placeholder="Player" value="${esc(prof.name)}"><h3>Chess experience</h3><div class="cr">${LV()}</div><p class="m">Beginner turns move hints on, Advanced turns them off. Saved on this device.</p>`;
const pn=y.querySelector("#pn");pn.addEventListener("input",()=>{prof.name=pn.value;LS("stn_prof",prof);applyProf()})}}
function pfSet(k,v,u){prof[k]=v;LS("stn_prof",prof);applyProf();u.parentElement.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b===u))}
function setup(){let step=1;const m=mk(`<div id="setup"><div class="sc"><div class="setup-step">WELCOME · PLAYER SETUP</div><h2 id="setupTitle">Your chess experience</h2><p class="setup-desc" id="setupDesc">Choose the level that best describes your current play.</p><div id="setupBody"></div><p class="setup-later">You can change these preferences anytime in Settings.</p><div class="setup-actions"><button class="go" id="sgo" type="button">Continue</button></div></div></div>`);body.appendChild(m);
const bodyEl=m.querySelector('#setupBody'),title=m.querySelector('#setupTitle'),desc=m.querySelector('#setupDesc'),go=m.querySelector('#sgo');
const render=()=>{if(step===1){title.textContent='Your chess experience';desc.textContent='Choose the level that best describes your current play.';bodyEl.innerHTML=`<h4>DISPLAY NAME</h4><input id="sn" maxlength="16" placeholder="Player" value="${esc(prof.name)}"><div class="setup-cards" id="slv"><button class="setup-card ${prof.level==='beginner'?'on':''}" data-v="beginner"><span class="setup-art beginner-art">♟</span><b>Beginner</b><small>Learning the pieces, rules and basic tactics.</small></button><button class="setup-card ${prof.level==='intermediate'?'on':''}" data-v="intermediate"><span class="setup-art intermediate-art">♞</span><b>Intermediate</b><small>Comfortable with tactics and planning moves ahead.</small></button><button class="setup-card ${prof.level==='advanced'?'on':''}" data-v="advanced"><span class="setup-art advanced-art">♛</span><b>Advanced</b><small>Experienced player who prefers fewer assists.</small></button></div>`;bodyEl.querySelectorAll('#slv button').forEach(b=>b.onclick=()=>{prof.level=b.dataset.v;bodyEl.querySelectorAll('#slv button').forEach(x=>x.classList.toggle('on',x===b))});go.textContent='Continue';}else{title.textContent='Choose your camera experience';desc.textContent='Select how you want the board and important moments to be presented.';bodyEl.innerHTML=`<div class="setup-cards camera-cards" id="scm"><button class="setup-card camera-card ${prof.cam==='cine'?'on':''}" data-v="cine"><span class="camera-art cine-art"><span class="cam-piece">♛</span><i class="orbit o1"></i><i class="orbit o2"></i><em>CAMERA MOVEMENT</em></span><b>Cinematic</b><small>Smooth camera movement, dramatic captures and presentation.</small></button><button class="setup-card camera-card ${prof.cam==='pro'?'on':''}" data-v="pro"><span class="camera-art pro-art"><span class="top-board">♜ ♞ ♝<br>♟ ♟ ♟</span><span class="clock-mark">◷</span><em>DIRECT BOARD VIEW</em></span><b>Professional</b><small>Stable view, quick decisions and minimal distractions.</small></button></div>`;bodyEl.querySelectorAll('#scm button').forEach(b=>b.onclick=()=>{prof.cam=b.dataset.v;bodyEl.querySelectorAll('#scm button').forEach(x=>x.classList.toggle('on',x===b))});go.textContent='Start playing';}};
render();go.onclick=()=>{if(step===1){const name=bodyEl.querySelector('#sn');prof.name=name?name.value:'';step=2;render();return}LS('stn_prof',prof);applyProf();A()&&A().setCam(prof.cam);m.remove();setTimeout(()=>{window.__kmHold=!1},400)};}
document.body.appendChild(mk(`<button id="fsb" type="button" data-u="fsb" aria-label="Fullscreen">${ic("fsb")}</button>`));
addEventListener("keydown",e=>{if((e.key==="c"||e.key==="C")&&body.classList.contains("play")&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)&&A())camSet("view",A().S.view==="top"?"player":"top")});
if(saved){applyProf();A()&&A().setCam(prof.cam,1)}else{window.__kmHold=!0;setTimeout(setup,500)}

/* HUD: one clock + pause + settings */
const hud=mk(`<div id="hud"><div id="hclk" hidden><i></i><span></span></div><div id="hst"></div><div id="hbtns"><button type="button" data-a="pause" aria-label="Pause">${ic('pause')}</button><button type="button" data-u="cam" aria-label="Camera">${ic('cam')}</button><button type="button" data-u="fsb" aria-label="Fullscreen">${ic('fsb')}</button><button type="button" data-u="hudset" aria-label="Settings">${ic('set')}</button></div></div>`);body.appendChild(hud);
const hclk=$('#hclk'),hst=$('#hst');
function sync(){const st=($('#st')||{}).textContent||'',inG=st!==''&&!/^Choose a game/.test(st),hid=ov.classList.contains('hid');
body.classList.toggle('ingame',inG);body.classList.toggle('play',inG&&hid);
const tn=($('#tn')||{}).textContent||'',bn=($('#bn')||{}).textContent||'',src=bn.includes('\u25CF')?(lastS=$('#bc')):tn.includes('\u25CF')?(lastS=$('#tc')):(lastS||$('#bc')),txt=((src&&src.textContent)||'').trim();
hclk.hidden=!/\d/.test(txt);hclk.lastElementChild.textContent=txt;const m=txt.match(/(\d+):(\d+)/);hclk.classList.toggle('low',!!m&&(+m[1]*60+ +m[2])<=30);hclk.classList.toggle('paused',!hid);
const sh=/check|Thinking|wins|resign|draw|Rematch|Connection|lost|time|rotation/i.test(st);hst.textContent=sh?st:'';hst.classList.toggle('on',sh&&inG&&hid)}
setInterval(sync,250);
/* slow cinematic drift of the existing 3D view, menus only (CSS transform on the canvas; the game camera is untouched) */
const cvs=$('#cv canvas'),T={home:[2.6,0,1.07],modes:[0,-1.4,1.11],cfg:[-3.2,0,1.09],set:[0,0,1.13],pause:[0,0,1.02]},cur=[0,0,1],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=()=>{if(body.classList.contains('play'))return'play';const s=ov.dataset.scr;return s==='home'?'home':s==='modes'?'modes':s==='settings'?'set':s==='pause'?'pause':'cfg'};
(function loop(t){requestAnimationFrame(loop);if(!cvs||document.hidden)return;const sc=scene(),k=t/1000;let w=[0,0,1];if(sc!=='play'){const g=T[sc];w=calm?g.slice():[g[0]+Math.sin(k*.11)*.55,g[1]+Math.cos(k*.083)*.35,g[2]+Math.sin(k*.07)*.012]}
for(let i=0;i<3;i++)cur[i]+=(w[i]-cur[i])*(sc==='play'?.07:.025);
if(sc==='play'&&Math.abs(cur[0])<.004&&Math.abs(cur[1])<.004&&Math.abs(cur[2]-1)<.0004){if(cvs.style.transform)cvs.style.transform=''}else cvs.style.transform=`translate3d(${cur[0].toFixed(3)}%,${cur[1].toFixed(3)}%,0) scale(${cur[2].toFixed(4)})`})(0);
/* keyboard: arrows move between buttons, Enter activates */
addEventListener('keydown',e=>{if(ov.classList.contains('hid')||!/^Arrow/.test(e.key))return;if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
const bs=$$('button').filter(b=>b.offsetParent);if(!bs.length)return;let i=bs.indexOf(document.activeElement);const d=/Down|Right/.test(e.key)?1:-1;i=(i+d+bs.length)%bs.length;bs[i].focus();e.preventDefault()},true);
addEventListener('resize',()=>{});setTimeout(()=>dispatchEvent(new Event('resize')),300);
skin();
}catch(err){console.warn('UI skin failed, falling back to original UI',err)}})();

