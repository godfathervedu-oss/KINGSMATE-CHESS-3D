
(function(){
const vd=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value");let L0=null,B0=null;
function close(){if(L0){L0.remove();L0=null}if(B0){B0.classList.remove("open");B0=null}}
function enhance(s){if(s.dataset.kdd)return;s.dataset.kdd=1;s.classList.add("kdd-h");
 const b=document.createElement("button");b.type="button";b.className="kdd";b.innerHTML='<span class="kv"></span><span class="ka"></span>';
 s.insertAdjacentElement("afterend",b);const kv=b.firstChild,upd=()=>{const o=s.options[s.selectedIndex];kv.textContent=o?o.textContent.trim():""};upd();
 Object.defineProperty(s,"value",{get(){return vd.get.call(s)},set(v){vd.set.call(s,v);upd()},configurable:true});
 s.addEventListener("change",upd);
 const pick=i=>{s.selectedIndex=i;upd();s.dispatchEvent(new Event("input",{bubbles:true}));s.dispatchEvent(new Event("change",{bubbles:true}));close()};
 function open(){if(B0===b){close();return}close();const L=document.createElement("div");L.className="kdl";L.setAttribute("role","listbox");
  [...s.options].forEach((o,i)=>{const d=document.createElement("div");d.className="ki"+(i===s.selectedIndex?" sel":"");d.textContent=o.textContent.trim();d.onclick=e=>{e.stopPropagation();pick(i)};L.appendChild(d)});
  document.body.appendChild(L);const r=b.getBoundingClientRect(),vh=innerHeight,below=vh-r.bottom-12,above=r.top-12,need=Math.min(L.scrollHeight,360);
  L.style.width=r.width+"px";L.style.left=Math.max(4,r.left)+"px";
  if(below>=need||below>=above){L.style.top=r.bottom+6+"px";L.style.maxHeight=Math.max(120,Math.min(360,below))+"px"}
  else{L.style.bottom=vh-r.top+6+"px";L.style.maxHeight=Math.max(120,Math.min(360,above))+"px";L.style.transformOrigin="bottom center"}
  b.classList.add("open");L0=L;B0=b;const sl=L.querySelector(".sel");sl&&sl.scrollIntoView({block:"center"})}
 b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();open()});
 b.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();e.stopPropagation();const n=Math.max(0,Math.min(s.options.length-1,s.selectedIndex+(e.key==="ArrowDown"?1:-1)));n!==s.selectedIndex&&pick(n)}else if(e.key==="Escape"&&L0){e.stopPropagation();close()}})}
document.addEventListener("pointerdown",e=>{if(L0&&!L0.contains(e.target)&&!(B0&&B0.contains(e.target)))close()},true);
addEventListener("resize",close);document.addEventListener("scroll",e=>{if(L0&&!L0.contains(e.target))close()},true);
const scan=()=>document.querySelectorAll("select:not([data-kdd])").forEach(enhance);
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan();
})();
