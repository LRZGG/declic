/* Un bras à deux ou trois segments. La main reste sur la cible, le reste cherche sa place. */
const C = [62, 40], L3 = [48, 42, 26], L2 = [58, 48];
function bras(e, r) { if (!e.n) { const d = Math.hypot(...C), a = Math.atan2(C[1], C[0]), b = Math.acos((L2[0] ** 2 + d * d - L2[1] ** 2) / (2 * L2[0] * d)), t = r.p >= 50 ? a + b : a - b; return { p: [[0, 0], [L2[0] * Math.cos(t), L2[0] * Math.sin(t)], C], h: 0 }; }
  const f = (150 - r.p * 1.6) * Math.PI / 180, w = [C[0] - L3[2] * Math.cos(f + Math.PI), C[1] - L3[2] * Math.sin(f + Math.PI)], D = Math.hypot(...w), d = Math.min(D, L3[0] + L3[1] - .01), a = Math.atan2(w[1], w[0]), b = Math.acos(Math.max(-1, Math.min(1, (L3[0] ** 2 + d * d - L3[1] ** 2) / (2 * L3[0] * d)))); return { p: [[0, 0], [L3[0] * Math.cos(a + b), L3[0] * Math.sin(a + b)], w, C], h: D > L3[0] + L3[1] }; }
machine = {
  titre: 'La main reste, le coude bouge',
  explication: 'Le bras doit toucher la cible jaune. Avec deux articulations, il n\'a que deux façons de le faire. Ajoutes-en une : il en a une infinité, et la main ne bouge plus d\'un millimètre.',
  cadrage: { points: [[-70, -30, -15], [100, -30, -15], [-70, 30, -15], [100, 30, -15], [30, 0, 104]], azimut: 62, elevation: 22, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Changer de posture', min: 0, max: 100, pas: 1, valeur: 55 }], boutons: [{ id: 'n', nom: 'Deux ou trois articulations' }], etat: { n: 1 },
  appuie(id, e) { e.n = 1 - e.n; },
  dessine(e, r, P) { const o = bras(e, r), q = o.p.map(([x, z]) => [x - 20, 0, Math.max(2, z + 22)]); let s = socle(P, -70, -30, 170, 60) + cylindre(P, -20, 0, 0, 12, 18) + couleur('jaune', cylindre(P, C[0] - 20, 0, 0, 5, C[1] + 18)); for (let i = 1; i < q.length; i++) s += couleur('bleu', tige(P, q[i - 1], q[i])); return s + q.slice(0, -1).map(p => couleur('rouge', cylindre(P, p[0], 0, p[2] - 4, 6, 8))).join(''); },
  lecture(e) { return e.n ? '**Trois articulations** : une infinité de postures pour le même point. Pratique pour contourner un obstacle, pénible à calculer.' : '**Deux articulations** : coude en haut ou coude en bas. Rien d\'autre n\'est possible.'; }
};
