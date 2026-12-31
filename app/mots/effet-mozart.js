/* Un petit coup de pouce qui fond en un quart d'heure. */
const g = (e, r) => (e.t ? 1.2 : 8) * Math.max(0, 1 - r.m / 15);
machine = {
  titre: 'Un génie pendant un quart d\'heure',
  explication: 'Bleu : des étudiants restés en silence. Rouge : ceux qui viennent d\'écouter Mozart. Fais passer les minutes. Le bouton passe de l\'étude de 1993 à l\'ensemble des essais refaits depuis. À droite, en gris, les bébés testés. Points approchés, pour montrer l\'idée.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [0, 0, 96]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'm', nom: 'Minutes après la musique', min: 0, max: 30, pas: 1, valeur: 0 }], boutons: [{ id: 't', nom: '1993, ou tous les essais' }], etat: { t: 0 },
  appuie(id, e) { e.t = 1 - e.t; },
  dessine(e, r, P) { return socle(P, -104, -42, 208, 84) + range(P, [{ x: -62, y: 0, svg: couleur('bleu', cylindre(P, -62, 0, 0, 17, 62)) }, { x: -6, y: 0, svg: couleur('rouge', cylindre(P, -6, 0, 0, 17, 62 + g(e, r) * 3.6)) }, { x: 62, y: 0, svg: cylindre(P, 62, 0, 0, 17, 1) }]); },
  lecture(e, r) { const v = g(e, r); return 'Minute ' + r.m + '. Avantage : **' + nombre(v, 1) + (v >= 2 ? ' points' : ' point') + '**, sur du pliage de papier. ' + (r.m >= 15 ? 'C\'est fini. ' : e.t ? 'Presque rien, une fois tout réuni. ' : '') + 'Bébés testés : **0**. ' + (r.m === 0 && !e.t ? 'Vite, vends un disque.' : ''); }
};
