/* Un même quadrillage, deux façons de le décrire. Avec les mauvaises flèches, on se trompe de voisin. */
const G1 = [23, 4], G2 = [-6, 21], pt = (i, j) => [i * G1[0] + j * G2[0], i * G1[1] + j * G2[1]];
function calcul(r) {
  const t = r.t * Math.PI / 180, T = [38 * Math.cos(t), 27 * Math.sin(t)], D = G1[0] * G2[1] - G1[1] * G2[0], al = (T[0] * G2[1] - T[1] * G2[0]) / D, be = (G1[0] * T[1] - G1[1] * T[0]) / D, k = r.k, c2 = Math.round(be), c1 = Math.round(al - k * be), dev = pt(c1 + k * c2, c2);
  let best = null; for (let i = -6; i <= 6; i++) for (let j = -4; j <= 4; j++) { const p = pt(i, j), d = Math.hypot(p[0] - T[0], p[1] - T[1]); if (!best || d < best.d) best = { d, p }; }
  return { T, dev, vrai: best.p, ok: Math.hypot(dev[0] - best.p[0], dev[1] - best.p[1]) < .1 };
}
machine = {
  titre: 'Le point le plus proche',
  explication: 'Le bâton jaune est le message, posé entre les points. La clé secrète est une paire de flèches bien droites : on retombe sur le bon voisin. La clé publique décrit les mêmes points avec des flèches presque couchées : on se trompe.',
  cadrage: { points: [[-114, -62, -15], [114, -62, -15], [-114, 62, -15], [114, 62, -15], [0, -50, 34]], azimut: 58, elevation: 42, hauteur: 300 },
  reglages: [{ id: 'k', nom: 'Coucher les flèches', min: 0, max: 4, pas: 1, valeur: 0 }, { id: 't', nom: 'Déplacer le message', min: 0, max: 355, pas: 5, valeur: 20 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const c = calcul(r), l = []; for (let i = -6; i <= 6; i++) for (let j = -4; j <= 4; j++) { const p = pt(i, j); if (Math.abs(p[0]) < 106 && Math.abs(p[1]) < 54) { const v = Math.hypot(p[0] - c.vrai[0], p[1] - c.vrai[1]) < .1, d = Math.hypot(p[0] - c.dev[0], p[1] - c.dev[1]) < .1, b = cylindre(P, p[0], p[1], 0, 3.6, v || d ? 11 : 5); l.push({ x: p[0], y: p[1], z: 0, svg: v ? couleur('bleu', b) : d ? couleur('rouge', b) : b }); } }
    l.push({ x: c.T[0], y: c.T[1], z: 0, svg: couleur('jaune', cylindre(P, c.T[0], c.T[1], 0, 3, 28)) });
    const b2 = pt(r.k, 1), f = (v) => { const m = Math.min(1, 104 / Math.max(1, Math.abs(v[0]))); return [v[0] * m, v[1] * m, 1.5]; };
    let s = socle(P, -114, -62, 228, 124) + tige(P, [0, 0, 1.5], f(G1)) + tige(P, [0, 0, 1.5], f(b2));
    if (Math.abs(c.dev[0]) < 106 && Math.abs(c.dev[1]) < 54) s += rayon(P, [c.T[0], c.T[1], 1], [c.dev[0], c.dev[1], 1]);
    return s + range(P, l);
  },
  lecture(etat, r) { const c = calcul(r); return (r.k ? 'Flèches couchées. ' : 'Flèches bien droites. ') + (c.ok ? '**Bon voisin trouvé**' + (r.k ? ', par chance. Déplace le message.' : '.') : '**Mauvais voisin** : le vrai est en bleu, celui qu\'on a deviné est en rouge.'); }
};
