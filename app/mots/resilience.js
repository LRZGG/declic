/* Un chêne et un roseau sous le même vent. */
machine = {
  titre: 'Le chêne et le roseau',
  explication: 'À gauche, le chêne : il ne bouge pas, jusqu\'au moment où il casse. À droite, le roseau : il plie dès le début, et il se relève. Monte le vent d\'un coup, puis ramène-le à zéro. Seuils inventés.',
  cadrage: { points: [[-104, -36, -15], [104, -36, -15], [-104, 36, -15], [104, 36, -15], [-50, 0, 100], [60, 0, 100]], azimut: 62, elevation: 24, hauteur: 300 },
  reglages: [{ id: 'v', nom: 'Force du vent', min: 0, max: 100, pas: 1, valeur: 50 }], boutons: [{ id: 'z', nom: 'Replanter le chêne' }], etat: { k: 0 },
  appuie(id, e) { e.k = 0; }, pas(dt, e, r) { if (r.v > 70) e.k = 1; return false; },
  dessine(e, r, P) { let s = socle(P, -104, -36, 208, 72); const k = e.k || r.v > 70; s += k ? cylindre(P, -52, 0, 0, 9, 24) + couleur('rouge', boite(P, -34, -9, 0, 60, 18, 18, 8)) : couleur('bleu', cylindre(P, -52, 0, 0, 9, 88)); for (const y of [-14, 0, 14]) { const a = r.v / 100 * 1.25; let x = 50, z = 0; for (let i = 0; i < 9; i++) { const t = a * (i + 1) / 9, X = x + Math.sin(t) * 10, Z = z + Math.cos(t) * 10; s += couleur('bleu', tige(P, [x, y, z], [X, y, Z])); x = X; z = Z; } } return s; },
  lecture(e, r) { const k = e.k || r.v > 70; return 'Vent à ' + r.v + '. Le chêne : **' + (k ? 'cassé' : 'debout, il n\'a pas bougé') + '**. Le roseau : **' + (r.v > 60 ? 'couché' : r.v > 15 ? 'penché' : 'droit') + '**' + (k && r.v < 20 ? '. Le vent est tombé. Un seul s\'en est remis.' : '.'); }
};
