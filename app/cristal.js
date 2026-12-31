/* Le cristal de Déclic. Six directions, huit branches au plus par direction, une branche par domaine.
   Un cube plein est une notion apprise, un point pâle une notion qui attend. Dessin à plat façon Labo, avec three.js.
   cristal() rend un objet : { el, donnees(liste), mini(on), filtre(domaines), touche(id), depuis(date), arrive(ids), surTouche, surFiltre } */
import * as T from './three.module.min.js';

const { FAM, RANGES } = window.JEU;
const AXES = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]], COINS = [[-1, -1], [1, -1], [-1, 1], [1, 1], [1, 0], [-1, 0], [0, 1], [0, -1]], TEINTE = [0, 1, 2, 3, 2, 1, 0, 3];
const MAX = 1600, TAU = Math.PI * 2, PIT = .6155, YAW = Math.PI / 4, COEUR = 5, lim = (v, a, b) => Math.min(b, Math.max(a, v)), calme = matchMedia('(prefers-reduced-motion: reduce)');
/* une branche : un tronc droit, et des rameaux vers l'extérieur, plus longs loin du cœur ; les places sont triées par ordre de pousse */
function branche(f, s, seed) {
  let graine = seed; const al = () => (graine = graine * 16807 % 2147483647) / 2147483647, huit = true;
  const A = AXES[f], [U, W] = COINS[s], g = huit ? 2 : 1, r0 = huit ? 2.5 : 1.5, l = [], P = (d, u, w) => A[0] ? [A[0] * d, u, w] : A[1] ? [u, A[1] * d, w] : [u, w, A[2] * d], coin = U && W;
  for (let a = 0; a < 70; a++) { const d = r0 + a + .5; l.push([a, 0, P(d, U * g, W * g), P(0, U * .75, W * .75), d]); if (a < 2) continue; if (!coin && a % 2) continue;
    const enU = coin ? a % 2 : U, m = Math.min(9, Math.floor(d * .62 - g)); for (let t = 1; t <= m; t++) { const c = a + 2.2 + t * 2 + al() * 1.6; l.push([c, t, enU ? P(d, U * (g + t), W * g) : P(d, U * g, W * (g + t)), enU ? P(0, U, 0) : P(0, 0, W), d]); if (coin && t > 1 && t % 2 === 0 && t < m) l.push([c + 3.2 + al() * 2, 1, enU ? P(d, U * (g + t), W * (g + 1)) : P(d, U * (g + 1), W * (g + t)), enU ? P(0, 0, W) : P(0, U, 0), d + .5]); } }
  return l.sort((x, y) => x[0] - y[0]).slice(0, 420);
}

/* un domaine nouveau prend la première place libre, dans la direction la moins remplie */
const LIEU = {}; RANGES.forEach((l, f) => l.forEach((d, s) => { LIEU[d] = { f, s }; }));
const lieu = d => { if (!LIEU[d]) { const n = FAM.map((_, f) => Object.values(LIEU).filter(x => x.f === f).length), f = n.indexOf(Math.min(...n)); LIEU[d] = { f, s: Math.min(7, n[f]) }; } const L = LIEU[d]; L.b ||= branche(L.f, L.s, 97 + L.f * 131 + L.s * 17); return L; };

