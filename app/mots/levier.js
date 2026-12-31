/* Une vraie barre sur un pivot. On calcule la force à mettre. */
machine = {
  titre: 'Où poser le pivot ?',
  explication: 'À gauche, une charge de 100 kilos, en rouge. À droite, ton effort, en bleu. La barre fait toujours deux mètres. Rapproche le pivot de la charge, et regarde l\'effort fondre. Rien n\'est gratuit : ta main descend plus.',
  cadrage: { points: [[-116, -30, -15], [116, -30, -15], [-116, 30, -15], [116, 30, -15], [-96, 0, 64], [96, 0, 74]], azimut: 64, elevation: 24, hauteur: 280 },
  reglages: [{ id: 'p', nom: 'Distance du pivot à la charge (cm)', min: 10, max: 150, pas: 5, valeur: 40 }], boutons: [], etat: {},
  dessine(e, r, P) { const x = -96 + r.p * .96, F = 100 * r.p / (200 - r.p), z = 24; return socle(P, -116, -30, 232, 60) + range(P, [{ x, y: 0, svg: boite(P, x - 7, -14, 0, 14, 28, z - 3, 1) }]) + boite(P, -98, -8, z - 3, 196, 16, 4, 1) + couleur('rouge', boite(P, -100, -14, z + 1, 28, 28, 30, 2)) + couleur('bleu', cylindre(P, 86, 0, z + 1, 9, Math.min(60, 2 + F * .2))); },
  lecture(e, r) { const F = 100 * r.p / (200 - r.p), k = (200 - r.p) / r.p; return 'Il faut pousser avec **' + Math.round(F) + ' kilos** pour en lever 100. ' + (k > 1.05 ? 'Levier de ' + nombre(k) + ' : ta main descend ' + nombre(k) + ' fois plus que la charge ne monte.' : k > .95 ? 'Pile au milieu, aucun gain.' : 'Du mauvais côté : c\'est plus dur que sans levier.'); }
};
