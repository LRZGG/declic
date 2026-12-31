/* On demande un type, on reçoit la pièce. Le montage reste derrière le comptoir. */
const T = [['café', 'bleu'], ['thé', 'jaune'], ['chocolat', 'rouge']];
const forme = (P, t, x, y, z) => couleur(T[t][1], t === 0 ? cylindre(P, x, y, z, 10, 18) : t === 1 ? boite(P, x - 10, y - 10, z, 20, 20, 14, 2) : cylindre(P, x, y, z, 13, 9) + cylindre(P, x, y, z + 9, 8, 9));
machine = {
  titre: 'Le comptoir et la fabrique',
  explication: 'Tu dis « un café », pas comment le faire. Le bloc gris est la fabrique : elle seule connaît les recettes. Pour ajouter une boisson, on change la fabrique, pas les clients.',
  cadrage: { points: [[-116, -44, -15], [116, -44, -15], [-116, 44, -15], [116, 44, -15], [-70, -20, 74]], azimut: 60, elevation: 30, hauteur: 270 },
  reglages: [], boutons: [{ id: '0', nom: 'Café' }, { id: '1', nom: 'Thé' }, { id: '2', nom: 'Chocolat' }],
  etat: { l: [0], t: 1 },
  appuie(id, e) { e.l = [+id, ...e.l].slice(0, 4); e.t = 0; },
  pas(dt, e) { if (e.t >= 1) return false; e.t = Math.min(1, e.t + dt * 2.2); return e.t < 1; },
  dessine(e, r, P) {
    const u = 1 - Math.pow(1 - e.t, 3), av = i => -30 + (i + u) * 32;
    const fab = boite(P, -98, -30, 0, 62, 60, 56, 5) + texte(P, -67, 5, 57, 'fabrique', 11) + cylindre(P, -84, -16, 56, 5, 16);
    return socle(P, -116, -44, 232, 88) + boite(P, -36, -18, 0, 146, 36, 5, 2) + fab + e.l.map((t, i) => [t, i]).filter(q => av(q[1]) < 104 && av(q[1]) > -26).map(([t, i]) => forme(P, t, av(i), 0, 5)).join('');
  },
  lecture(e) { return 'Dernière commande : **' + T[e.l[0]][0] + '**. Le client n\'a pas vu la recette.'; }
};
