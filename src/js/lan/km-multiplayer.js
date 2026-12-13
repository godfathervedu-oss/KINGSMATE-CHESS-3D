
/* King's Mate — Multiplayer foundation v1 (protocol 1).
   ONE core (identity, social, invites, sessions, history, UI) + interchangeable CONNECTION PROVIDERS:
     LanProvider    — works today through kingsmate-hub.js (same Wi-Fi discovery + relay).
     OnlineProvider — placeholder; replaced at runtime by js/online/provider.js (real Supabase backend) when configured.
   Provider contract: {id,label,scope,state,reason,connected,peers(),peer(id),connect(),disconnect(),retry(),
     reconnect(),send(peerId,msg)->bool,setBusy(bool),on('state'|'peers'|'msg',fn)}.
   Engine hook: window.__KMBridge (attach/legacy/inMatch/me/onEnd) is injected into the game scope. */
(()=>{"use strict";
if(window.KM)return;
const EXT={};const PROTO=1,VER="20",NAME_RE=/^[A-Za-z0-9_#@-]{1,14}$/,INV_TTL=60000,COOL=600000,MAX_OUT=20,MAX_IN=30,CLOCKS=[3,5,10,15,30];
const now=()=>Date.now(),B=()=>window.__KMBridge;
const store={get(k,d){try{const v=localStorage.getItem("km."+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("km."+k,JSON.stringify(v))}catch(e){}}};
const uid=()=>window.crypto&&crypto.randomUUID?crypto.randomUUID():"p"+now().toString(36)+Math.random().toString(36).slice(2,12);
const Emitter=()=>{const m={};return{on(e,f){(m[e]=m[e]||[]).push(f)},emit(e,...a){(m[e]||[]).forEach(f=>{try{f(...a)}catch(x){console.error("[KM]",x)}})}}};
const Bus=Emitter();
const cleanName=n=>NAME_RE.test(String(n||""))?String(n):"Player";
const compat=p=>!!p&&+p.proto===PROTO&&String(p.ver).split(".")[0]===VER.split(".")[0];

/* ---------- Identity: persistent internal id, independent of the username ---------- */
const Identity={
  get(){let p=store.get("profile");if(!p||!p.id||!NAME_RE.test(p.name||"")){let seed="";try{seed=String((JSON.parse(localStorage.getItem("stn_prof")||"null")||{}).name||"").replace(/[^A-Za-z0-9_#@-]/g,"").slice(0,14)}catch(e){}
      p={id:p&&p.id||uid(),name:seed||"Knight_"+(10+Math.floor(Math.random()*90)),created:p&&p.created||now(),scope:"offline"};store.set("profile",p)}return p},
  validate:n=>NAME_RE.test(String(n)),
  setName(n){n=String(n).trim();if(!NAME_RE.test(n))return{ok:false,reason:"1–14 characters: A–Z a–z 0–9 _ # @ -  (no spaces)"};const p=this.get();if(p.name===n)return{ok:true};p.name=n;store.set("profile",p);Object.values(providers).forEach(x=>x.reconnect&&x.reconnect());Bus.emit("ui");return{ok:true}}
};

/* ---------- Providers ---------- */
function LanProvider(){
  const E=Emitter();let ws=null,state="offline",reason="",peers=new Map(),fails=0,t=null,hb=null,rx=0,want=false,ok=false,busy=false,quick=false,mode="",rl=null,rfails=0,rok=false;
  const ep=()=>store.get("hub","")||(location.protocol==="http:"?location.host:"");
  const set=(s,r)=>{state=s;reason=r||"";E.emit("state",s,r)};
  const okPeer=p=>p&&typeof p.id==="string"&&p.id!==Identity.get().id;
  const cleanP=p=>({id:p.id,name:cleanName(p.name),ver:String(p.ver),proto:+p.proto,busy:!!p.busy});
  /* ---- transport A: LAN hub (kingsmate-hub.js) — fully offline ---- */
  const fail=r=>{const q=quick;quick=false;if(!q)fails++;if(!ok&&fails>=3)return startRelay();set("connecting",r||"Reconnecting…");t=setTimeout(open,q?250:Math.min(1000*2**fails,15000))};
  function open(){clearTimeout(t);const e=ep();if(!e)return startRelay();mode="hub";
    if(ws)try{ws.onclose=null;ws.close()}catch(x){}
    set("connecting");let w;try{w=new WebSocket("ws://"+e+"/ws")}catch(x){return fail("Cannot open hub address")}
    ws=w;w.onopen=()=>{const p=Identity.get();w.send(JSON.stringify({t:"hello",id:p.id,name:p.name,ver:VER,proto:PROTO}))};
    w.onmessage=ev=>{rx=now();let m;try{m=JSON.parse(ev.data)}catch(x){return}
      if(m.t==="welcome"){fails=0;ok=true;set("connected");clearInterval(hb);hb=setInterval(()=>{if(now()-rx>40000){try{w.close()}catch(x){}}else if(w.readyState===1)w.send('{"t":"ping"}')},15000);if(busy)w.send(JSON.stringify({t:"status",busy:true}))}
      else if(m.t==="peers"){peers=new Map((m.peers||[]).filter(okPeer).map(p=>[p.id,cleanP(p)]));E.emit("peers")}
      else if(m.t==="from")E.emit("msg",m.from,m.m);else if(m.t==="error")set("error","Hub rejected this profile ("+m.code+")")};
    w.onclose=()=>{if(ws!==w)return;ws=null;peers=new Map();clearInterval(hb);E.emit("peers");want?fail():set("offline")};w.onerror=()=>{}}
  /* ---- transport B: public MQTT relay, grouped by your Wi‑Fi's public IP (no setup, needs internet) ---- */
  const BROKERS=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081"],te=new TextEncoder(),td=new TextDecoder();
  const u16=n=>[n>>8,n&255],str=s=>{const b=te.encode(s);return[...u16(b.length),...b]};
  const pkt=(type,flags,body)=>{const h=[type<<4|flags];let x=body.length;do{let b=x%128;x=Math.floor(x/128);h.push(x>0?b|128:b)}while(x>0);return new Uint8Array([...h,...body])};
  const h53=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(b>>>0).toString(16).padStart(8,"0")+(a>>>0).toString(16).padStart(8,"0")};
  async function roomId(){const m=String(store.get("room","")).toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,24);if(m)return"g-"+m;let ip="";
    for(const u of["https://api.ipify.org?format=json","https://api64.ipify.org?format=json"]){try{const r=await fetch(u,{cache:"no-store"});ip=String((await r.json()).ip||"");if(ip)break}catch(e){}}
    if(!ip)return"";if(ip.includes(":"))ip=ip.split(":").slice(0,4).join(":");return"w-"+h53("km1|"+ip)}
  const base=()=>"kingsmate/v1/"+rl.room,pubT=id=>base()+"/p/"+id,msgT=id=>base()+"/m/"+id;
  const pubPkt=(topic,payload,retain)=>pkt(3,retain?1:0,[...str(topic),...(typeof payload==="string"?te.encode(payload):payload)]);
  const sendR=b=>{if(rl&&rl.ws&&rl.ws.readyState===1){rl.ws.send(b);return true}return false};
  const presence=()=>{const p=Identity.get();return JSON.stringify({id:p.id,name:p.name,ver:VER,proto:PROTO,busy,t:Date.now()})};
  const refresh=()=>{peers=new Map([...rl.peers.values()].map(e=>[e.p.id,e.p]));E.emit("peers")};
  function startRelay(){clearTimeout(t);clearInterval(hb);if(ws){try{ws.onclose=null;ws.close()}catch(x){}ws=null}mode="relay";rfails=0;set("connecting","Finding players on your Wi‑Fi…");relayOpen(0)}
  function rnext(bi,why){rfails++;if(!rok&&rfails>=BROKERS.length*2){set("unavailable",why||"Could not reach the Wi‑Fi relay. Check your internet connection, or run kingsmate-hub.js for fully offline LAN.");return}set("connecting","Reconnecting…");t=setTimeout(()=>relayOpen(bi+1),1200)}
  async function relayOpen(bi){if(!want||mode!=="relay")return;const me=Identity.get();
    if(!rl||!rl.room){const room=await roomId();if(!room){set("unavailable","Couldn't find your Wi‑Fi group (no internet?). Enter a group code, or run kingsmate-hub.js for offline LAN.");return}rl={room,peers:new Map()}}
    const list=store.get("relay","")?[store.get("relay","")]:BROKERS,url=list[bi%list.length];let w;try{w=new WebSocket(url,"mqtt")}catch(e){return rnext(bi)}
    w.binaryType="arraybuffer";rl.ws=w;rl.buf=new Uint8Array(0);rl.peers=new Map();let got=false;
    w.onopen=()=>{w.send(pkt(1,0,[...str("MQTT"),4,0x26,...u16(40),...str("km-"+h53(me.id+Math.random())),...str(pubT(me.id)),...u16(0)]));setTimeout(()=>{if(!got)try{w.close()}catch(e){}},9000)};
    w.onmessage=ev=>{rx=now();const a=new Uint8Array(ev.data),b=new Uint8Array(rl.buf.length+a.length);b.set(rl.buf);b.set(a,rl.buf.length);rl.buf=b;parse(w,bi,()=>{got=true})};
    w.onclose=()=>{if(!rl||rl.ws!==w)return;clearInterval(rl.ping);clearInterval(rl.pt);rl.ws=null;peers=new Map();rl.peers=new Map();E.emit("peers");want?rnext(bi):set("offline")};w.onerror=()=>{}}
  function parse(w,bi,mark){let b=rl.buf;
    while(b.length>=2){let i=1,len=0,mul=1,d,more=true;
      while(more){if(i>=b.length){more=null;break}d=b[i++];len+=(d&127)*mul;mul*=128;more=!!(d&128);if(i>5){w.close();return}}
      if(more===null||b.length<i+len)break;handle(b[0],b.subarray(i,i+len),w,bi,mark);b=b.subarray(i+len)}
    if(rl)rl.buf=b}
  function handle(h,body,w,bi,mark){const type=h>>4,me=Identity.get();
    if(type===2){if(body[1]!==0)return w.close();mark();rok=true;rfails=0;set("connected");
      w.send(pkt(8,2,[...u16(1),...str(base()+"/p/+"),0,...str(msgT(me.id)),0]));w.send(pubPkt(pubT(me.id),presence(),true));
      clearInterval(rl.ping);clearInterval(rl.pt);rl.ping=setInterval(()=>{if(now()-rx>70000)try{w.close()}catch(e){}else sendR(new Uint8Array([0xC0,0]))},20000);
      rl.pt=setInterval(()=>{sendR(pubPkt(pubT(me.id),presence(),true));let ch=false;for(const[k,e]of rl.peers)if(now()-e.seen>75000){rl.peers.delete(k);ch=true}if(ch)refresh()},25000)}
    else if(type===3){const tl=body[0]<<8|body[1],topic=td.decode(body.subarray(2,2+tl));let off=2+tl;if((h>>1)&3)off+=2;onPub(topic,body.subarray(off),me)}}
  function onPub(topic,payload,me){const parts=topic.split("/"),kind=parts[parts.length-2],id=parts[parts.length-1];let m;
    if(kind==="p"){if(id===me.id)return;if(!payload.length){if(rl.peers.delete(id))refresh();return}
      try{m=JSON.parse(td.decode(payload))}catch(e){return}if(!m||m.id!==id||typeof m.name!=="string"||Math.abs(Date.now()-(+m.t||0))>120000)return;
      rl.peers.set(id,{p:cleanP(m),seen:now()});refresh()}
    else if(kind==="m"&&id===me.id){try{m=JSON.parse(td.decode(payload))}catch(e){return}if(m&&typeof m.f==="string"&&m.f!==me.id)E.emit("msg",m.f,m.m)}}
  return{id:"lan",label:"Wi‑Fi (LAN)",scope:"offline",on:E.on,
    get state(){return state},get reason(){return reason},get connected(){return state==="connected"},get endpoint(){return ep()},get transport(){return mode},
    get room(){return String(store.get("room",""))},
    peers:()=>[...peers.values()],peer:id=>peers.get(id)||null,
    connect(){want=true;if(!ws&&!(rl&&rl.ws))open()},
    disconnect(){want=false;clearTimeout(t);if(ws)ws.close();if(rl&&rl.ws){sendR(pubPkt(pubT(Identity.get().id),new Uint8Array(0),true));rl.ws.close()}set("offline")},
    retry(){fails=0;ok=false;rfails=0;rok=false;want=true;rl=null;open()},
    reconnect(){if(!want)return;if(mode==="relay"){sendR(pubPkt(pubT(Identity.get().id),presence(),true))}else if(ws){quick=true;ws.close()}},
    send(to,m){if(state!=="connected"||!peers.has(to))return false;
      if(mode==="relay")return sendR(pubPkt(msgT(to),JSON.stringify({f:Identity.get().id,m}),false));
      if(!ws||ws.readyState!==1)return false;ws.send(JSON.stringify({t:"to",to,m}));return true},
    setBusy(b){busy=!!b;if(state!=="connected")return;if(mode==="relay")sendR(pubPkt(pubT(Identity.get().id),presence(),true));else if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"status",busy}))},
    setHub(a){store.set("hub",String(a||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,""));this.retry()},
    setRoom(c){store.set("room",String(c||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,24));this.retry()}}}

/* Future server client. Same contract as LanProvider; every network capability is a NO_BACKEND rejection. */
function OnlineProvider(){
  const E=Emitter(),cfg=(window.KM_CONFIG||{}).onlineServer||"",no=()=>Promise.reject(Object.assign(new Error("NO_BACKEND"),{code:"NO_BACKEND"}));
  return{id:"online",label:"Online",scope:"online",on:E.on,
    get state(){return cfg?"not_implemented":"unconfigured"},
    get reason(){return cfg?"A server URL is configured, but this build contains no server client.":"Online play needs a game server. This offline build has none, so there is no online presence, global friend search or matchmaking."},
    connected:false,peers:()=>[],peer:()=>null,connect(){},disconnect(){},retry(){},reconnect(){},send:()=>false,setBusy(){},
    /* ---- backend contract (to implement against a real server) ---- */
    authenticate:no,        // account/session token → server-confirmed playerId
    claimUsername:no,       // server-side uniqueness + moderation (client regex is only a pre-check)
    searchUsername:no,      // global friend search; shareable friend-request links
    presence:no,            // online/offline/in-match for friends
    invite:no,              // server-routed match invitations
    matchmake:no,           // queue + ranked matchmaking (online scope only; offline results never rated)
    resumeSession:no,       // sessionId recovery after disconnect
    submitMove:no           // authoritative move validation + clock on the server
  }}
const providers={lan:LanProvider(),online:OnlineProvider()};

/* ---------- Social: friends & friend requests (never match invitations) ---------- */
const S0=()=>({friends:{},incoming:{},outgoing:{},cool:{},tomb:{},ack:{}});
const Social={d:Object.assign(S0(),store.get("social",{})),lastReq:0,
  save(){store.set("social",this.d);Bus.emit("ui")},
  isFriend(id){return!!this.d.friends[id]},
  status(id){return Net.anyPeer(id)?"lan":"offline"},   // 'online' is reserved for a server provider
  request(peer){const d=this.d,me=Identity.get().id;
    if(!peer||peer.id===me)return{ok:false,reason:"You can't add yourself"};
    if(d.friends[peer.id])return{ok:false,reason:"Already friends"};
    if(d.outgoing[peer.id])return{ok:false,reason:"Request already sent"};
    if(d.cool[peer.id]>now())return{ok:false,reason:"Declined recently — try again later"};
    if(Object.keys(d.outgoing).length>=MAX_OUT)return{ok:false,reason:"Too many pending requests"};
    if(now()-this.lastReq<1500)return{ok:false,reason:"Slow down a moment"};
    this.lastReq=now();
    if(d.incoming[peer.id]){return this.accept(peer.id)}
    d.outgoing[peer.id]={id:peer.id,name:peer.name,at:now(),sent:0};this.deliver(peer.id);this.save();return{ok:true}},
  deliver(id){const o=this.d.outgoing[id];if(o&&Net.sendTo(id,{k:"fr",a:"req",name:Identity.get().name}))o.sent=now()},
  accept(id){const i=this.d.incoming[id];if(!i)return{ok:false,reason:"Request no longer exists"};
    delete this.d.incoming[id];delete this.d.outgoing[id];this.d.friends[id]={id,name:i.name,since:now()};
    if(!Net.sendTo(id,{k:"fr",a:"ok",name:Identity.get().name}))this.d.ack[id]=1;this.save();return{ok:true}},
  reject(id){delete this.d.incoming[id];Net.sendTo(id,{k:"fr",a:"no"});this.save()},
  cancel(id){delete this.d.outgoing[id];Net.sendTo(id,{k:"fr",a:"cancel"});this.save()},
  remove(id){delete this.d.friends[id];if(!Net.sendTo(id,{k:"fr",a:"rm"}))this.d.tomb[id]=1;this.save()},
  onMsg(from,m){const d=this.d;if(from===Identity.get().id)return;const name=cleanName(m.name);
    if(m.a==="req"){if(d.friends[from]){Net.sendTo(from,{k:"fr",a:"ok",name:Identity.get().name});return}
      if(d.outgoing[from]){delete d.outgoing[from];d.friends[from]={id:from,name,since:now()};Net.sendTo(from,{k:"fr",a:"ok",name:Identity.get().name});Net.note(name+" is now your friend");this.save();return}
      if(d.incoming[from]||Object.keys(d.incoming).length>=MAX_IN)return;d.incoming[from]={id:from,name,at:now()};Net.note(name+" sent you a friend request","social");this.save()}
    else if(m.a==="ok"){if(d.outgoing[from]){delete d.outgoing[from];d.friends[from]={id:from,name,since:now()};Net.note(name+" accepted your friend request");this.save()}}
    else if(m.a==="no"){if(d.outgoing[from]){delete d.outgoing[from];d.cool[from]=now()+COOL;this.save()}}
    else if(m.a==="cancel"){if(d.incoming[from]){delete d.incoming[from];this.save()}}
    else if(m.a==="rm"){if(d.friends[from]){delete d.friends[from];this.save()}}},
  /* called whenever presence changes: refresh names, resend anything that could not be delivered earlier */
  flush(){const d=this.d;let ch=false;
    for(const p of Net.allPeers()){const f=d.friends[p.id];if(f&&f.name!==p.name){f.name=p.name;ch=true}
      const o=d.outgoing[p.id];if(o&&now()-o.sent>20000)this.deliver(p.id);
      if(d.tomb[p.id]&&Net.sendTo(p.id,{k:"fr",a:"rm"})){delete d.tomb[p.id];ch=true}
      if(d.ack[p.id]&&Net.sendTo(p.id,{k:"fr",a:"ok",name:Identity.get().name})){delete d.ack[p.id];ch=true}}
    if(ch)this.save()},
  /* future: global username search + shareable friend-request links (need a backend) */
  global:{search:()=>providers.online.searchUsername(),makeShareLink:()=>providers.online.searchUsername()}};

/* ---------- Net: invitations + sessions + history, provider-agnostic ---------- */
const Net={prov:providers.lan,inv:{in:{},out:{}},sess:null,adapter:null,mins:store.get("mins",10),
  allPeers(){return Object.values(providers).flatMap(p=>p.peers())},
  anyPeer(id){return this.allPeers().find(p=>p.id===id)||null},
  provOf(id){return Object.values(providers).find(p=>p.peer(id))||null},
  sendTo(id,m){const p=this.provOf(id);return p?p.send(id,m):false},
  note(t,go){Bus.emit("note",t,go)},
  busy(){return!!this.sess},pendingJoin:null,
  link(){const me=Identity.get(),hub=store.get("hub",""),base=/^https?:$/.test(location.protocol)?location.origin:hub?"http://"+hub:"";return base?base+"/#join="+me.id+"&n="+encodeURIComponent(me.name):""},
  async share(){const u=this.link();if(!u)return this.note("A link needs the LAN hub address");const d={title:"King's Mate",text:Identity.get().name+" invites you to play King's Mate on the same Wi‑Fi",url:u};try{if(navigator.share){await navigator.share(d);return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(u);this.note("Invite link copied")}catch(e){window.prompt("Copy this link",u)}},
  canInvite(prov,p){if(!prov.connected)return"Not connected";if(!prov.peer(p.id))return"Not reachable";if(!compat(p))return"Incompatible version";if(p.busy)return"In a match";if(this.inv.out[p.id])return"Already invited";if(this.busy())return"You are in a match";return""},
  invite(prov,p){const why=this.canInvite(prov,p);if(why)return{ok:false,reason:why};
    const v={id:uid(),sid:uid(),to:p.id,name:p.name,mins:this.mins,exp:now()+INV_TTL,prov:prov.id};
    if(!prov.send(p.id,{k:"inv",id:v.id,sid:v.sid,mins:v.mins,name:Identity.get().name,v:VER,pr:PROTO}))return{ok:false,reason:"Could not reach player"};
    this.inv.out[p.id]=v;Bus.emit("ui");return{ok:true}},
  cancelInvite(id){const v=this.inv.out[id];if(!v)return;delete this.inv.out[id];providers[v.prov].send(id,{k:"inv-x",id:v.id});Bus.emit("ui")},
  accept(from){const v=this.inv.in[from];if(!v||this.busy())return;const prov=providers[v.prov];
    if(!prov.send(from,{k:"inv-yes",id:v.id}))return Net.note("Could not reach "+v.name);
    delete this.inv.in[from];for(const k of Object.keys(this.inv.in))this.decline(k,"busy");
    this.start(prov,"guest",from,v.sid,v.mins,v.name)},
  decline(from,why){const v=this.inv.in[from];if(!v)return;delete this.inv.in[from];providers[v.prov].send(from,{k:"inv-no",id:v.id,why:why||"declined"});Bus.emit("ui")},
  start(prov,role,peer,sid,mins,name){this.sess={sid,role,peer,name,mins,prov,at:now(),att:now(),rated:false,scope:prov.scope};prov.setBusy(true);
    for(const k of Object.keys(this.inv.out))this.cancelInvite(k);UI.hide();this.attach()},
  attach(){const s=this.sess,br=B();if(!s)return;if(!br)return this.note("Engine bridge missing — multiplayer cannot start");
    const a={readyState:"open",send(d){s.prov.send(s.peer,{k:"g",s:s.sid,d})},close(){},onopen:null,onmessage:null,onclose:null};
    this.adapter=a;s.att=now();br.attach(a,s.role==="host",s.mins);a.onopen&&a.onopen()},
  drop(){const a=this.adapter;this.adapter=null;a&&a.onclose&&a.onclose()},
  end(result,reason){const s=this.sess;if(!s)return;this.sess=null;this.adapter=null;s.prov.setBusy(false);
    const h=store.get("history",[]);h.unshift({sid:s.sid,oppId:s.peer,oppName:s.name,mode:s.prov.id,scope:s.scope,rated:false,result,reason,at:now()});store.set("history",h.slice(0,100))},
  onPresence(prov){const s=this.sess;
    for(const k of Object.keys(this.inv.in))if(!prov.peer(k)&&this.inv.in[k].prov===prov.id)delete this.inv.in[k];
    for(const k of Object.keys(this.inv.out))if(!prov.peer(k)&&this.inv.out[k].prov===prov.id){Net.note(this.inv.out[k].name+" is no longer reachable");delete this.inv.out[k]}
    if(s&&s.prov===prov){if(!prov.connected||!prov.peer(s.peer))this.drop();
      else if(s.role==="guest"&&!this.adapter&&B()&&B().inMatch()){this.attach();prov.send(s.peer,{k:"rejoin",s:s.sid})}}
    const j=this.pendingJoin;if(j){if(now()-j.t>90000)this.pendingJoin=null;else if(prov.connected&&prov.peer(j.id)){this.pendingJoin=null;UI.show("lan","play");const r=this.invite(prov,prov.peer(j.id));r.ok||this.note(r.reason)}}
    Social.flush();Bus.emit("ui")},
  onMsg(prov,from,m){if(!m||typeof m!=="object")return;const peer=prov.peer(from)||{ver:m.v,proto:m.pr};
    if(m.k==="fr")return Social.onMsg(from,m);
    if(m.k==="g"){const s=this.sess;if(s&&s.sid===m.s&&s.peer===from&&this.adapter&&this.adapter.onmessage&&typeof m.d==="string")this.adapter.onmessage({data:m.d});return}
    if(m.k==="rejoin"){const s=this.sess;if(s&&s.role==="host"&&s.sid===m.s&&s.peer===from&&B()&&B().inMatch())this.attach();return}
    if(m.k==="inv"){if(this.busy())return prov.send(from,{k:"inv-no",id:m.id,why:"busy"});
      if(!compat(peer))return prov.send(from,{k:"inv-no",id:m.id,why:"version"});
      if(this.inv.in[from]||typeof m.id!=="string"||typeof m.sid!=="string")return;
      const mins=CLOCKS.includes(+m.mins)?+m.mins:10,name=cleanName(m.name);
      this.inv.in[from]={id:m.id,sid:m.sid,from,name,mins,exp:now()+INV_TTL,prov:prov.id};Net.note(name+" invites you to a match","play");Bus.emit("ui");return}
    if(m.k==="inv-x"){const v=this.inv.in[from];if(v&&v.id===m.id){delete this.inv.in[from];Bus.emit("ui")}return}
    if(m.k==="inv-yes"){const v=this.inv.out[from];if(v&&v.id===m.id){delete this.inv.out[from];this.start(prov,"host",from,v.sid,v.mins,v.name)}return}
    if(m.k==="inv-no"){const v=this.inv.out[from];if(v&&v.id===m.id){delete this.inv.out[from];Net.note(v.name+(m.why==="busy"?" is busy":m.why==="version"?" has an incompatible version":" declined"));Bus.emit("ui")}}},
  tick(){let ch=false;for(const k of Object.keys(this.inv.in))if(this.inv.in[k].exp<now()){delete this.inv.in[k];ch=true}
    for(const k of Object.keys(this.inv.out))if(this.inv.out[k].exp<now()){this.cancelInvite(k);ch=true}
    const s=this.sess;if(s&&B()&&!B().inMatch()&&now()-s.att>8000)this.end("left","left");const j=this.pendingJoin;if(j&&now()-j.t>25000&&!providers.lan.peer(j.id)){this.pendingJoin=null;this.note(j.name+" is not on this Wi‑Fi right now")}
    if(ch||UI.open&&(Object.keys(this.inv.in).length||Object.keys(this.inv.out).length))Bus.emit("ui")}};
Object.values(providers).forEach(p=>{p.on("state",()=>{if(Net.sess&&Net.sess.prov===p&&!p.connected)Net.drop();Bus.emit("ui")});p.on("peers",()=>Net.onPresence(p));p.on("msg",(f,m)=>Net.onMsg(p,f,m))});
setInterval(()=>Net.tick(),1000);

/* ---------- Shared UI: one design, two hubs (LAN / MULTIPLAYER). Tabs: PLAY · FRIENDS · ADD FRIENDS · REQUESTS ---------- */
const h=(t,a,...c)=>{const e=document.createElement(t);for(const k in a||{}){const v=a[k];if(k==="class")e.className=v;else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),v);else if(v!=null&&v!==false)e.setAttribute(k,v===true?"":v)}c.flat(9).forEach(x=>x!=null&&x!==false&&e.append(x.nodeType?x:document.createTextNode(String(x))));return e};
const IC={play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',friends:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2c2.8.2 4.5 2.300 4.5 5.300"/>',add:'<circle cx="10" cy="8" r="3.5"/><path d="M3 20c0-3.800 3-6.500 7-6.500s7 2.700 7 6.500M19 6v6M16 9h6"/>',req:'<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7.500h14M5 16.500h14"/>',lan:'<rect x="4" y="3" width="16" height="12" rx="2"/><path d="M8 15v3h8v-3M9 7v4M12 7v4M15 7v4M12 18v3"/>',back:'<path d="M15 5l-7 7 7 7"/>',edit:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',link:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.500a10 10 0 0 1 14 0M8.500 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.500" r="1"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>'};
const ico=(k,s=22)=>{const e=document.createElement("span");e.className="ico";e.innerHTML='<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+"</svg>";return e};
const css=`#km{position:fixed;inset:0;z-index:100001;display:none;flex-direction:column;background:radial-gradient(120% 80% at 15% 0,#2b1e0c 0,#0e0a05 55%,#080604 100%);color:#e8dcc0;font:15px/1.35 system-ui,-apple-system,sans-serif;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);user-select:none;-webkit-user-select:none}
#km *{box-sizing:border-box}#km button,#km input{font:inherit;color:inherit}#km .ico{display:inline-flex;flex:none}
#km .kt{display:flex;align-items:center;gap:12px;min-height:58px;padding:0 14px;background:linear-gradient(#1a130a,#100b06);border-bottom:1px solid #4a3a16}
#km .kt .ttl{display:flex;align-items:center;gap:10px;font-weight:800;letter-spacing:.2em;font-size:17px;color:#f3d98a}#km .kt .ttl small{display:block;font:600 10px system-ui;letter-spacing:.16em;color:#9d8a5c}#km .sp{flex:1}
#km .bk{width:44px;height:44px;display:grid;place-items:center;background:#241a0c;border:0;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);cursor:pointer}
#km .pill{display:flex;align-items:center;gap:8px;padding:6px 12px;border:1px solid #4a3a16;border-radius:20px;font-size:12px;font-weight:700;letter-spacing:.08em;background:#120d07;text-transform:uppercase}
#km .me{display:flex;align-items:center;gap:10px;background:#1c140a;border:0;padding:4px 14px 4px 6px;cursor:pointer;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 100%,0 100%);min-height:44px}#km .me b{font-size:14px}#km .me small{display:block;color:#9d8a5c;font-size:10px;letter-spacing:.1em}
#km .main{flex:1;display:flex;min-height:0}#km .rail{width:216px;flex:none;display:flex;flex-direction:column;gap:8px;padding:14px 12px;background:#0d0905;border-right:1px solid #3a2d12}
#km .ktb{position:relative;display:flex;align-items:center;gap:12px;min-height:54px;padding:0 16px;background:#1a130a;border:0;color:#b9a574;font-weight:800;letter-spacing:.1em;font-size:13px;text-align:left;cursor:pointer;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 100%,12px 100%,0 calc(100% - 12px));box-shadow:inset 3px 0 0 transparent}
#km .ktb.on{background:linear-gradient(90deg,#d9b04e,#8f6a1e);color:#1b1206}#km .ktb .bg{margin-left:auto;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#d9453a;color:#fff;font-size:12px;display:grid;place-items:center}
#km .kpane{flex:1;min-width:0;overflow:auto;padding:16px 22px 28px;-webkit-overflow-scrolling:touch}#km .kpane>*{max-width:760px;margin-left:auto;margin-right:auto}
#km .sh{display:flex;align-items:center;gap:10px;margin:18px auto 6px;font:800 12px system-ui;letter-spacing:.18em;color:#d3b05a;text-transform:uppercase}#km .sh:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#5a461a,transparent)}#km .sh:first-child{margin-top:2px}
#km .rw{display:flex;align-items:center;gap:12px;padding:10px 14px 10px 12px;margin:7px auto;background:linear-gradient(90deg,#1f160a,#130e07);border-left:3px solid #8a6a24;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%)}
#km .rw.hot{border-left-color:#f3d98a;background:linear-gradient(90deg,#3a2a0e,#1a1208)}#km .rw .n{flex:1;min-width:0}#km .rw b{display:flex;align-items:center;gap:8px;font-size:16px;overflow:hidden;white-space:nowrap}#km .rw b span:first-child{overflow:hidden;text-overflow:ellipsis}
#km .ktag{font:800 9px system-ui;letter-spacing:.12em;padding:2px 6px;background:#3a2d12;color:#f3d98a;flex:none}#km .st{display:flex;align-items:center;gap:6px;font-size:12px;color:#a8987a;margin-top:2px}#km .dot{width:9px;height:9px;border-radius:50%;background:#6b6250;flex:none}
#km .dot.on{background:#4ade80;box-shadow:0 0 8px #4ade80aa}#km .dot.off{background:#ef4444}#km .dot.busy{background:#f59e0b}
#km .av{width:44px;height:44px;flex:none;display:grid;place-items:center;font-weight:800;font-size:18px;color:#fff;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}
#km .kbt{min-height:44px;min-width:88px;padding:0 20px;border:0;background:#2a1e0d;color:#f3d98a;font:800 12px system-ui;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;clip-path:polygon(9px 0,100% 0,calc(100% - 9px) 100%,0 100%);flex:none}
#km .kbt.pri{background:linear-gradient(90deg,#f0cf74,#b8892a);color:#1b1206}#km .kbt.dng{background:#3a1512;color:#ff9b8f}#km .kbt.on{background:#f3d98a;color:#1b1206}#km .kbt:disabled{opacity:.4;cursor:default}
#km .kbt:focus-visible,#km .ktb:focus-visible,#km .me:focus-visible,#km .bk:focus-visible,#km input:focus-visible{outline:2px solid #fff4c4;outline-offset:2px}
#km .krow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#km .em{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:36px 12px;color:#a8987a}#km .em .ico{color:#6b5724}#km .em h3{margin:0;font:800 15px system-ui;letter-spacing:.14em;color:#e8dcc0}#km .em p{margin:0;max-width:420px}
#km input{min-height:44px;padding:0 14px;border:1px solid #5b4a22;background:#0d0905;flex:1;min-width:0;border-radius:0;clip-path:polygon(9px 0,100% 0,calc(100% - 9px) 100%,0 100%)}
#km .md{position:absolute;inset:0;background:#000d;display:grid;place-items:center;padding:16px;z-index:5}#km .bx{width:min(400px,100%);padding:20px;background:linear-gradient(#1d150a,#120d07);border:1px solid #6b5420;display:flex;flex-direction:column;gap:12px}#km .bx h3{margin:0;font:800 15px system-ui;letter-spacing:.14em;color:#f3d98a}#km .bx p{margin:0;color:#bcae8c}
#km .sp2{width:46px;height:46px;border:4px solid #3a2d12;border-top-color:#f3d98a;border-radius:50%;animation:kmr 1s linear infinite}@keyframes kmr{to{transform:rotate(360deg)}}
@media(max-width:700px),(orientation:portrait){#km .main{flex-direction:column-reverse}#km .rail{width:auto;flex-direction:row;padding:8px;gap:6px;border-right:0;border-top:1px solid #3a2d12}#km .ktb{flex:1;flex-direction:column;justify-content:center;gap:2px;padding:0 2px;font-size:10px;letter-spacing:.04em;min-height:56px;text-align:center;clip-path:none}#km .ktb .bg{position:absolute;top:4px;right:6px;margin:0;min-width:18px;height:18px;font-size:10px}#km .kpane{padding:12px 12px 20px}#km .pill span.t{display:none}#km .me small{display:none}}
#kmt{position:fixed;z-index:100002;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 8px);display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;font:14px system-ui,sans-serif}
#kmt>*{pointer-events:auto;width:min(440px,94vw);background:linear-gradient(90deg,#2a1e0d,#150f08);border-left:3px solid #f3d98a;padding:8px 10px;color:#f3e6c0;display:flex;align-items:center;gap:8px}#kmt .n{flex:1;min-width:0}#kmt b{display:block}#kmt small{color:#bcae8c}
#kmt button{min-height:40px;padding:0 14px;border:0;background:#2a1e0d;color:#f3d98a;font:800 12px system-ui;letter-spacing:.08em;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}#kmt button.pri{background:linear-gradient(90deg,#f0cf74,#b8892a);color:#1b1206}`;
const hue=id=>{let x=0;for(const c of String(id))x=(x*31+c.charCodeAt(0))%360;return x};
const UI={root:null,open:false,mode:"lan",tab:"play",modal:null,
  meta(){const X=this.mode==="online"&&EXT.online;if(X)return X.meta();return this.mode==="lan"?{t:"LAN",i:"lan",s:"Same Wi‑Fi"}:{t:"MULTIPLAYER",i:"globe",s:"Online"}},prov(){return providers[this.mode]},
  init(){if(this.root)return;document.head.append(h("style",{id:"km-css"},css));this.root=h("div",{id:"km",role:"dialog","aria-label":"Multiplayer"});this.tw=h("div",{id:"kmt"});document.body.append(this.root,this.tw);
    this.root.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();this.modal?(this.modal=null,this.render()):this.hide()}else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();e.stopPropagation();this.move(e.key==="ArrowDown"?1:-1)}else e.stopPropagation()},true);
    Bus.on("ui",()=>this.render());Bus.on("note",(t,go)=>this.toast(t,go))},
  show(mode,tab){this.init();if(mode)this.mode=mode;if(tab)this.tab=tab;const p=this.prov();if(this.mode==="lan"&&!p.connected&&p.state!=="connecting")p.retry();if(this.mode==="online"&&EXT.online&&EXT.online.onShow)EXT.online.onShow();this.open=true;this.root.style.display="flex";this.render();this.pad();setTimeout(()=>{const b=this.root.querySelector(".ktb.kon");b&&b.focus()},30)},
  hide(){if(!this.root)return;this.open=false;this.modal=null;this.root.style.display="none";this.render()},
  move(d){const l=[...this.root.querySelectorAll("button:not([disabled]),input:not([disabled])")];if(!l.length)return;const i=l.indexOf(document.activeElement);l[(i+d+l.length)%l.length].focus()},
  pad(){if(this.padOn)return;this.padOn=true;const loop=()=>{if(!this.open){this.padOn=false;return}const g=navigator.getGamepads?navigator.getGamepads():[];for(const p of g){if(!p)continue;const b=i=>p.buttons[i]&&p.buttons[i].pressed,s={u:b(12)||p.axes[1]<-.6,d:b(13)||p.axes[1]>.6,a:b(0),b:b(1)},o=this.gp||{};
      if(s.u&&!o.u)this.move(-1);if(s.d&&!o.d)this.move(1);if(s.a&&!o.a&&document.activeElement)document.activeElement.click();if(s.b&&!o.b)this.hide();this.gp=s;break}requestAnimationFrame(loop)};requestAnimationFrame(loop)},
  toast(t,go){this.init();const e=h("div",{},h("span",{class:"n"},t),go?h("button",{onclick:()=>{e.remove();this.show(go==="social"?this.mode:"lan",go==="social"?"req":"play")}},"Open"):null,h("button",{onclick:()=>e.remove()},"✕"));this.tw.append(e);setTimeout(()=>e.remove(),5000)},
  /* ---- shared components ---- */
  presence(id){const p=this.prov();if(!p.connected)return"unknown";const q=p.peer(id);return q?(q.busy?"busy":"online"):"offline"},
  st(s,extra){const m={online:["kon","Online"],offline:["off","Offline"],busy:["busy","In a match"],unknown:["","Not connected"],ver:["busy",extra||"Different version"]}[s];return h("div",{class:"st"},h("span",{class:"dot "+m[0]}),m[1])},
  av(p){return h("div",{class:"av",style:"background:hsl("+hue(p.id)+",42%,34%)"},(p.name||"?")[0].toUpperCase())},
  row(p,{tag,st,acts,hot}){return h("div",{class:"rw"+(hot?" hot":"")},this.av(p),h("div",{class:"n"},h("b",{},h("span",{},p.name),tag?h("span",{class:"ktag"},tag):null),st),acts||null)},
  btn(t,o){return h("button",Object.assign({class:"kbt"},o.a||{},{onclick:o.f,disabled:!!o.d,title:o.title||null}),t)},
  sh(t,n){return h("div",{class:"sh"},t,n!=null?" · "+n:"")},
  empty(k,t,p,extra){return h("div",{class:"em"},ico(k,54),h("h3",{},t),p?h("p",{},p):null,extra||null)},
  inviteRow(v){return this.row({id:v.from,name:v.name},{hot:1,tag:"INVITE",st:h("div",{class:"st"},"Wants to play · "+v.mins+" min · "+Math.max(0,Math.ceil((v.exp-now())/1000))+"s"),acts:[this.btn("Accept",{a:{class:"kbt kpri","data-f":"ia"+v.from},f:()=>Net.accept(v.from)}),this.btn("Decline",{a:{"data-f":"id"+v.from},f:()=>Net.decline(v.from)})]})},
  down(p){const lan=this.mode==="lan";return h("div",{},this.empty(lan?"lan":"globe",lan?"NOT CONNECTED":"SERVER NOT AVAILABLE",p.reason||(p.state==="connecting"?"Connecting…":""),
    lan?h("div",{class:"krow",style:"width:100%;max-width:460px"},this.roomInput(p)):null),h("div",{class:"krow",style:"justify-content:center"},this.btn("Enter a room code",{a:{"data-f":"man"},f:()=>{this.hide();B()&&B().legacy(!lan)}})))},
  roomInput(p){const i=h("input",{placeholder:"Group code (same on both devices)",value:p.room,maxlength:24,autocapitalize:"off",spellcheck:"false"});return[i,this.btn("Join",{a:{class:"kbt kpri","data-f":"room"},f:()=>p.setRoom(i.value)}),this.btn("Retry",{a:{"data-f":"retry"},f:()=>p.retry()})]},
  hubInput(p){const i=h("input",{placeholder:"Hub address  192.168.1.20:8787",value:store.get("hub",""),autocapitalize:"off",spellcheck:"false"});return[i,this.btn("Connect",{a:{class:"kbt kpri","data-f":"hub"},f:()=>p.setHub(i.value)}),this.btn("Retry",{a:{"data-f":"retry"},f:()=>p.retry()})]},
  /* ---- tabs ---- */
  tabs(){if(this.mode==="online"&&EXT.online)return EXT.online.tabs();const p=this.prov(),d=Social.d,nIn=Object.keys(Net.inv.in).length,nReq=Object.keys(d.incoming).length;return[["play","PLAY","play",nIn],["friends","FRIENDS","friends",0],["add","ADD FRIENDS","add",0],["req","REQUESTS","req",nReq]]},
  play(){const p=this.prov(),o=[],ins=Object.values(Net.inv.in);ins.forEach(v=>o.push(this.inviteRow(v)));
    o.push(h("div",{class:"sh"},"Match clock"),h("div",{class:"krow"},CLOCKS.map(m=>this.btn(m+" min",{a:{class:"kbt"+(Net.mins===m?" kon":""),"data-f":"c"+m},f:()=>{Net.mins=m;store.set("mins",m);this.render()}}))));
    if(!p.connected)return o.concat(this.down(p));
    const ps=p.peers().slice().sort((a,b)=>(Social.isFriend(b.id)-Social.isFriend(a.id))||a.name.localeCompare(b.name)),offF=Object.values(Social.d.friends).filter(f=>!p.peer(f.id));
    o.push(this.sh(this.mode==="lan"?"On your Wi‑Fi":"Online",ps.length));
    if(!ps.length)o.push(this.empty(this.mode==="lan"?"wifi":"friends","NOBODY ELSE ONLINE","Open the game on another device on this Wi‑Fi and they will show up here.",this.mode==="lan"?this.btn("Can't see someone? Use a group code",{a:{"data-f":"grp"},f:()=>{this.modal={k:"room"};this.render()}}):null));
    for(const q of ps){const why=Net.canInvite(p,q),inc=!compat(q);o.push(this.row(q,{tag:Social.isFriend(q.id)?"FRIEND":"",st:inc?this.st("ver","Different version (v"+q.ver+")"):this.st(q.busy?"busy":"online"),
      acts:this.btn(Net.inv.out[q.id]?"Invited":"Invite",{a:{class:"kbt kpri","data-f":"iv"+q.id},d:!!why,title:why,f:()=>{const r=Net.invite(p,q);r.ok||Net.note(r.reason)}})}))}
    if(offF.length){o.push(this.sh("Offline friends",offF.length));for(const f of offF)o.push(this.row(f,{tag:"FRIEND",st:this.st("offline"),acts:this.btn("Invite",{a:{"data-f":"io"+f.id},f:()=>{this.modal={k:"offline",p:f};this.render()}})}))}
    return o},
  friends(){const p=this.prov(),fr=Object.values(Social.d.friends),o=[];const rank={online:0,busy:1,offline:2,unknown:3};fr.sort((a,b)=>rank[this.presence(a.id)]-rank[this.presence(b.id)]||a.name.localeCompare(b.name));
    o.push(this.sh("Friends",fr.length?fr.filter(f=>this.presence(f.id)==="online"||this.presence(f.id)==="busy").length+" / "+fr.length+" online":0));
    if(!fr.length)return o.concat(this.empty("friends","NO FRIENDS YET","Players you add show up here, in both LAN and Multiplayer.",this.btn("Find players",{a:{class:"kbt kpri"},f:()=>{this.tab="add";this.render()}})));
    for(const f of fr)o.push(this.row(f,{st:this.st(this.presence(f.id)),acts:this.btn("Remove",{a:{class:"kbt dng","data-f":"rm"+f.id},f:()=>{this.modal={k:"remove",p:f};this.render()}})}));return o},
  add(){const p=this.prov(),d=Social.d,o=[];o.push(this.sh(this.mode==="lan"?"Nearby on Wi‑Fi":"Players online"));
    if(!p.connected)o.push(this.down(p));else{const c=p.peers().filter(q=>!Social.isFriend(q.id));if(!c.length)o.push(this.empty("add","NO NEW PLAYERS","Everyone here is already your friend, or nobody else is connected."));
      for(const q of c){const sent=!!d.outgoing[q.id],got=!!d.incoming[q.id];o.push(this.row(q,{st:this.st(q.busy?"busy":"online"),acts:got?this.btn("Accept",{a:{class:"kbt kpri","data-f":"aa"+q.id},f:()=>Social.accept(q.id)}):this.btn(sent?"Sent":"Add",{a:{class:"kbt kpri","data-f":"af"+q.id},d:sent,f:()=>{const r=Social.request(q);r.ok||Net.note(r.reason)}})}))}}
    o.push(this.sh("Find by username"),h("div",{class:"krow"},h("input",{placeholder:"Username",disabled:true}),this.btn("Search",{d:true})),h("div",{class:"st",style:"margin-top:6px"},"Global search and friend-request links need the online server."));return o},
  req(){const d=Social.d,o=[],i=Object.values(d.incoming),u=Object.values(d.outgoing);o.push(this.sh("Incoming",i.length));if(!i.length)o.push(h("div",{class:"st"},"No incoming requests."));
    for(const q of i)o.push(this.row(q,{hot:1,st:h("div",{class:"st"},"Wants to be your friend"),acts:[this.btn("Accept",{a:{class:"kbt kpri","data-f":"ra"+q.id},f:()=>Social.accept(q.id)}),this.btn("Reject",{a:{"data-f":"rr"+q.id},f:()=>Social.reject(q.id)})]}));
    o.push(this.sh("Sent",u.length));if(!u.length)o.push(h("div",{class:"st"},"No pending requests."));
    for(const q of u)o.push(this.row(q,{st:h("div",{class:"st"},this.presence(q.id)==="online"?"Waiting for reply":"Delivered when they are back online"),acts:this.btn("Cancel",{a:{"data-f":"rc"+q.id},f:()=>Social.cancel(q.id)})}));return o},
  /* ---- modals ---- */
  sheet(){const m=this.modal;if(!m)return null;const close=()=>{this.modal=null;this.render()},box=(...c)=>h("div",{class:"md"},h("div",{class:"bx"},...c));
    if(m.k==="ext"&&EXT.online)return EXT.online.sheet(m,this,{close,box});
    if(m.k==="name"){const inp=h("input",{maxlength:14,value:Identity.get().name,autocapitalize:"off",spellcheck:"false"}),msg=h("p",{style:"color:#ff9b8f"}),go=()=>{const r=Identity.setName(inp.value);if(r.ok)close();else msg.textContent=r.reason};inp.addEventListener("keydown",e=>{if(e.key==="Enter")go()});
      return box(h("h3",{},"YOUR PLAYER NAME"),inp,msg,h("p",{},"Up to 14 characters: letters, numbers, _ # @ -   e.g. Knight_21, Chess@Pro, Player#007"),h("div",{class:"krow"},this.btn("Save",{a:{class:"kbt kpri"},f:go}),this.btn("Cancel",{f:close})))}
    if(m.k==="room"){const p=providers.lan,inp=h("input",{maxlength:24,value:p.room,placeholder:"e.g. chess42",autocapitalize:"off",spellcheck:"false"});
      return box(h("h3",{},"GROUP CODE"),h("p",{},"Type the same code on every device to see each other even if the Wi‑Fi doesn't match (different network, mobile data). Leave empty to use your Wi‑Fi automatically."),inp,h("div",{class:"krow"},this.btn("Save",{a:{class:"kbt kpri"},f:()=>{p.setRoom(inp.value);close()}}),this.btn("Cancel",{f:close})))}
    if(m.k==="remove")return box(h("h3",{},"REMOVE FRIEND?"),h("p",{},m.p.name+" will be removed from your friends in LAN and Multiplayer."),h("div",{class:"krow"},this.btn("Remove",{a:{class:"kbt dng"},f:()=>{Social.remove(m.p.id);close()}}),this.btn("Cancel",{f:close})));
    if(m.k==="offline"){const can=this.mode==="lan"&&Net.link();return box(h("h3",{},m.p.name.toUpperCase()+" IS OFFLINE"),h("p",{},this.mode==="lan"?"They can't get an in-game invite right now. Send them a link instead — when they open it on this Wi‑Fi, they will invite you straight into a match.":"Invite links for online play need the online server, which this offline build doesn't have."),
      h("div",{class:"krow"},this.btn("Send invite link",{a:{class:"kbt kpri"},d:!can,f:()=>{Net.share();close()}}),this.btn("Close",{f:close})),can||this.mode!=="lan"?null:h("p",{},"A link needs the LAN hub address: open the game from the hub (http://…) first."))}
    return null},
  waiting(){const v=Object.values(Net.inv.out)[0];return v?h("div",{class:"md"},h("div",{class:"bx",style:"align-items:center;text-align:center"},h("div",{class:"sp2"}),h("h3",{},"WAITING FOR "+v.name.toUpperCase()),h("p",{},"Invitation sent · "+v.mins+" min · "+Math.max(0,Math.ceil((v.exp-now())/1000))+"s"),this.btn("Cancel",{a:{"data-f":"ic"},f:()=>Net.cancelInvite(v.to)}))):null},
  render(){if(!this.root)return;this.renderToasts();if(!this.open)return;const r=this.root;if(r.contains(document.activeElement)&&(document.activeElement.tagName==="INPUT"||this.modal&&this.modal.k==="name"&&r.querySelector(".md")))return;
    const f=document.activeElement&&document.activeElement.getAttribute&&document.activeElement.getAttribute("data-f"),sc=r.querySelector(".kpane"),top=sc?sc.scrollTop:0,m=this.meta(),p=this.prov(),me=this.mode==="online"&&EXT.online?EXT.online.me():Identity.get();
    let dot=p.connected?"kon":p.state==="connecting"?"busy":"off",lab={connected:p.transport==="relay"?"Connected · relay":"Connected",connecting:"Connecting",offline:"Offline",unavailable:"Not connected",error:"Error",unconfigured:"No server",not_implemented:"No server"}[p.state]||p.state;
    if(this.mode==="online"&&EXT.online){const q=EXT.online.pill();dot=q.dot;lab=q.label}
    r.replaceChildren(h("div",{class:"kt"},h("button",{class:"bk","data-f":"back","aria-label":"Back",onclick:()=>this.hide()},ico("back")),h("div",{class:"ttl"},ico(m.i,28),h("div",{},m.t,h("small",{},m.s))),h("div",{class:"sp"}),h("div",{class:"pill"},h("span",{class:"dot "+dot}),h("span",{class:"t"},lab)),
        h("button",{class:"me","data-f":"name","aria-label":"Edit name",onclick:()=>{this.modal=this.mode==="online"&&EXT.online?{k:"ext",x:"profile-edit"}:{k:"name"};this.render()}},h("div",{class:"av",style:"width:36px;height:36px;font-size:15px;background:hsl("+hue(me.id)+",42%,34%)"},me.name[0].toUpperCase()),h("div",{},h("b",{},me.name),h("small",{},me.label||"EDIT NAME")))),
      h("div",{class:"main"},h("div",{class:"rail"},this.tabs().map(([k,t,i,n])=>h("button",{class:"ktb"+(this.tab===k?" kon":""),"data-f":"t"+k,onclick:()=>{this.tab=k;this.render()}},ico(i),t,n?h("span",{class:"bg"},n):null))),h("div",{class:"kpane"},this.mode==="online"&&EXT.online?EXT.online.pane(this.tab,this):(this[this.tab]||this.play).call(this))),this.sheet()||"",this.waiting()||"");
    const np=r.querySelector(".kpane");if(np)np.scrollTop=top;if(f){const e=r.querySelector('[data-f="'+f+'"]');e&&e.focus()}},
  renderToasts(){[...this.tw.querySelectorAll("[data-inv]")].forEach(x=>x.remove());if(this.open)return;
    for(const v of Object.values(Net.inv.in)){const e=h("div",{"data-inv":"1"},h("span",{class:"n"},h("b",{},v.name+" invites you"),h("small",{},v.mins+" min match")),h("button",{class:"kpri",onclick:()=>Net.accept(v.from)},"Accept"),h("button",{onclick:()=>Net.decline(v.from)},"Decline"));this.tw.prepend(e)}}};

