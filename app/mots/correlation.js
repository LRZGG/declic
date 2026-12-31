/* Un nuage de points plus ou moins aligné. */
const X = [-1.7, -1.4, -1.2, -1, -.8, -.65, -.5, -.3, -.15, 0, .15, .3, .5, .65, .8, 1, 1.2, 1.4, 1.7], B = [.6, -1.1, .9, .2, -1.4, 1.3, -.4, .8, -1.6, 1.5, -.7, .3, 1.2, -1.2, -.2, .9, -.9, .5, -.8];
machine = {
  titre: 'Ils bougent ensemble, et après ?',
  explication: 'Chaque pion est une journée : vers la droite, plus de glaces vendues ; vers le fond, plus de noyades. Même parfaitement alignés, les pions ne disent pas pourquoi. Ici, la vraie cause est la chaleur.',
  cadrage: { points: [[-112, -66, -15], [112, -66, -15], [-112, 66, -15], [112, 66, -15], [0, -60, 20]], azimut: 58, elevation: 44, hauteur: 300 },
  reglages: [{ id: 'c', nom: 'Force du lien', min: -100, max: 100, pas: 5, valeur: 80 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const c = r.c / 100, y = i => c * X[i] + Math.sqrt(1 - c * c) * B[i]; let s = socle(P, -112, -66, 224, 132) + trait(P, [-100, 54, 0], [100, 54, 0], 'mid') + trait(P, [-100, 54, 0], [-100, -54, 0], 'mid');
    if (Math.abs(c) > .25) s += rayon(P, [-90, c * 1.7 * 28, 1], [90, -c * 1.7 * 28, 1]);
    return s + texte(P, 78, 61, .3, 'glaces', 10) + range(P, X.map((x, i) => ({ x: x * 53, y: -y(i) * 28, z: 0, svg: couleur(Math.abs(c) > .6 ? 'rouge' : 'bleu', cylindre(P, x * 53, -y(i) * 28, 0, 4.4, 9)) })));
  },
  lecture(etat, r) { const a = Math.abs(r.c); return 'Corrélation : **' + nombre(r.c / 100, 2) + '**. ' + (a > 95 ? 'Presque une droite. ' : a > 60 ? 'Lien fort. ' : a > 25 ? 'Lien faible. ' : 'Presque rien à voir. ') + (r.c < -25 ? 'Quand l\'un monte, l\'autre baisse.' : a > 60 ? 'Mais interdire les glaces ne sauverait personne.' : ''); }
};
