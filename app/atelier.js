/* L'atelier : les pièces toutes faites pour dessiner une machine. Ce fichier est lu comme du texte et tourne
   dans un worker isolé, avec le kit isométrique (k). Le code écrit par Claude s'y ajoute. */
const S = (p, o) => k.solidSvg(p, o || { tone: 'hi' }), L = (d, t) => k.lineSvg(d, { tone: t || 'mid' });
const couleur = (c, s) => '<g class="' + ({ bleu: 'bl', rouge: 'ro', jaune: 'tri' }[c] || '') + '">' + s + '</g>';
/* trie des pièces { x, y, z, svg } de l'arrière vers l'avant */
const range = (P, l) => l.filter(Boolean).slice().sort((a, b) => k.depthOf([a.x, a.y, a.z || 0], P) - k.depthOf([b.x, b.y, b.z || 0], P)).map(a => a.svg).join('');
function socle(P, x, y, w, d) {
  const p = { x, y, w, d, r: 9 }, t = l => l.slice().sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P)), v = k.corners(p, 9);
  return t(k.corners(p, 18)).map(c => S(k.cylinder(c[0], c[1], 6, -15, 5, P, 24), { tone: 'mid' })).join('') + S(k.slabOf(p, -10, 10, P, 8, 1.4), { tone: 'mid' }) + L(k.planOutline(k.insetPlan(p, 4), 0, P), 'lo') + L(v.map(c => k.ring(c[0], c[1], 2.2, 0, P, 16)).join('')) + k.dotsSvg(v.map(c => k.iso([c[0], c[1], 0], P)), { size: .7 });
}
function reglette(P, x0, x1, y, pas) { const t = k.topTicks(x0, x1, pas, 5, y + .8, 1, [3, 6], P); return S(k.slabOf({ x: x0 - 4, y, w: x1 - x0 + 8, d: 9, r: 1.2 }, 0, 1, P, 3), { tone: 'mid', crease: 'none' }) + L(t.minor, 'lo') + L(t.major, 'hi'); }
/* boite, cylindre et bille posent leur base à la hauteur z */
const boite = (P, x, y, z, w, d, h, r) => S(k.slabOf({ x, y, w, d, r: Math.min(r == null ? 2 : r, w / 2, d / 2) }, z, Math.max(h, .1), P, 4, Math.min(.6, h / 4)));
const cylindre = (P, x, y, z, r, h) => S(k.cylinder(x, y, r, z, Math.max(h, .1), P, 28, Math.min(.5, h / 4)));
function bille(P, x, y, z, r) { const c = k.iso([x, y, z + r], P), q = r * P.scale; return '<circle class="bil" cx="' + c[0] + '" cy="' + c[1] + '" r="' + q + '"/><circle class="bih" cx="' + (c[0] - q * .3) + '" cy="' + (c[1] - q * .35) + '" r="' + q * .28 + '"/>'; }
const trait = (P, a, b, t) => L(k.segment(a, b, P), t || 'hi');
const rayon = (P, a, b) => '<path class="ray" d="' + k.segment(a, b, P) + '"/>';
const courbe = (P, pts) => '<path class="clo2" d="' + k.pathOf(pts.map(p => k.iso(p, P))) + '"/>';
const tige = (P, a, b) => { const d = k.segment(a, b, P); return '<path class="tgb" d="' + d + '"/><path class="tgi" d="' + d + '"/>'; };
const plaque = (P, pts, ombre) => '<path class="iso-shade" data-shade="' + (ombre == null ? 2 : ombre) + '" d="' + k.pathOf(pts.map(p => k.iso(p, P)), true) + '"/>' + L(k.pathOf(pts.map(p => k.iso(p, P)), true), 'hi');
const texte = (P, x, y, z, t, taille) => k.faceTextSvg(k.topMatrix([x, y], z, P, 'x'), String(t).replace(/[&<>]/g, ''), { size: taille || 12, tone: 'hi', anchor: 'middle' });
const nombre = (v, n) => Number(v).toFixed(n == null ? 1 : n).replace('.', ',').replace(/^-/, '−');
