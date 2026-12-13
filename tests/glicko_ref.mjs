// Reference Glicko-2 implementation straight from Glickman's paper (rating period with any number of games).
export function glicko2(r, rd, vol, games, tau = 0.5) {
  const q = 173.7178, mu = (r - 1500) / q, phi = rd / q;
  const g = (p) => 1 / Math.sqrt(1 + (3 * p * p) / Math.PI ** 2);
  const E = (m, mj, pj) => 1 / (1 + Math.exp(-g(pj) * (m - mj)));
  let v = 0, d = 0;
  for (const [ro, rdo, s] of games) {
    const mj = (ro - 1500) / q, pj = rdo / q, e = E(mu, mj, pj);
    v += g(pj) ** 2 * e * (1 - e); d += g(pj) * (s - e);
  }
  v = 1 / v; const delta = v * d, a = Math.log(vol * vol);
  const f = (x) => (Math.exp(x) * (delta * delta - phi * phi - v - Math.exp(x))) / (2 * (phi * phi + v + Math.exp(x)) ** 2) - (x - a) / (tau * tau);
  let A = a, B;
  if (delta * delta > phi * phi + v) B = Math.log(delta * delta - phi * phi - v);
  else { let k = 1; while (f(a - k * tau) < 0) k++; B = a - k * tau; }
  let fA = f(A), fB = f(B);
  while (Math.abs(B - A) > 1e-6) { const C = A + ((A - B) * fA) / (fB - fA), fC = f(C); if (fC * fB <= 0) { A = B; fA = fB; } else fA /= 2; B = C; fB = fC; }
  const nv = Math.exp(A / 2), ps = Math.sqrt(phi * phi + nv * nv), pn = 1 / Math.sqrt(1 / (ps * ps) + 1 / v);
  const mn = mu + pn * pn * d;
  return { r: q * mn + 1500, rd: q * pn, vol: nv };
}
