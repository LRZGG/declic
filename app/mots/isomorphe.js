/* Deux dessins, une seule structure : on déforme sans jamais couper un lien. */
const LI = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [2, 4]], NA = [[-84, -40], [-84, 40], [84, 40], [84, -40], [0, 0]], NB = [[-20, -46], [-100, 0], [-20, 46], [96, 0], [36, 0]];
machine = {
  titre: 'Deux formes, une structure',
  explication: 'À gauche du curseur, un plan de métro. À droite, une molécule. Les points bougent, mais chaque lien reste accroché aux mêmes points : les deux sont isomorphes.',
  cadrage: { points: [[-118, -62, -15], [118, -62, -15], [-118, 62, -15], [118, 62, -15], [0, -50, 40]], azimut: 58, elevation: 40, hauteur: 280 },
  reglages: [{ id: 'k', nom: 'Du métro à la molécule', min: 0, max: 1, pas: .01, valeur: 0 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const N = NA.map((a, i) => [a[0] + (NB[i][0] - a[0]) * r.k, a[1] + (NB[i][1] - a[1]) * r.k]);
    return socle(P, -118, -62, 236, 124) + LI.map(l => tige(P, [...N[l[0]], 14], [...N[l[1]], 14])).join('') + range(P, N.map((n, i) => ({ x: n[0], y: n[1], z: 0, svg: couleur(i === 4 ? 'rouge' : 'bleu', cylindre(P, n[0], n[1], 0, 9, 24)) })));
  },
  lecture(etat, r) { return '5 points, 6 liens. ' + (r.k < .05 ? 'Le plan de métro.' : r.k > .95 ? 'La molécule.' : 'En chemin.') + ' **Aucun lien n\'a changé.**'; }
};
