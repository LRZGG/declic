/* Dix-huit éléments à la suite. Hauteur : l'énergie pour leur arracher un électron, en électronvolts. */
const E = [['Li', 5.4], ['Be', 9.3], ['B', 8.3], ['C', 11.3], ['N', 14.5], ['O', 13.6], ['F', 17.4], ['Ne', 21.6], ['Na', 5.1], ['Mg', 7.6], ['Al', 6], ['Si', 8.2], ['P', 10.5], ['S', 10.4], ['Cl', 13], ['Ar', 15.8], ['K', 4.3], ['Ca', 6.1]];
machine = {
  titre: 'Trouve la bonne largeur',
  explication: 'Les éléments se suivent, du lithium au calcium. Plus c\'est haut, plus il est dur de leur arracher un électron : vraies valeurs. En rouge, trois métaux qui réagissent très fort. Règle la largeur pour les aligner.',
  cadrage: { points: [[-112, -66, -15], [112, -66, -15], [-112, 66, -15], [112, 66, -15], [0, -44, 58]], azimut: 56, elevation: 40, hauteur: 320 },
  reglages: [{ id: 'n', nom: 'Éléments par ligne', min: 5, max: 10, pas: 1, valeur: 6 }], boutons: [], etat: {},
  dessine(e, r, P) { const p = 206 / r.n, q = Math.ceil(18 / r.n), d = Math.min(38, 124 / q), a = Math.min(17, p - 3, d - 4); return socle(P, -112, -66, 224, 132) + range(P, E.map(([n, v], i) => { const x = -103 + p * (i % r.n + .5), y = -62 + 62 - q * d / 2 + d * (Math.floor(i / r.n) + .5), h = v * 2.1, m = ['Li', 'Na', 'K'].includes(n), g = ['Ne', 'Ar'].includes(n), b = boite(P, x - a / 2, y - a / 2, 0, a, a, h, 1); return { x, y, svg: couleur(m ? 'rouge' : g ? 'bleu' : '', b + texte(P, x, y + 3.5, h + .2, n, 9)) }; })); },
  lecture(e, r) { return r.n === 8 ? '**Huit par ligne, tout s\'aligne.** Les métaux vifs d\'un côté, les gaz tranquilles, en bleu, de l\'autre. Le tableau périodique, c\'est ça.' : '**' + r.n + ' par ligne** : les trois rouges sont éparpillés. Il y a pourtant une largeur qui marche.'; }
};
