/* A gagne sur les cas faciles, A gagne sur les cas durs, et A perd au total. */
const T = { A: [95, 40], B: [85, 30] }, tot = (t, d) => t[0] * (1 - d / 100) + t[1] * d / 100;
machine = {
  titre: 'Meilleur partout, pire au total',
  explication: 'Deux hôpitaux. A, en bleu, réussit mieux que B, en rouge, sur les cas faciles et sur les cas durs. Le dernier duo est le total. B reçoit 20 % de cas durs. Change la part de A.',
  cadrage: { points: [[-112, -44, -15], [112, -44, -15], [-112, 44, -15], [112, 44, -15], [-80, 0, 84], [80, 0, 70]], azimut: 62, elevation: 28, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Cas durs chez A (%)', min: 0, max: 100, pas: 5, valeur: 80 }], boutons: [], etat: {},
  dessine(e, r, P) { const D = [[95, 85], [40, 30], [tot(T.A, r.d), tot(T.B, 20)]], l = [], dessus = boite(P, 40, -30, 0, 64, 56, 3, 3); D.forEach((d, i) => d.forEach((v, j) => { const x = -84 + i * 78 + j * 24, z = i === 2 ? 3 : 0; l.push({ x, y: 0, svg: couleur(j ? 'rouge' : 'bleu', cylindre(P, x, 0, z, 10, v * .8)) }); }));
    return socle(P, -112, -44, 224, 88) + dessus + texte(P, -72, 30, .3, 'facile', 10) + texte(P, 6, 30, .3, 'dur', 10) + range(P, l) + texte(P, 84, 36, .3, 'total', 10); },
  lecture(e, r) { const a = tot(T.A, r.d), b = tot(T.B, 20); return 'Réussite totale : **A ' + Math.round(a) + ' %**, **B ' + Math.round(b) + ' %**. ' + (a < b ? 'A est meilleur sur chaque type de cas, et il a l\'air pire.' : 'Ici, le total dit la même chose que le détail.'); }
};