export function cristal(noms) {
const el = document.createElement('div'); el.className = 'cri'; el.innerHTML = '<canvas tabindex="0" role="img"></canvas><canvas aria-hidden="true"></canvas><div></div>';
const [cv, tr, boite] = el.children, X2 = tr.getContext('2d'); cv.setAttribute('aria-label', 'Tes notions en 3D. Glisse de côté pour tourner autour, touche un cube pour lire sa notion.');
/* ---------- la scène, à plat ---------- */
const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); R.setPixelRatio(Math.min(2.5, devicePixelRatio));
const Sc = new T.Scene(), Cam = new T.OrthographicCamera(-1, 1, 1, -1, -200, 400), TOT = MAX + 1;
const g = new T.InstancedBufferGeometry(), b0 = new T.BoxGeometry(1, 1, 1); g.index = b0.index; g.attributes.position = b0.attributes.position; g.attributes.normal = b0.attributes.normal; g.attributes.uv = b0.attributes.uv;
const pos = new Float32Array(TOT * 4), inf = new Float32Array(TOT * 2), aP = new T.InstancedBufferAttribute(pos, 4).setUsage(T.DynamicDrawUsage), aI = new T.InstancedBufferAttribute(inf, 2).setUsage(T.DynamicDrawUsage); g.setAttribute('ou', aP); g.setAttribute('info', aI);
const H = h => { const n = parseInt(h.slice(1), 16); return new T.Vector3((n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); };
const CLAIR = [['#a9b5ff', '#3d54e0', '#2137c4'], ['#bcc6ff', '#6076ee', '#3f56e2'], ['#7486f7', '#2137c4', '#14227f'], ['#d3daff', '#8d9cfb', '#6b7df2'], ['#ffffff', '#e4e7f5', '#c9cde2'], ['#fdf0b5', '#ecc64f', '#c79d25'], ['#dfe5fb', '#c6cff4', '#b2bdec'], ['#fafbfe', '#f3f4fb', '#eceef8']];
const NUIT = [['#a9b5ff', '#4c60ea', '#2f43c9'], ['#c9d1ff', '#8595f5', '#5f73ee'], ['#7486f7', '#2a3dc4', '#1b2b9c'], ['#e3e7ff', '#aeb9ff', '#8797f6'], ['#ffffff', '#d5d9ee', '#aab1d2'], ['#fdf0b5', '#e3c166', '#b8963f'], ['#3d4468', '#30365a', '#272c4a'], ['#1f2130', '#1b1d2a', '#181a25']];
const mat = new T.ShaderMaterial({ extensions: {}, uniforms: { pal: { value: Array.from({ length: 24 }, () => new T.Vector3()) }, trait: { value: new T.Vector3() }, tpale: { value: new T.Vector3() }, fond: { value: new T.Vector3() }, droite: { value: new T.Vector2(1, 0) }, ray: { value: 10 }, isol: { value: 0 }, px: { value: 20 } },
  vertexShader: `attribute vec4 ou; attribute vec2 info; varying vec2 u; varying vec3 n; varying vec2 k; varying float z; uniform float ray,isol;
void main(){ u=uv; n=normal; k=info; vec4 p=modelViewMatrix*vec4(position*ou.w+ou.xyz,1.); z=clamp((-p.z-100.)/ray,-1.,1.); gl_Position=projectionMatrix*p; if(isol>.5&&info.x<5.5) gl_Position.z=gl_Position.z*.4-.6; }`,
  fragmentShader: `uniform vec3 pal[24]; uniform vec3 trait,tpale,fond; uniform vec2 droite; uniform float px; varying vec2 u; varying vec3 n; varying vec2 k; varying float z;
void main(){ int i=int(k.x+.5)*3; vec3 h=pal[i], a=pal[i+1], b=pal[i+2]; float s=dot(n.xz,droite); vec3 c=n.y>.5?h:n.y<-.5?b*(i==21?.98:.86):mix(a,b,smoothstep(-.62,.62,s));
c=mix(c,vec3(1.),k.y*.45); vec2 d=min(u,1.-u)/fwidth(u); float e=1.-smoothstep(.45,1.25,min(d.x,d.y)); int q=int(k.x+.5); if(q!=6) c=mix(c,q==7?tpale:trait,e*smoothstep(3.,9.,px)*.9);
c=mix(c,fond,smoothstep(.1,1.,z)*.3); gl_FragColor=vec4(c,1.); }` });
const M = new T.Mesh(g, mat); M.frustumCulled = false; Sc.add(M);
const nuit = () => getComputedStyle(cv).colorScheme.trim() === 'dark' || (!/^(light|dark)$/.test(getComputedStyle(cv).colorScheme.trim()) && matchMedia('(prefers-color-scheme: dark)').matches);
function theme() { const s = nuit(), u = mat.uniforms; (s ? NUIT : CLAIR).flat().forEach((c, i) => u.pal.value[i].copy(H(c))); u.trait.value.copy(H(s ? '#0a1040' : '#14227f')); u.tpale.value.copy(H(s ? '#363b57' : '#cfd4ea')); u.fond.value.copy(H(s ? '#14151d' : '#ffffff')); }


/* ---------- les notions ---------- */
let N = [], par = new Map(), dir = [], doms = [], mini = false, filtre = new Set(), touche = -1, passe = '', voisins = new Set(), fils = [], cleF = '', onde = null; const traces = new Set(), arrivee = new Map();
const libre = [], but = new Float32Array(MAX * 4), sort = new Float32Array(MAX * 3), loin = new Float32Array(MAX), ta = new Float32Array(MAX), px = new Float32Array(MAX * 3), G3 = { r: 12, bout: {} };
/* une notion garde toujours le même numéro, pour que les cubes glissent au lieu de sauter */
function donnees(L) {
  const vu = new Set(L.map(x => x.id)); par.forEach((i, id) => { if (!vu.has(id)) { par.delete(id); N[i] = null; libre.push(i); } });
  for (const x of L) { let i = par.get(x.id); if (i === undefined) { i = libre.length ? libre.pop() : N.length; if (i >= MAX) continue; par.set(x.id, i); ta[i] = 0; } N[i] = x; }
  const g = new Map(); N.forEach((x, i) => { if (x) (g.get(x.dom) || g.set(x.dom, []).get(x.dom)).push(i); }); doms = [...g.keys()]; let r = 0; G3.bout = {};
  g.forEach((l, d) => { const B = lieu(d); l.sort((a, b) => (N[b].s > 1) - (N[a].s > 1) || (N[a].s > 1 ? N[a].at - N[b].at : N[b].s - N[a].s) || N[a].o - N[b].o); l.forEach((i, j) => { const p = B.b[j]; but.set(p[2], 4 * i); but[4 * i + 3] = N[i].s > 1 ? .97 : N[i].s ? .62 : .34; sort.set(p[3], 3 * i); loin[i] = p[4] + p[1]; dir[i] = B.f; r = Math.max(r, p[4]); }); G3.bout[d] = B.b.find((p, j) => j >= l.length && !p[1])[2]; });
  G3.r = r + 1; cleF = '';
}
const amis = i => { const x = N[i]; return x ? [...new Set(x.l)].map(id => par.get(id)).filter(j => j !== undefined && j !== i) : []; };
const isole = () => !mini && (touche >= 0 || filtre.size > 0), allume = i => touche >= 0 ? i === touche || voisins.has(i) || N[i].dom === N[touche].dom : filtre.has(N[i].dom) || (filtre.size === 1 && voisins.has(i));
function relie(ms) {
  const cle = (mini ? 'm' : touche + ':' + [...filtre]); if (cle === cleF) return; cleF = cle; voisins = new Set(); if (mini) { fils = acquis(ms); return; }
  if (touche >= 0) { fils = amis(touche).map((j, k) => { voisins.add(j); return { a: touche, b: j, t: ms + k * 90 }; }); return; }
  if (filtre.size) { const F = [...filtre], g = new Map(), un = F.length === 1; // un fil par paire de domaines, plus épais quand il y a plus de liens
    N.forEach((x, i) => { if (!x || !filtre.has(x.dom)) return; for (const j of amis(i)) { const d = N[j].dom; if (d === x.dom || (!un && (!filtre.has(d) || j < i))) continue; const c = un ? d : [x.dom, d].sort().join('/'), v = g.get(c); v ? v.k++ : g.set(c, { a: i, b: j, k: 1 }); } });
    fils = [...g.values()].sort((a, b) => b.k - a.k).slice(0, 9).map((f, k) => { voisins.add(f.b); return { ...f, t: ms + k * 70 }; }); return; }
  fils = acquis(ms);
}
/* sans sélection : les liens entre tes notions apprises, un par paire de domaines. Une fois tracés, ils restent. */
function acquis(ms) {
  const g = new Map(), L = N.map((x, i) => x && x.s > 1 ? i : -1).filter(i => i >= 0).sort((a, b) => N[a].at - N[b].at);
  for (const i of L) for (const j of amis(i)) { if (N[j].s < 2 || N[j].dom === N[i].dom) continue; const c = [N[i].dom, N[j].dom].sort().join('/'); if (!g.has(c)) g.set(c, { a: i, b: j }); }
  let k = 0; return [...g.entries()].slice(0, mini ? 6 : 12).map(([c, f]) => { const t = arrivee.get(f.a) || arrivee.get(f.b); if (traces.has(c)) return { ...f, t: -1e9 }; traces.add(c); return { ...f, t: t || ms + 60 * k++ }; });
}
/* le chemin d'un fil est calculé une seule fois, dans l'espace : deux traits aux angles du dessin, un virage du côté extérieur. Ensuite il ne bouge plus, il tourne avec le reste. */
const VR = [Math.cos(YAW), 0, -Math.sin(YAW)], VN = [Math.sin(YAW) * Math.cos(PIT), Math.sin(PIT), Math.cos(YAW) * Math.cos(PIT)], VH = [-Math.sin(YAW) * Math.sin(PIT), Math.cos(PIT), -Math.cos(YAW) * Math.sin(PIT)], sc = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const ancre = i => [0, 1, 2].map(c => but[4 * i + c] + (N[i].s > 1 && N[i].du ? .62 * sort[3 * i + c] : 0));
function route(a, b) {
  const A3 = ancre(a), B3 = ancre(b), A = [sc(A3, VR), sc(A3, VH)], B = [sc(B3, VR), sc(B3, VH)], x = B[0] - A[0], y = B[1] - A[1], k = Math.floor((Math.atan2(y, x) - Math.PI / 6) / (Math.PI / 3)), p = Math.PI / 6 + k * Math.PI / 3, q = p + Math.PI / 3, [ux, uy, vx, vy] = [Math.cos(p), Math.sin(p), Math.cos(q), Math.sin(q)], d = ux * vy - uy * vx, m = (x * vy - y * vx) / d, n = (ux * y - uy * x) / d;
  if (m < .4 || n < .4) return [A3, B3]; const P = [A[0] + ux * m, A[1] + uy * m], S = [A[0] + vx * n, A[1] + vy * n], C = Math.hypot(...P) >= Math.hypot(...S) ? P : S, z = (sc(A3, VN) + sc(B3, VN)) / 2; return [A3, [0, 1, 2].map(c => VR[c] * C[0] + VH[c] * C[1] + VN[c] * z), B3];
}

/* ---------- les gestes ---------- */
/* sur l'accueil on tourne seulement autour ; dans Explorer la caméra est libre dans tous les sens */
const face = y => new T.Quaternion().setFromEuler(new T.Euler(-PIT, y, 0, 'YXZ')), cam = face(YAW), q1 = new T.Quaternion(), AX = new T.Vector3(1, 0, 0), AY = new T.Vector3(0, 1, 0);
let yaw = YAW, vy = 0, vx = 0, zoom = 1, droit = false, ecart = 0, bouge = 0, tm = 0;
const tourne2 = (x, y) => { if (mini) { yaw += x; cam.copy(face(yaw)); } else cam.multiply(q1.setFromAxisAngle(AY, x)).multiply(q1.setFromAxisAngle(AX, y)).normalize(); };
const glisse = (x, y) => { tm = performance.now(); const k = (mini ? 5 : 4) / Math.min(cv.clientWidth, cv.clientHeight); vy = -x * k; vx = mini ? 0 : -y * k; tourne2(vy, vx); }, pince = d => { if (ecart && !mini) zoom = lim(zoom * d / ecart, .7, 5); ecart = d; bouge = 99; };
const pose = () => { vy = vx = 0; droit = false; ecart = 0; bouge = 0; sens = ''; getSelection()?.removeAllRanges(); }, leve = (t, x, y) => { if (performance.now() - tm > 70) vy = vx = 0; if (bouge < 9) { const b = t.closest?.('button'); b ? b.click() : vise(x, y); } };
/* les doigts : on relit à chaque fois la liste donnée par le téléphone, donc un geste coupé ne peut rien laisser derrière lui */
let sens = '', der = []; const doigts = e => [...e.touches].filter(t => el.contains(t.target)).map(t => [t.clientX, t.clientY]);
el.addEventListener('touchstart', e => { const L = doigts(e); if (L.length === 1) pose(); ecart = 0; der = L; doigt = true; if (!mini && e.cancelable) e.preventDefault(); }, { passive: false });
el.addEventListener('touchmove', e => { const L = doigts(e); if (!L.length) return; if (L.length > 1) { if (e.cancelable) e.preventDefault(); pince(Math.hypot(L[0][0] - L[1][0], L[0][1] - L[1][1])); der = L; return; }
  if (der.length !== 1) { der = L; return; } const x = L[0][0] - der[0][0], y = L[0][1] - der[0][1]; bouge += Math.abs(x) + Math.abs(y);
  if (mini && !sens) { if (bouge < 6) return; sens = Math.abs(x) >= Math.abs(y) ? 'h' : 'v'; } der = L; if (sens === 'v') return; if (e.cancelable) e.preventDefault(); glisse(x, y); }, { passive: false }); // sur l'accueil, un geste vertical fait défiler la page
el.addEventListener('touchend', e => { const L = doigts(e); der = L; ecart = 0; if (L.length) return; doigt = false; const t = e.changedTouches[0]; if (bouge < 9 && e.cancelable) e.preventDefault(); if (sens !== 'v') leve(e.target, t.clientX, t.clientY); }); el.addEventListener('touchcancel', () => { der = []; doigt = false; vy = vx = 0; });
/* la souris */
let doigt = false, souris = null; el.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; pose(); souris = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); });
el.addEventListener('pointermove', e => { if (!souris || e.pointerType === 'touch') return; const x = e.clientX - souris[0], y = e.clientY - souris[1]; souris = [e.clientX, e.clientY]; bouge += Math.abs(x) + Math.abs(y); glisse(x, y); });
el.addEventListener('pointerup', e => { if (!souris || e.pointerType === 'touch') return; souris = null; leve(document.elementFromPoint(e.clientX, e.clientY) || cv, e.clientX, e.clientY); }); el.addEventListener('pointercancel', () => { souris = null; });
cv.addEventListener('keydown', e => { const k = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2] }[e.key]; if (k && (k[0] || !mini)) { e.preventDefault(); droit = false; tourne2(...k); } else if (e.key === 'Enter' && mini) C.surTouche?.(null); });
const remets = () => { yaw = YAW; vy = vx = 0; droit = true; zoom = 1; };
const o = new T.Vector3(), RC = new T.Raycaster();
function vise(X, Y) {
  if (mini) return C.surTouche?.(null);
  const r = cv.getBoundingClientRect(); RC.setFromCamera(new T.Vector2((X - r.left) / r.width * 2 - 1, 1 - (Y - r.top) / r.height * 2), Cam); o.copy(RC.ray.origin).addScaledVector(RC.ray.direction, -200); let m = 1e9, k = -1; const O = o.toArray(), V = RC.ray.direction.toArray(), iso = isole(), marge = 7 / ech / zoom;
  N.forEach((x, i) => { if (!x) return; const h = Math.max(ta[i] / 2, ta[i] / 2 + (x.s > 1 ? 0 : Math.min(.3, marge))); let a = -1e9, b = 1e9; for (let j = 0; j < 3; j++) { const p = pos[4 * i + j] - O[j], t1 = (p - h) / V[j], t2 = (p + h) / V[j]; a = Math.max(a, Math.min(t1, t2)); b = Math.min(b, Math.max(t1, t2)); } if (a > b) return; if (iso && !allume(i)) a += 500; if (x.s < 2) a += 30; if (a < m) { m = a; k = i; } });
  if (k < 0) { if (touche < 0) remets(); C.surTouche?.(null); return; } C.surTouche?.(N[k].id);
}

