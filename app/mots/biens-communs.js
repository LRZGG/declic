/* L'herbe repousse. On broute. Vrai calcul, année après année, sur 40 ans. */
const an = (e, r) => { const v = e.g ? Math.min(r.v, 5) : r.v; let S = 100, i = 0; for (; i < 40 && S > 1; i++) S = Math.max(0, S + .5 * S * (1 - S / 100) - v * 2.4); return { v, S, i }; };
machine = {
  titre: 'Le pré de tout le monde',
  explication: 'Le pré après quarante ans, en jaune : plus c\'est haut, plus il reste d\'herbe. En rouge, les vaches. Chaque éleveur a intérêt à en ajouter une. Ajoute-les une à une, puis essaie la règle du village : cinq au maximum. Repousse calculée.',
  cadrage: { points: [[-112, -60, -15], [112, -60, -15], [-112, 60, -15], [112, 60, -15], [0, -40, 34]], azimut: 56, elevation: 40, hauteur: 290 },
  reglages: [{ id: 'v', nom: 'Vaches que veulent mettre les éleveurs', min: 0, max: 12, pas: 1, valeur: 5 }], boutons: [{ id: 'g', nom: 'Avec ou sans la règle' }], etat: { g: 0 },
  appuie(id, e) { e.g = 1 - e.g; },
  dessine(e, r, P) { const o = an(e, r), l = []; for (let i = 0; i < 40; i++) { const x = -96 + (i % 10) * 21.4, y = -46 + Math.floor(i / 10) * 30, k = (i * 13 + 3) % 40, va = k < o.v; l.push({ x, y, svg: couleur(o.S > 3 ? 'jaune' : '', boite(P, x - 9.5, y - 13.5, 0, 19, 27, 1 + o.S * .2, 1)) + (va ? couleur('rouge', boite(P, x - 6, y - 4, 1 + o.S * .2, 13, 8, 9, 3)) : '') }); } return socle(P, -112, -60, 224, 120) + range(P, l); },
  lecture(e, r) { const o = an(e, r); return '**' + o.v + (o.v > 1 ? ' vaches' : ' vache') + '.** ' + (o.S > 1 ? 'Au bout de 40 ans, il reste **' + Math.round(o.S) + ' %** de l\'herbe. ' + (e.g && r.v > 5 ? 'La règle a refusé les ' + (r.v - 5) + ' autres.' : r.v === 5 ? 'C\'est la limite. Une de plus…' : 'Le pré tient.') : 'Plus d\'herbe au bout de **' + o.i + ' ans**. Une seule vache de trop suffit, et tout le monde perd tout.'); }
};
