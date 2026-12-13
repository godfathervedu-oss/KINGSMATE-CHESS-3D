/* Read-only live viewer for public matches. Uses the server's FEN + broadcast moves; it has no engine access and no way to submit moves
   (the server also refuses: spectators are not participants and Realtime INSERT is denied for them). */
(() => {
  "use strict";
  const O = window.KMOnline; if (!O) return;
  const G = { K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙", k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
  const S = O.spectator = { cur: null };
  const fenToGrid = (fen) => { const g = []; fen.split(" ")[0].split("/").forEach((row) => { const r = []; for (const c of row) { if (/\d/.test(c)) for (let i = 0; i < +c; i++) r.push(""); else r.push(c); } g.push(r); }); return g; };
  S.fenToGrid = fenToGrid;
  const fmt = (ms) => { ms = Math.max(0, ms); const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  S.open = async (id) => {
    S.close(); const st = await O.rpc("spectate_match", { p_match: id }); O.noteServerTime(st.server_ms);
    const c = S.cur = { id, st, w: st.w_ms, b: st.b_ms, turn: st.turn, at: Date.now(), fen: st.fen, over: st.status !== "active", result: st.result };
    const root = document.createElement("div"); root.className = "kspec"; root.innerHTML = '<div class="clk"><span id="ks-b"></span><b id="ks-n"></b></div><div class="bd" id="ks-bd"></div><div class="clk"><span id="ks-w"></span><span id="ks-m" style="font:600 14px system-ui"></span></div><button id="ks-x">Stop watching</button>';
    document.body.appendChild(root); c.root = root; root.querySelector("#ks-x").onclick = S.close;
    c.sub = await O.subscribe("match:" + id, { move: (p) => { if (p.ply > (c.ply || st.ply)) { c.ply = p.ply; c.fen = p.fen; c.w = p.w_ms; c.b = p.b_ms; c.turn = p.by === "w" ? "b" : "w"; c.at = Date.now(); S.paint(); } },
      ended: async () => { try { const f = await O.rpc("spectate_match", { p_match: id }); c.over = true; c.result = f.result; } catch (e) { c.over = true; } S.paint(); } }, {});
    c.tick = setInterval(S.paint, 500); S.paint();
  };
  S.paint = () => {
    const c = S.cur; if (!c) return; const r = c.root, g = fenToGrid(c.fen), bd = r.querySelector("#ks-bd"); bd.textContent = "";
    g.forEach((row, y) => row.forEach((p, x) => { const d = document.createElement("div"); d.className = (x + y) % 2 ? "d" : "l"; if (p) { d.textContent = G[p]; d.className += p === p.toUpperCase() ? " wp" : " bp"; } bd.appendChild(d); }));
    const el = c.over ? 0 : Date.now() - c.at; r.querySelector("#ks-w").textContent = "White " + fmt(c.w - (c.turn === "w" ? el : 0)); r.querySelector("#ks-b").textContent = "Black " + fmt(c.b - (c.turn === "b" ? el : 0));
    r.querySelector("#ks-n").textContent = c.st.black.username + " (Black)"; r.querySelector("#ks-m").textContent = c.over ? "Finished " + (c.result || "") : (c.turn === "w" ? "White" : "Black") + " to move · " + c.st.white.username + " (White)";
  };
  S.close = () => { const c = S.cur; if (!c) return; clearInterval(c.tick); try { c.sub && c.sub.unsubscribe(); } catch (e) { /* closed */ } c.root.remove(); S.cur = null; };
})();