/* ---------- les noms ---------- */
const bt = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); b.onclick = f; boite.append(b); return { b, l: 0, a: 0, i: null }; };
const etf = FAM.map((t, f) => { const x = bt(t, () => mini ? C.surTouche?.(null) : C.surFiltre?.(doms.filter(d => lieu(d).f === f))); x.b.classList.add('gr'); return x; });
const etd = Array.from({ length: 8 }, () => { const t = bt('', () => t.i && C.surFiltre?.([t.i])); return t; }), etm = Array.from({ length: 6 }, () => { const t = bt('', () => t.i && C.surTouche?.(t.i)); t.b.classList.add('mo'); return t; });

/* ---------- la boucle : elle dort quand le cristal n'est pas à l'écran ---------- */
let t0 = 0, Rh = 0, ech = 0, neuf = true, visible = false, tourne = false; const V = new T.Vector3();
new IntersectionObserver(E => { visible = E[E.length - 1].isIntersecting; reveille(); }).observe(el);
const reveille = () => { if (!tourne && visible && el.isConnected && !document.hidden) { tourne = true; requestAnimationFrame(pas); } }; document.addEventListener('visibilitychange', reveille);
function pas(ms) {
  if (!visible || !el.isConnected || document.hidden) { tourne = false; return; } requestAnimationFrame(pas);
  const dt = Math.min(.05, (ms - t0) / 1000 || .016), W = cv.clientWidth, Ha = cv.clientHeight; t0 = ms; if (!W || !Ha || !N.length) return;
  const q = R.getPixelRatio(); if (cv.width !== Math.floor(W * q) || cv.height !== Math.floor(Ha * q)) R.setSize(W, Ha, false);
  const cal = calme.matches, fixe = cal || neuf, k = fixe ? 1 : 1 - Math.exp(-dt * 9), km = fixe ? 1 : 1 - Math.exp(-dt * 7), t = cal ? 0 : ms / 1000; relie(ms); const iso = isole(); Rh += (G3.r - Rh) * (fixe ? 1 : 1 - Math.exp(-dt * 4)); if (Math.abs(G3.r - Rh) < .01) Rh = G3.r;
  /* l'onde : du nouveau cube vers le cœur, puis partout ; au repos, un battement léger */
  const O = onde, ot = O ? (ms - O.t) / 1000 * 24 : 0, batt = cal ? -9 : (t % 5.2) * 12 - 2; if (O && ot > O.d + Rh * 2.4) onde = null;
  for (let i = 0; i < MAX; i++) {
    const x = N[i], w = x && !x.cache ? but[4 * i + 3] : 0, j = 4 * i; ta[i] += (w - ta[i]) * k; if (Math.abs(w - ta[i]) < .004) ta[i] = w; if (!x || !ta[i]) { pos[j + 3] = 0; continue; }
    const f = dir[i], m = fixe || (ta[i] < .02 && !x.vole) ? 1 : km, det = x.s > 1 && x.du ? .62 : 0; for (let c = 0; c < 3; c++) pos[j + c] = px[3 * i + c] += (but[j + c] + sort[3 * i + c] * det - px[3 * i + c]) * m;
    let e = x.s > 1 ? .16 * Math.exp(-((loin[i] - batt) ** 2) / 5) : 0; if (O && ot > 0) { const vers = f === O.f && ot < O.d + 1, z = vers ? loin[i] - (O.d - ot) : loin[i] - (ot - O.d); e = Math.max(e, Math.min(1, Math.exp(-(z * z) / 4) * O.fort * (vers ? 1 : ot > O.d ? .55 : 0))); }
    if (i === touche && !mini) e = Math.max(e, .35 + .35 * Math.sin(ms / 170)); pos[j + 3] = ta[i] * (1 + Math.min(x.s > 1 ? .3 : .9, e * (x.s > 1 ? .22 : 1))); if (iso && x.s < 2 && allume(i)) pos[j + 3] = Math.max(pos[j + 3], i === touche ? .8 : .5);
    const plein = x.s > 1, vieux = passe && x.d <= passe; inf[2 * i] = iso && !allume(i) ? 7 : !plein ? (x.s ? 3 : iso ? 1 : 6) : vieux ? 6 : x.du ? 4 : x.s > 3 ? 5 : TEINTE[lieu(x.dom).s]; inf[2 * i + 1] = plein || x.s ? e : 0;
  }
  const c0 = 4 * MAX; pos[c0] = pos[c0 + 1] = pos[c0 + 2] = 0; pos[c0 + 3] = COEUR * (1 + .03 * Math.exp(-(batt ** 2) / 8) + (O && ot > 0 ? .1 * Math.exp(-((ot - O.d) ** 2) / 14) : 0)); inf[2 * MAX] = 7; inf[2 * MAX + 1] = O && ot > 0 ? .9 * Math.exp(-((ot - O.d) ** 2) / 14) : 0;
  aP.needsUpdate = aI.needsUpdate = true; g.instanceCount = TOT;
  if (droit) { cam.slerp(face(YAW), fixe ? 1 : 1 - Math.exp(-dt * 7)); if (cam.angleTo(face(YAW)) < .004) { cam.copy(face(YAW)); droit = false; } } else if (!doigt && !souris && Math.abs(vy) + Math.abs(vx) > 5e-4) { tourne2(vy, vx); const f = Math.exp(-dt * 9); vy *= f; vx *= f; }
  const e0 = mini ? Math.min((W / 2 - 12) / Rh / Math.max(.8, Math.abs(Math.cos(yaw)), Math.abs(Math.sin(yaw))), (Ha / 2 - 20) / Rh / .86) : Math.min((W / 2 - 12) / Rh / .86, (Ha / 2 - 30) / Rh / .88); ech = neuf ? e0 : ech + (e0 - ech) * (fixe ? 1 : 1 - Math.exp(-dt * 6)); if (Math.abs(e0 - ech) < e0 * .002) ech = e0; const e = ech * zoom; neuf = false;
  Cam.quaternion.copy(cam); Cam.position.set(0, 0, 100).applyQuaternion(cam); Cam.left = -W / 2 / e; Cam.right = W / 2 / e; Cam.top = Ha / 2 / e; Cam.bottom = -Ha / 2 / e; Cam.near = -300; Cam.far = 400; Cam.updateProjectionMatrix(); Cam.updateMatrixWorld();
  const u = mat.uniforms; V.set(1, 0, 0).applyQuaternion(cam); { const l = Math.hypot(V.x, V.z) || 1; u.droite.value.set(V.x / l, V.z / l); } u.ray.value = Rh * 2.2; u.px.value = e; u.isol.value = iso ? 1 : 0; R.render(Sc, Cam);
  const ecran = (x, y, z) => { V.set(x, y, z).applyMatrix4(Cam.matrixWorldInverse); return [W / 2 + V.x * e, Ha / 2 - V.y * e, Math.atan2(-V.y, V.x)]; }, ici = i => ecran(pos[4 * i], pos[4 * i + 1], pos[4 * i + 2]);
  /* les fils : un câblage fin, aux angles du dessin, immobile une fois tracé */
  if (tr.width !== cv.width || tr.height !== cv.height) { tr.width = cv.width; tr.height = cv.height; } X2.setTransform(q, 0, 0, q, 0, 0); X2.clearRect(0, 0, W, Ha); X2.lineCap = X2.lineJoin = 'round'; const encre = getComputedStyle(tr).color, fond = getComputedStyle(tr).outlineColor, r0 = mini ? 6 : 10;
  for (const f of fils) { const age = (ms - f.t) / 1000; if (age < 0 || !N[f.a] || !N[f.b]) continue; const P = (f.P ||= route(f.a, f.b)).map(z => ecran(...z)); let long = 0; for (let i = 1; i < P.length; i++) long += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    const p1 = cal ? 1 : 1 - (1 - lim(age / .7, 0, 1)) ** 3, fx = 1, l = (mini ? 1.1 : isole() ? 1.6 : 1.3) + (f.k ? Math.min(1, f.k * .14) : 0), trait = (w, c, a, d, o) => { X2.beginPath(); X2.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) { const k = Math.min(r0, Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) / 2, Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) / 2); X2.arcTo(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], k); } X2.lineTo(P[P.length - 1][0], P[P.length - 1][1]); X2.setLineDash(d); X2.lineDashOffset = o; X2.lineWidth = w; X2.strokeStyle = c; X2.globalAlpha = a; X2.stroke(); };
    const plein = p1 >= 1 ? [] : [long * p1, long * 2]; trait(l + 3, fond, fx, plein, 0); trait(l, encre, fx, plein, 0);
    X2.setLineDash([]); X2.globalAlpha = fx; for (const z of p1 > .98 ? [P[0], P[P.length - 1]] : [P[0]]) { X2.beginPath(); X2.arc(z[0], z[1], mini ? 2.2 : 3.4, 0, TAU); X2.fillStyle = fond; X2.fill(); X2.lineWidth = mini ? 1.2 : 1.8; X2.strokeStyle = encre; X2.stroke(); } } X2.globalAlpha = 1;
  /* les noms : directions au bout, ou domaines filtrés, ou notions reliées */
  const mis = [], vu = (t, x, y, ok) => { const w = t.l ||= t.b.offsetWidth; t.a += ((ok ? 1 : 0) - t.a) * (1 - Math.exp(-dt * 12)); if (ok) { x = lim(x, w / 2 + 4, W - w / 2 - 4); y = lim(y, 13, Ha - 13); for (let r = 0; r < 6; r++) { const c = mis.find(m => Math.abs(m[0] - x) < (m[2] + w) / 2 + 4 && Math.abs(m[1] - y) < 25); if (!c) break; y = c[1] + (y >= c[1] ? 26 : -26); if (y < 13 || y > Ha - 13) y = lim(c[1] + (y < 13 ? 26 : -26), 13, Ha - 13); } mis.push([x, y, w]); t.b.style.transform = `translate(${(x - w / 2).toFixed(1)}px,${(y - 13).toFixed(1)}px)`; } t.b.style.opacity = t.a.toFixed(2); t.b.style.visibility = t.a < .02 ? 'hidden' : 'visible'; t.b.style.pointerEvents = ok ? 'auto' : 'none'; }, met = (l, i, nom) => { if (l.i !== i) { l.b.textContent = nom; l.l = 0; l.i = i; } };
  const M = mini ? [] : touche >= 0 ? [touche, ...voisins].slice(0, 6) : []; etm.forEach((l, k) => { const i = M[k] ?? -1; if (i < 0) return vu(l, 0, 0, false); met(l, N[i].id, N[i].nom); const p = ici(i), z = ici(M[0]), a = Math.atan2(p[1] - z[1], p[0] - z[0]); l.b.classList.toggle('moi', !k); k ? vu(l, p[0] + Math.cos(a) * (18 + (l.l || 60) / 2), p[1] + Math.sin(a) * 24, true) : vu(l, p[0], p[1] - 24, true); });
  const F = !mini && touche < 0 && filtre.size < 9 ? [...filtre] : []; etd.forEach((l, k) => { const d = F[k]; if (!d || !G3.bout[d]) return vu(l, 0, 0, false); met(l, d, noms(d)); const b = G3.bout[d], p = ecran(b[0] * 1.03, b[1] * 1.03, b[2] * 1.03); vu(l, p[0], p[1] + Math.sin(p[2]) * 20, true); });
  etf.forEach((l, f) => { const A = AXES[f], p = ecran(A[0] * (Rh + .4), A[1] * (Rh + .4), A[2] * (Rh + .4)); vu(l, p[0], p[1] + Math.sin(p[2]) * (mini ? 12 : 20), !iso); });
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme); new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style'] });
document.fonts?.ready.then(() => [...etf, ...etd, ...etm].forEach(t => { t.l = 0; }));
const C = {
  el, donnees, remets, reveille, mini(on) { if (mini !== on) { mini = on; cleF = ''; fils = []; zoom = 1; yaw = YAW; vy = vx = 0; droit = false; cam.copy(face(YAW)); [...etf].forEach(t => { t.l = 0; }); } el.classList.toggle('mini', on); theme(); reveille(); },
  filtre(l) { filtre = new Set(l); touche = -1; cleF = ''; }, touche(id) { touche = id == null ? -1 : par.get(id) ?? -1; cleF = ''; }, depuis(d) { passe = d || ''; },
  /* de nouveaux cubes arrivent en volant, se posent, et tout s'allume */
  arrive(ids, fort) { const ms = performance.now(), l = ids.map(id => par.get(id)).filter(i => i !== undefined).slice(0, 8); if (!l.length) return; l.forEach((i, k) => { const m = Cam.matrixWorld.elements; const x = N[i]; x.vole = x.cache = 1; ta[i] = 0; setTimeout(() => { x.cache = 0; if (N[i] !== x) return; ta[i] = .02; for (let c = 0; c < 3; c++) px[3 * i + c] = but[4 * i + c] * 1.3 + sort[3 * i + c] * 7 + (m[4 + c] || 0) * 6; onde = { t: performance.now() + 430, f: dir[i], d: loin[i], fort: fort ? 2.2 : 1 }; }, 500 + k * 650); arrivee.set(i, ms + 1500 + k * 650); }); cleF = ''; },
  liens(id) { const i = par.get(id); return i === undefined ? [] : amis(i).map(j => N[j]); }, get essai() { return { N, pos, par, yaw, touche, filtre: [...filtre] }; }
};
theme(); return C;
}
