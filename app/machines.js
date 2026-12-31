/* Les machines à manipuler, dessinées avec le kit isométrique d'Anatomy (voir iso-kit.js).
   Chaque machine : { titre, hauteur, monte(boite) }. Monde : x et y au sol, z vers le haut ; le lecteur regarde depuis +x, +y. */
import * as k from './iso-kit.js';
const S = k.solidSvg, L = k.lineSvg, D = k.dotsSvg, W = 360;
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fr = (v, n = 1) => v.toLocaleString('fr-FR', { minimumFractionDigits: n, maximumFractionDigits: n });
const borne = (v, a, b) => Math.min(b, Math.max(a, v)), doux = t => t * t * (3 - 2 * t);
const prof = (p, P) => k.depthOf(p, P), tri = (a, P) => [...a].sort((u, v) => prof([u[0], u[1], 0], P) - prof([v[0], v[1], 0], P));
const face = (pts, P, n) => `<path class="iso-shade" data-shade="${n}" d="${k.pathOf(pts.map(p => k.iso(p, P)), true)}"/>`;
const texte = (at, z, P, t, size = 9, tone = 'hi') => k.faceTextSvg(k.topMatrix(at, z, P, 'x'), t, { size, tone, anchor: 'middle' });

/* socle commun : pieds, plaque biseautée, rainure, vis, plaque signalétique */
function socle(p, P, h = 10) {
  const o = [`<path class="iso-halo" d="${k.haloOf(p, -h - 5, h, P)}"/>`];
  for (const [x, y] of tri(k.corners(p, 18), P)) o.push(S(k.cylinder(x, y, 7, -h - 5, 1.6, P, 24), { tone: 'lo' }), S(k.cylinder(x, y, 5.4, -h - 3.4, 3.4, P, 24), { tone: 'mid' }));
  o.push(S(k.slabOf(p, -h, h, P, 8, 1.4), { tone: 'mid' }), L(k.planOutline(k.insetPlan(p, 4), 0, P), { tone: 'lo' }));
  const v = k.corners(p, 9); o.push(L(v.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(''), { tone: 'mid' }), D(v.map(([x, y]) => k.iso([x, y, 0], P)), { size: .7 }));
  return o.join('');
}
function regle(x0, x1, y, pas, P, tous = 5) { // réglette graduée
  const r = { x: x0 - 4, y, w: x1 - x0 + 8, d: 9, r: 1.2 }, t = k.topTicks(x0, x1, pas, tous, y + .8, 1, [3, 6], P);
  return S(k.slabOf(r, 0, 1, P, 3), { tone: 'mid', crease: 'none' }) + L(t.minor, { tone: 'lo' }) + L(t.major, { tone: 'hi' });
}
function cadran(x, y, r, z, P) {
  const h = 9, top = z + h, t = k.radialTicks(x, y, r - 3, 40, 5, top, [1.6, 3.6], P);
  return S(k.cylinder(x, y, r + 3, z, 2, P, 48), { tone: 'mid' }) + S(k.cylinder(x, y, r, z + 2, h - 2, P, 56, .8), { tone: 'hi', crease: 'lo' }) + L(k.knurl(x, y, r, top - 3.4, top, 70, P, .3), { tone: 'lo' }) + L(k.ring(x, y, r - 2.2, top, P, 56), { tone: 'lo' }) + L(t.minor, { tone: 'lo' }) + L(t.major, { tone: 'mid' });
}
const aiguille = (x, y, r, z, a, P) => `<path class="iso-line aig" d="${k.lineOnTop([x - Math.sin(a) * 4, y + Math.cos(a) * 4], [x + Math.sin(a) * (r - 4), y - Math.cos(a) * (r - 4)], z + .3, P)}"/>` + S(k.cylinder(x, y, 2, z, 1.6, P, 14), { tone: 'mid' });
/* un coffret de machine : corps, couvercle vissé, fentes d'aération, numéro gravé */
function coffret(p, h, P, num) {
  const lid = k.insetPlan(p, 1.6), top = h + 2, o = [S(k.slabOf(k.insetPlan(p, -1.6), 0, 2.4, P, 4), { tone: 'mid' }), S(k.slabOf(p, 2.4, h - 2.4, P, 5, .6), { tone: 'mid', inner: L(k.sideSeam(p, h - 5, P, 5), { tone: 'lo' }) }), S(k.slabOf(lid, h, 2, P, 5, .6), { tone: 'hi' })];
  const v = k.corners(lid, 4); o.push(D(tri(v, P).map(([x, y]) => k.iso([x, y, top], P)), { size: .8 }));
  for (let i = 0; i < 4; i++) { const z = 7 + i * 4; if (z < h - 7) o.push(L(k.segment([p.x + 8, p.y + p.d, z], [p.x + p.w - 8, p.y + p.d, z], P), { tone: 'lo', free: true })); }
  o.push(texte([p.x + p.w / 2, p.y + p.d / 2 + 6], top, P, num, 17)); return o.join('');
}
const nb = t => t.replace(/ ([:;?!%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
/* squelette HTML : dessin, lecture en direct, commandes */
function cadre(b, H, label, fond, cmd, legende) {
  b.innerHTML = `<figure class="iso mch"><svg class="iso-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${fond}<g data-v></g></svg><p class="lu" role="status"></p><div class="cmd">${cmd}</div>${legende ? `<figcaption>${nb(legende)}</figcaption>` : ''}</figure>`;
  const q = s => b.querySelector(s); return { v: q('[data-v]'), lu: t0 => { const t = nb(t0), e = q('.lu'); if (e.innerHTML !== t) e.innerHTML = t; }, q, svg: q('svg') };
}
const curseur = (id, nom, min, max, step, val) => `<label>${nom}<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
/* boucle qui s'arrête seule quand la machine quitte la page */
function boucle(el, f) { let on = 0, last = 0; const t = n => { if (!el.isConnected) { on = 0; return; } const dt = last ? Math.min((n - last) / 1000, .05) : .016; last = n; on = f(dt) ? requestAnimationFrame(t) : 0; }; return () => { if (!on) { last = 0; on = requestAnimationFrame(t); } }; }
const glisse = (el, get, set, but, dur = 900) => { const a = get(); if (calme()) return set(but); let t = 0; boucle(el, dt => { t += dt * 1000 / dur; set(a + (but - a) * doux(borne(t, 0, 1))); return t < 1; })(); };

/* ---------- Pythagore : les carrés sont de vrais carrés ---------- */
function pythagore(b, o = {}) {
  const u = 17, H = 322, m = 15, A = [3 * u, 0], B = [0, 4 * u];
  // contour du socle : l'enveloppe des trois carrés, avec une marge et des coins arrondis
  const coin = [[-4 * u, 0], [0, -3 * u], [3 * u, -3 * u], [7 * u, 3 * u], [4 * u, 7 * u], [-4 * u, 4 * u]], tour = [];
  coin.forEach(([x, y], i) => { const a = coin[(i + 5) % 6], c = coin[(i + 1) % 6], f = (p, q) => Math.atan2(-(q[0] - p[0]), q[1] - p[1]); let s = f(a, [x, y]), e = f([x, y], c); while (e < s) e += Math.PI * 2; for (let n = 0; n <= 6; n++) { const t = s + (e - s) * n / 6; tour.push([x + Math.cos(t) * m, y + Math.sin(t) * m]); } });
  const P = k.fitProjection([...tour.map(([x, y]) => [x, y, -15]), ...tour.map(([x, y]) => [x, y, 4])], W, H, { pad: 6, azimuth: 45, elevation: 42 });
  const pied = (z, h, r) => tri(coin.map(([x, y]) => [x * .9, y * .9]), P).map(([x, y]) => S(k.cylinder(x, y, r, z, h, P, 24), { tone: 'mid' })).join('');
  const vis = coin.map(([x, y], i) => { const g = [1.5 * u, 2 * u], l = Math.hypot(x - g[0], y - g[1]); return [x + (x - g[0]) / l * 7, y + (y - g[1]) / l * 7]; });
  const base = `<path class="iso-halo" d="${k.extrude(tour, -15, 10, P).fill}"/>` + pied(-15, 5, 6) + S(k.extrude(tour, -10, 10, P, { bevel: 1.2 }), { tone: 'mid' }) + L(vis.map(([x, y]) => k.ring(x, y, 2, 0, P, 16)).join(''), { tone: 'mid' }) + D(vis.map(([x, y]) => k.iso([x, y, 0], P)), { size: .7 });
  const quad = [A, B, [4 * u, 7 * u], [7 * u, 3 * u]], pa = { x: 0, y: -3 * u, w: 3 * u, d: 3 * u, r: 0 }, pb = { x: -4 * u, y: 0, w: 4 * u, d: 4 * u, r: 0 };
  const lerp = (m, n, t) => [m[0] + (n[0] - m[0]) * t, m[1] + (n[1] - m[1]) * t];
  const grille = (c, n) => { let d = ''; for (let i = 0; i <= n; i++) d += k.lineOnTop(lerp(c[0], c[1], i / n), lerp(c[3], c[2], i / n), 2, P) + k.lineOnTop(lerp(c[0], c[3], i / n), lerp(c[1], c[2], i / n), 2, P); return L(d, { tone: 'mid' }); };
  const coins = q => [[q.x, q.y], [q.x + q.w, q.y], [q.x + q.w, q.y + q.d], [q.x, q.y + q.d]];
  const plateau = (c, n) => S(k.extrude(c, 0, 2, P), { tone: 'hi' }) + grille(c, n);
  const fond = base + plateau(coins(pa), 3) + plateau(coins(pb), 4) + plateau([A, [7 * u, 3 * u], [4 * u, 7 * u], B], 5);
  // le triangle, avec des encoches tous les 1
  const chif = (x, y, t) => k.faceTextSvg(k.topMatrix([x, y], 8, P, 'x'), t, { size: 14, tone: 'hi', anchor: 'middle' });
  const T = `<g class="tri">${S(k.extrude([[0, 0], A, B], 2, 6, P, { bevel: .8 }), { tone: 'hi' })}${chif(1.7 * u, .85 * u, '3')}${chif(.38 * u, 2.35 * u, '4')}${chif(1.2 * u, 1.95 * u, '5')}</g>`;
  const cubes = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) cubes.push({ de: [(i + .5) * u, -(j + .5) * u], c: 'bl' });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) cubes.push({ de: [-(j + .5) * u, (i + .5) * u], c: 'ro' });
  cubes.forEach((c, n) => { const i = n % 5, j = Math.floor(n / 5); c.a = [A[0] + (-3 * (i + .5) + 4 * (j + .5)) * u / 5, (4 * (i + .5) + 3 * (j + .5)) * u / 5]; });
  const angle = Math.atan2(3, 4), cube = (x, y, z, r, c) => { const h = u * .43, co = Math.cos(r) * h, si = Math.sin(r) * h; return `<g class="${c}">${S(k.extrude([[x - co + si, y - si - co], [x + co + si, y + si - co], [x + co - si, y + si + co], [x - co - si, y - si + co]], z, u * .72, P, { bevel: .5 }), { tone: 'hi' })}</g>`; };
  const M = cadre(b, H, 'Un triangle rectangle de côtés 3, 4 et 5. Sur chaque côté, un plateau carré. Les 9 cubes du premier et les 16 du deuxième remplissent exactement le grand plateau de 5 par 5.', fond,
    curseur('m-py', 'Déplace les cubes vers le grand plateau', 0, 1, .001, 0), 'Les deux petits côtés sont les écarts : 3 et 4. Le grand côté est la distance.');
  let t = o.apercu ? .45 : 0; const dessine = () => {
    let n = 0; const pose = [], vole = [];
    cubes.forEach((c, i) => { const s = i / 25 * .8, e = doux(borne((t - s) / .2, 0, 1)); if (e === 1) n++; const x = c.de[0] + (c.a[0] - c.de[0]) * e, y = c.de[1] + (c.a[1] - c.de[1]) * e, z = 2 + Math.sin(e * Math.PI) * 34; (e ? vole : pose).push([prof([x, y, z], P), cube(x, y, z, angle * e, c.c)]); });
    const r = l => l.sort((m, o) => m[0] - o[0]).map(m => m[1]).join(''); M.v.innerHTML = r(pose) + T + r(vole);
    M.lu(n === 0 ? '<b class="tb">3² = 9 cubes</b> et <b class="tr">4² = 16 cubes</b>. «\u00a0Au carré\u00a0», c\'est un vrai carré.' : n < 25 ? `${n} cube${n > 1 ? 's' : ''} rangé${n > 1 ? 's' : ''} sur 25` : '9 + 16 = <b>25 = 5 × 5</b>. Le grand côté mesure donc 5 : c\'est la distance.'); };
  M.q('#m-py').oninput = e => { t = +e.target.value; dessine(); }; dessine();
}

/* ---------- Projection : la tige et son ombre ---------- */
function projection(b) {
  const u = 27, H = 290, p = { x: -40, y: -38, w: 218, d: 84, r: 10 }, Z = 9, haut = 158;
  const P = k.fitProjection([...k.boxCorners(p, -15, 0), [-26, -24, haut + 12], [160, -24, haut + 12]], W, H, { pad: 8, azimuth: 66, elevation: 26 });
  const pot = x => S(k.cylinder(x, -24, 7, 0, 3, P, 24), { tone: 'mid' }) + S(k.cylinder(x, -24, 3.2, 3, haut - 3, P, 18), { tone: 'mid', crease: 'none', inner: L([40, 90].map(z => k.sideArc(x, -24, 3.2, z, P, 14)).join(''), { tone: 'lo' }) });
  const fond = socle(p, P) + pot(-26) + S(k.slabOf({ x: -30, y: -28, w: 198, d: 8, r: 2 }, haut, 5, P, 3, .5), { tone: 'mid' }) + pot(162) +
    [0, 1, 2, 3, 4, 5].map(i => S(k.slabOf({ x: i * u - 3, y: -20, w: 6, d: 20, r: 1 }, haut, 4, P, 2), { tone: 'mid' })).join('') + S(k.slabOf({ x: -12, y: -7, w: 5 * u + 24, d: 14, r: 5 }, haut - 5, 6, P, 5, .5), { tone: 'hi', lit: true }) + `<g class="jau">${S(k.slabOf({ x: -8, y: -5, w: 5 * u + 16, d: 10, r: 4 }, haut - 7, 2, P, 5), { tone: 'hi' })}</g>` + regle(0, 5 * u, 12, u / 5, P);
  const M = cadre(b, H, 'Une tige de longueur 5 tourne sous une lampe. Son ombre au sol raccourcit quand la tige se redresse.', fond, curseur('m-pr', 'Redresse la tige', 0, 90, 1, 53), 'La lumière tombe tout droit. L\'ombre, c\'est la projection : on garde le sens du sol, on perd la hauteur.');
  const dessine = a => { const r = a * Math.PI / 180, x = 5 * u * Math.cos(r), z = Z + 5 * u * Math.sin(r), o = k.iso([0, 0, Z], P), t = k.iso([x, 0, z], P), g = [];
    if (x > 1) g.push(`<path class="omb" d="${k.pathOf(k.ringOf({ x: 0, y: -4, w: x, d: 8, r: Math.min(3, x / 2) }, 4).map(([m, n]) => k.iso([m, n, .2], P)), true)}"/>`);
    for (let i = 1; i <= 5; i++) { const q = i / 5; g.push(`<path class="ray" d="${k.segment([x * q, 0, haut - 8], [x * q, 0, Z + 5 * u * Math.sin(r) * q + 4], P)}"/>`); }
    g.push(S(k.cylinder(0, 0, 9, 0, Z - 4, P, 28, .6), { tone: 'mid' }));
    g.push(`<path class="tgb" d="M${o}L${t}"/><path class="tgi" d="M${o}L${t}"/>` + [1, 2, 3, 4].map(i => `<circle class="tgn" cx="${o[0] + (t[0] - o[0]) * i / 5}" cy="${o[1] + (t[1] - o[1]) * i / 5}" r="1.5"/>`).join('') + `<circle class="tgp" cx="${o[0]}" cy="${o[1]}" r="5"/><circle class="tgp" cx="${t[0]}" cy="${t[1]}" r="5.5"/>`);
    M.v.innerHTML = g.join(''); M.lu(`Tige : 5. Angle : ${a}°. <b>Ombre : ${fr(5 * Math.cos(r))}</b>${a === 0 ? '. Couchée, on voit toute la longueur.' : a === 90 ? '. Debout, il ne reste rien au sol.' : ''}`); };
  M.q('#m-pr').oninput = e => dessine(+e.target.value); dessine(53);
}

/* ---------- Descente de gradient : une bille dans une vallée ---------- */
function descente(b) {
  const H = 270, X = w => (w - 3) * 30, Z = w => 12 + (w - 3) ** 2 * 6.4, w0 = -.4, w1 = 6.4, d = 15, p = { x: -124, y: -40, w: 248, d: 84, r: 10 };
  const P = k.fitProjection([...k.boxCorners(p, -15, 0), [X(w0), -d, Z(w0) + 14], [X(w1), -d, Z(w1) + 14]], W, H, { pad: 8, azimuth: 66, elevation: 26 });
  const N = 60, w = i => w0 + (w1 - w0) * i / N, f = []; // la piste : dessus par lames, puis tranche avant
  for (let i = 0; i < N; i++) { const m = w(i), n = w(i + 1), pt = (Z(n) - Z(m)) / (X(n) - X(m)); if (pt < 1) f.push(face([[X(m), -d, Z(m)], [X(n), -d, Z(n)], [X(n), d, Z(n)], [X(m), d, Z(m)]], P, pt < -.7 ? 3 : pt < .25 ? 3 : pt < .6 ? 2 : 1)); }
  f.push(face([[X(w1), -d, 0], [X(w1), -d, Z(w1)], [X(w1), d, Z(w1)], [X(w1), d, 0]], P, 0));
  const bord = Array.from({ length: N + 1 }, (_, i) => [X(w(i)), d, Z(w(i))]), dos = bord.map(([x, , z]) => [x, -d, z]);
  f.push(face([[X(w0), d, 0], ...bord, [X(w1), d, 0]], P, 1), L(k.pathOf([[X(w0), d, 0], ...bord, [X(w1), d, 0]].map(q => k.iso(q, P)), true), { tone: 'hi' }), L(k.pathOf(dos.map(q => k.iso(q, P))) + k.segment(bord[0], dos[0], P) + k.segment(bord[N], dos[N], P) + k.segment([X(w1), -d, 0], dos[N], P) + k.segment([X(w1), -d, 0], [X(w1), d, 0], P), { tone: 'hi' }));
  f.push(L(k.pathOf(bord.map(([x, y, z]) => k.iso([x, y, Math.max(z - 5, 3)], P))), { tone: 'lo', free: true }), D([.4, 1.6, 4.4, 5.6].map(v => k.iso([X(v), d, 6], P)), { size: 1 }));
  const fond = socle(p, P) + f.join('') + regle(X(0), X(6), d + 9, 6, P) + L(k.ring(X(3), d + 13, 3, 1.2, P, 18), { tone: 'lit' });
  const M = cadre(b, H, 'Une bille dans une vallée. À chaque pas, elle avance dans le sens de la descente. La hauteur est l\'erreur, la position est le poids.', fond,
    curseur('m-de', 'Taille du pas', 0, 5, 1, 1) + '<div class="deux"><button id="m-ds">Un pas</button><button id="m-dr">Recommencer</button></div>', 'De gauche à droite : le poids. En hauteur : l\'erreur. Le point le plus bas est à 3.');
  const PAS = [.03, .1, .3, .5, .9, 1.05]; let v = 0, vu = 0, h = [0], pris = 0;
  const pasDe = () => PAS[+M.q('#m-de').value], bille = (x, z) => { const c = k.iso([x, 0, z + 7], P), r = 7 * P.scale; return `<ellipse class="omb" cx="${c[0]}" cy="${k.iso([x, 0, z], P)[1]}" rx="${r * .9}" ry="${r * .4}"/><circle class="bil" cx="${c[0]}" cy="${c[1]}" r="${r}"/><circle class="bih" cx="${c[0] - r * .3}" cy="${c[1] - r * .35}" r="${r * .28}"/>`; };
  const dessine = () => { M.v.innerHTML = h.slice(0, -1).map(q => { const c = k.iso([X(borne(q, w0, w1)), 0, Z(borne(q, w0, w1))], P); return `<circle class="tra" cx="${c[0]}" cy="${c[1]}" r="2.6"/>`; }).join('') + bille(X(borne(vu, w0, w1)), Z(borne(vu, w0, w1)));
    const n = h.length - 1, e = (v - 3) ** 2, s = pasDe(); M.lu(v < w0 || v > w1 ? '<b>Elle est sortie de la piste.</b> Pas trop grand : l\'erreur remonte à chaque fois.' : n && e < .01 ? `<b>Arrivée au fond</b> en ${n} pas.` : `Poids ${fr(v, 2)}. <b>Erreur ${fr(e, 2)}</b>. Pente ${fr(2 * (v - 3), 1)}.`); M.q('#m-ds').textContent = `Un pas de ${fr(s, 2)}`; M.q('#m-ds').disabled = v < w0 || v > w1; };
  M.q('#m-de').oninput = dessine; M.q('#m-dr').onclick = () => { v = vu = 0; h = [0]; dessine(); };
  M.q('#m-ds').onclick = () => { if (pris) return; v = v - pasDe() * 2 * (v - 3); h.push(v); pris = !calme(); if (!pris) { vu = v; return dessine(); } glisse(M.svg, () => vu, x => { vu = x; if (x === v) pris = 0; dessine(); }, v, 520); }; dessine();
}

/* ---------- Gaussienne : la planche de Galton ---------- */
function galton(b, opt = {}) {
  const H = 330, R = 10, g = 15, l = (R + 1) * g, bas = 74, dz = 11, p = { x: -l / 2 - 22, y: -26, w: l + 44, d: 62, r: 10 }, F = 7, top = bas + R * dz + 34;
  const P = k.fitProjection([...k.boxCorners(p, -15, 0), [-l / 2 - 6, -6, top + 8], [l / 2 + 6, -6, top + 8]], W, H, { pad: 8, azimuth: 70, elevation: 22 });
  const X = c => (c - R / 2) * g, disque = (x, z, r, c) => { const q = k.iso([x, F, z], P); return `<circle class="${c}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(r * P.scale).toFixed(1)}"/>`; };
  const pan = { x: -l / 2 - 5, y: -4, w: l + 10, d: 8, r: 1.5 }, clous = []; for (let r = 0; r < R; r++) for (let i = 0; i <= r; i++) clous.push([(i - r / 2) * g, bas + (R - r) * dz]);
  const fond = socle(p, P) + S(k.slabOf(k.insetPlan(pan, -4), 0, 5, P, 3), { tone: 'mid' }) + S(k.slabOf(pan, 5, top - 5, P, 3, .6), { tone: 'hi' }) + clous.map(([x, z]) => disque(x + .8, z - 1.4, 2, 'omb') + disque(x, z, 1.8, 'clo')).join('') +
    `<path class="ent" d="${k.pathOf([[-26, top - 4], [-5, top - 20], [5, top - 20], [26, top - 4]].map(([x, z]) => k.iso([x, 4.2, z], P)), true)}"/>`;
  const M = cadre(b, H, 'Une planche à clous. Des billes tombent, rebondissent au hasard à gauche ou à droite, et s\'empilent en forme de cloche.', fond,
    '<div class="trois"><button id="m-g1">1 bille</button><button id="m-g2">100 billes</button><button id="m-g3">Vider</button></div>', 'À chaque clou, une chance sur deux d\'aller à gauche ou à droite. Personne ne décide de la forme : elle sort du hasard.');
  let n = opt.apercu ? [0, 1, 4, 12, 21, 25, 20, 11, 5, 1, 0] : Array(R + 1).fill(0), vol = [], file = 0, att = 0;
  const C = i => { let c = 1; for (let j = 0; j < i; j++) c = c * (R - j) / (j + 1); return c / 1024; };
  const dessine = () => { const s = n.reduce((a, c) => a + c, 0), e = Math.min(3, (bas - 14) / Math.max(1, ...n, s * C(5) * 1.05)), o = [];
    n.forEach((c, i) => { if (c) o.push(`<g class="bl">${S(k.slabOf({ x: X(i) - g / 2 + 1.2, y: 4, w: g - 2.4, d: 6, r: .8 }, 6, Math.max(1, c * e), P, 2), { tone: 'hi' })}</g>`); });
    for (let i = 0; i <= R + 1; i++) o.push(`<path class="sep" d="${k.segment([X(i) - g / 2, 10, 6], [X(i) - g / 2, 10, bas - 4], P)}"/>`);
    if (s >= 100) o.push(`<path class="clo2" d="${k.pathOf(Array.from({ length: 61 }, (_, i) => { const c = i / 6; return k.iso([X(c), 10.5, 6 + s * e * Math.exp(-((c - 5) ** 2) / 5) / Math.sqrt(5 * Math.PI)], P); }))}"/>`);
    vol.forEach(v => { const r = Math.min(R, Math.floor(v.t)), q = v.t - r, x0 = v.x[Math.min(r, R)], x1 = v.x[Math.min(r + 1, R)]; o.push(disque(x0 + (x1 - x0) * borne(q, 0, 1), v.t < R ? bas + (R - r) * dz + 6 - dz * q * q + 5 * q * (1 - q) * 2 : bas + 6 - (v.t - R) * 30, 3.6, 'bil')); });
    M.v.innerHTML = o.join(''); const m = n[4] + n[5] + n[6];
    M.lu(s === 0 ? 'Lâche une bille, puis 100, et regarde la forme.' : s < 60 ? `${s} bille${s > 1 ? 's' : ''}. Encore un peu de hasard, la forme n'est pas nette.` : `${s} billes. <b>${Math.round(100 * m / s)} % dans les 3 cases du milieu</b> (théorie : 66 %).`); };
  const va = boucle(M.svg, dt => { att -= dt; while (file > 0 && att <= 0) { file--; att += .022; const x = [0]; let c = 0; for (let r = 0; r < R; r++) { if (Math.random() < .5) c++; x.push((c - (r + 1) / 2) * g); } vol.push({ t: 0, x, c }); } vol.forEach(v => v.t += dt * 9); vol = vol.filter(v => { if (v.t > R + 1.2) { n[v.c]++; return false; } return true; }); dessine(); return file > 0 || vol.length > 0; });
  const lache = q => { if (calme()) { for (; q > 0; q--) { let c = 0; for (let r = 0; r < R; r++) c += Math.random() < .5; n[c]++; } return dessine(); } if (!file) att = 0; file = Math.min(1000, file + q); va(); };
  M.q('#m-g1').onclick = () => lache(1); M.q('#m-g2').onclick = () => lache(100); M.q('#m-g3').onclick = () => { n.fill(0); vol = []; file = 0; dessine(); }; dessine();
}

/* ---------- Moyenne mobile : l'élève nerveux et le prof lent ---------- */
function ema(b) {
  const H = 236, p = { x: -140, y: -62, w: 280, d: 128, r: 10 }, P = k.fitProjection([...k.boxCorners(p, -15, 0), [0, -30, 42]], W, H, { pad: 8, azimuth: 58, elevation: 30 }), X = v => -100 + v * 2;
  const rail = y => [-9, 6].map(o => S(k.slabOf({ x: -124, y: y + o, w: 248, d: 3.4, r: 1 }, 0, 3, P, 3, .4), { tone: 'mid' })).join('') + [-129, 124].map(x => S(k.slabOf({ x, y: y - 13, w: 5, d: 26, r: 1.2 }, 0, 9, P, 3, .5), { tone: 'mid' }) + D([-8, 8].map(o => k.iso([x + 2.5, y + o, 9], P)), { size: .8 })).join('');
  const fond = socle(p, P) + rail(-30) + regle(-100, 100, -11, 4, P) + rail(26);
  const chariot = (y, c, num) => `<g class="${c}">${S(k.slabOf({ x: -17, y: y - 13, w: 34, d: 26, r: 3 }, 3, 6, P, 4, .6), { tone: 'hi' }) + tri([[-12, y - 9], [12, y - 9], [-12, y + 9], [12, y + 9]], P).map(([x, q]) => S(k.cylinder(x, q, 2.6, 9, 2, P, 14), { tone: 'mid' })).join('') + S(k.slabOf({ x: -9, y: y - 7, w: 18, d: 14, r: 2 }, 9, 14, P, 4, .6), { tone: 'hi' }) + S(k.cylinder(0, y, 4.4, 23, 3, P, 20), { tone: 'hi' }) + L(k.knurl(0, y, 4.4, 23, 26, 18, P), { tone: 'mid' })}</g>`;
  const A = chariot(-30, 'ro'), E = chariot(26, 'bl');
  const M = cadre(b, H, 'Deux chariots sur des rails. Celui de devant saute d\'un endroit à l\'autre, celui de derrière le suit lentement.', fond,
    curseur('m-em', 'Part gardée (m)', 0, 4, 1, 3) + '<button id="m-eb">Faire bouger l\'élève</button>', '<b class="tb">Devant : l\'élève</b>, l\'encodeur de contexte. <b class="tr">Derrière : le prof</b>, l\'encodeur cible. Le prof ne regarde jamais l\'erreur : il suit l\'élève.');
  const MS = [.5, .9, .98, .996, 1]; let e = 20, pe = 20, but = 20, n = 0; M.v.innerHTML = `<g>${A}</g><g>${E}</g>`; const [ga, ge] = M.v.children;
  const dessine = () => { ga.setAttribute('transform', k.translateAlong(P, [X(pe), 0, 0])); ge.setAttribute('transform', k.translateAlong(P, [X(e), 0, 0])); const m = MS[+M.q('#m-em').value]; M.lu(`m = ${m.toLocaleString('fr-FR')}. Élève : ${Math.round(e)}. <b>Prof : ${Math.round(pe)}</b>.${m === 1 ? ' Il ne bouge plus du tout.' : m === .5 ? ' Il copie presque tout de suite.' : ''}`); };
  const va = boucle(M.svg, dt => { const m = MS[+M.q('#m-em').value], c = calme(); e += (but - e) * (1 - Math.exp(-dt / .09)); pe = pe * m ** (dt * 60) + e * (1 - m ** (dt * 60)); if (c) { e = but; pe = m === 1 ? pe : but; } dessine(); return Math.abs(but - e) > .05 || (m < 1 && Math.abs(e - pe) > .3); });
  const SUITE = [85, 40, 95, 10, 60, 25]; M.q('#m-eb').onclick = () => { but = SUITE[n++ % SUITE.length]; va(); }; M.q('#m-em').oninput = () => { dessine(); va(); }; dessine();
}

/* ---------- La machine JEPA ---------- */
function jepa(b, o = {}) {
  const H = 312, p = { x: -166, y: -70, w: 316, d: 140, r: 12 }, P = k.fitProjection([...k.boxCorners(p, -15, 0), [-90, -34, 34], [40, -12, 74]], W, H, { pad: 6, azimuth: 43, elevation: 34 });
  const YA = -35, YE = 35, c0 = -156, cl = 13, TR = new Set([5, 6, 9, 10]), PH = { // dessins dans un carré de 46
    chien: 'M3 14L8 21H25L27 10L31 4L34 10L44 14V20L36 23L34 28V42H28V32H14V42H8V28L3 20Z', camion: 'M2 9H28V33H2ZM30 16H38L44 24V33H30ZM9 31a5.5 5.5 0 1 0 .1 0ZM35 31a5.5 5.5 0 1 0 .1 0Z' };
  const bac = (y, trou) => { const q = { x: c0 - 4, y: y - 30, w: 60, d: 60, r: 3 }; let s = S(k.slabOf(q, 0, 5, P, 4, .6), { tone: 'mid' }); const T = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const n = j * 4 + i, t = { x: c0 + i * cl + .4, y: y - 26 + j * cl + .4, w: cl - .8, d: cl - .8, r: .8 }; T.push([prof([t.x, t.y, 0], P), trou && TR.has(n) ? `<path class="tro" d="${k.planOutline(t, 5, P, 3)}"/>` : S(k.slabOf(t, 5, 3, P, 3), { tone: 'mid' })]); } return s + T.sort((m, n) => m[0] - n[0]).map(m => m[1]).join(''); };
  const fil = pts => L(k.pathOf(pts.map(q => k.iso([q[0], q[1], .6], P))), { tone: 'hi', className: 'fil' });
  const cof = [[{ x: -88, y: YA - 21, w: 38, d: 42, r: 4 }, 20], [{ x: -88, y: YE - 21, w: 38, d: 42, r: 4 }, 20], [{ x: -38, y: YE - 17, w: 32, d: 34, r: 4 }, 16]];
  const px = i => 17 + i * 14.5, bloc = { x: 5, y: -24, w: 97, d: 48, r: 4 }, CX = 126, CR = 19, XF = -.5;
  const fond = socle(p, P) + fil([[-100, YA], [-88, YA]]) + fil([[-100, YE], [-88, YE]]) + fil([[-50, YE], [-38, YE]]) + fil([[-6, YE], [XF, YE], [XF, 12], [5, 12]]) + fil([[-50, YA], [XF, YA], [XF, -12], [5, -12]]) + fil([[102, 0], [107, 0]]) + bac(YA, 0) + '<g data-i0></g>' + coffret(...cof[0].slice(0, 2), P, '3') + '<g data-roue></g>' + bac(YE, 1) + '<g data-i1></g>' + coffret(...cof[1].slice(0, 2), P, '1') + coffret(...cof[2].slice(0, 2), P, '2') +
    S(k.slabOf(bloc, 0, 9, P, 4, .7), { tone: 'mid', inner: L(k.sideSeam(bloc, 4, P, 4), { tone: 'lo' }) }) + L([-12, 12].flatMap(y => [0, 1, 2, 3, 4, 5].map(i => k.ring(px(i), y, 6.4, 9, P, 20))).join(''), { tone: 'mid' }) + cadran(CX, 0, CR, 0, P);
  const M = cadre(b, H, 'La machine JEPA. À gauche, deux photos : une trouée devant, une entière derrière. Chacune passe dans un encodeur. Le prédicteur devine la partie cachée. Au bout, deux rangées de tiges sont comparées, et un cadran montre l\'écart.', fond,
    '<div class="deux"><button data-ph="chien" aria-pressed="true">Photo de chien</button><button data-ph="camion" aria-pressed="false">Photo de camion</button></div>' + curseur('m-je', 'Entraînement', 0, 1, .01, 0) + '<button id="m-jt" aria-pressed="false">Laisser tricher</button>',
    '<b>1</b> encodeur de contexte, <b>2</b> prédicteur, <b>3</b> encodeur cible. Chaque tige est un nombre. <b class="tb">Bleu : ce qui est deviné.</b> <b class="tr">Rouge : la vraie réponse.</b> La roue entre 1 et 3 copie lentement l\'un vers l\'autre.');
  const VR = { chien: [.8, .2, .55, .95, .3, .65], camion: [.25, .9, .4, .15, .85, .5] }, BR = [-.5, .55, .35, -.6, .45, -.4];
  let ph = 'chien', q = o.apercu ? 1 : 0, tr = 0, tri2 = false, cur = { ...{ v: [...VR.chien] } };
  const dessine = () => { const v = cur.v.map(x => x + (.45 - x) * tr), d = v.map((x, i) => borne(x + BR[i] * (1 - q) * (1 - tr), .04, 1)), e = v.reduce((a, x, i) => a + (x - d[i]) ** 2, 0), t = [];
    for (let i = 0; i < 6; i++) for (const [y, h, c] of [[-12, v[i], 'ro'], [12, d[i], 'bl']]) t.push([prof([px(i), y, 0], P), `<g class="${c}">${S(k.cylinder(px(i), y, 5.2, 9, 5 + h * 56, P, 22, .5), { tone: 'hi' })}</g>`]);
    const im = (y, tro) => { const m = k.topMatrix([c0, y - 26], 8.2, P, 'x'), g = i => [i % 4 * cl, Math.floor(i / 4) * cl]; const id = tro ? 'jt' : 'je'; return `<clipPath id="${id}">${Array.from({ length: 16 }, (_, i) => tro && TR.has(i) ? '' : `<rect x="${g(i)[0] + .4}" y="${g(i)[1] + .4}" width="${cl - .8}" height="${cl - .8}"/>`).join('')}</clipPath><g transform="${m}"><g clip-path="url(#${id})"><path class="pho" transform="scale(1.13)" d="${PH[ph]}"/></g></g>`; };
    M.q('[data-i0]').innerHTML = im(YA, 0); M.q('[data-i1]').innerHTML = im(YE, 1); M.v.innerHTML = t.sort((m, n) => m[0] - n[0]).map(m => m[1]).join('') + aiguille(CX, 0, CR, 9, borne(e / 1.4, 0, 1) * 4.6 - 2.3, P);
    const a = q * 9, w = [-68, 0]; M.q('[data-roue]').innerHTML = S(k.slabOf({ x: -71, y: -14, w: 6, d: 28, r: 1 }, 0, 6, P, 2), { tone: 'mid' }) + S(k.cylinder(w[0], w[1], 9.5, 6, 5, P, 32, .5), { tone: 'hi' }) + L(k.knurl(w[0], w[1], 9.5, 6, 11, 30, P), { tone: 'mid' }) + L(k.lineOnTop(w, [w[0] + Math.cos(a) * 9.5, w[1] + Math.sin(a) * 9.5], 11, P), { tone: 'lit' });
    M.lu(tr > .98 ? '<b>Écart : 0,00</b>, mais toutes les tiges sont pareilles. Change de photo : rien ne bouge. C\'est l\'effondrement.' : `<b>Écart : ${fr(e, 2)}</b>${e < .005 ? '. Bien deviné, sans avoir vu la partie cachée.' : q < .05 ? '. Au début, il devine n\'importe quoi.' : ''}`); };
  M.q('#m-je').oninput = e => { q = +e.target.value; dessine(); };
  b.querySelectorAll('[data-ph]').forEach(x => x.onclick = () => { ph = x.dataset.ph; b.querySelectorAll('[data-ph]').forEach(y => y.setAttribute('aria-pressed', y === x)); const a = [...cur.v], z = VR[ph]; let s = 0; glisse(M.svg, () => s, t => { s = t; cur.v = a.map((m, i) => m + (z[i] - m) * t); dessine(); }, 1, 450); });
  M.q('#m-jt').onclick = e => { tri2 = !tri2; e.currentTarget.setAttribute('aria-pressed', tri2); e.currentTarget.textContent = tri2 ? 'Arrêter la triche' : 'Laisser tricher'; glisse(M.svg, () => tr, t => { tr = t; dessine(); }, tri2 ? 1 : 0, 700); };
  dessine();
}

const LISTE = { pythagore, projection, descente, galton, ema, jepa };
export function monte(b, id) { if (LISTE[id]) LISTE[id](b); }
/* un dessin fixe, pour la liste du labo */
export function apercu(id) { const b = document.createElement('div'); LISTE[id](b, { apercu: 1 }); const s = b.querySelector('svg'); s.setAttribute('aria-hidden', 'true'); s.removeAttribute('role'); s.removeAttribute('aria-label'); return s; }