/* ---------- Entry points: LAN and MULTIPLAYER are separate main-menu entries ---------- */
document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("[data-a=kmLAN],[data-a=kmMP],[data-a=lan],[data-a=onl]");if(!t)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const a=t.dataset.a;UI.show(a==="kmMP"||a==="onl"?"online":"lan","play")},true);
function boot(){UI.init();document.head.append(h("style",{id:"km-menu-css"},".m-lan{background-image:linear-gradient(180deg,rgba(24,86,120,.55),rgba(5,16,24,.82)),repeating-conic-gradient(rgba(255,255,255,.06) 0 25%,transparent 0 50%);background-size:auto,40px 40px}.m-lan .emb svg{filter:drop-shadow(0 0 16px rgba(90,190,255,.45))}@media(min-width:701px) and (orientation:landscape){.modes{grid-template-columns:repeat(5,minmax(0,1fr))!important}}"));const L=providers.lan,hs=/^#join=([\w-]{8,64})(?:&n=([^&]*))?/.exec(location.hash||"");
  if(hs){let n="";try{n=decodeURIComponent(hs[2]||"")}catch(x){}Net.pendingJoin={id:hs[1],name:cleanName(n),t:now()};try{history.replaceState(null,"",location.pathname+location.search)}catch(x){}}
  if(store.get("hub",""))L.connect();else if(/^https?:$/.test(location.protocol))fetch("/health",{cache:"no-store"}).then(r=>r.json()).then(j=>{j&&j.kmHub&&L.connect()}).catch(()=>{});if(Net.pendingJoin)UI.show("lan","play");
  const br=B();if(br)br.onEnd=(msg,win)=>{const me=br.me&&br.me();Net.end(win==null?"draw":win===me?"win":"loss",String(msg||"").slice(0,80))}}
window.KM={version:VER,proto:PROTO,Identity,Social,Net,providers,UI,compat,Bus,ext:EXT,x:{h,ico,hue,store,CLOCKS,cleanName,now,IC},open:(m,t)=>UI.show(m,t),history:()=>store.get("history",[])};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
