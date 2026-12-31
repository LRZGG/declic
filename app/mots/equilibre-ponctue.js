/* Deux histoires, même départ, même arrivée. On ne voit que les fossiles trouvés. */
const G = i => i / 23, S = i => i < 9 ? .02 * (i % 3) : i < 11 ? .3 + (i - 9) * .3 : .94 + .02 * (i % 4);
machine = {
  titre: 'La pente ou la marche ?',
  explication: 'La taille d\'une bête, de millénaire en millénaire. En bleu, les fossiles que tu as trouvés. En creux, ce qui manque. Le bouton change l\'histoire vraie : une pente douce, ou une longue pause et un saut. Commence avec deux fossiles, et devine.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [100, 0, 88]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Fossiles trouvés', min: 2, max: 24, pas: 1, valeur: 24 }], boutons: [{ id: 's', nom: 'L\'autre histoire' }], etat: { s: 1 },
  appuie(id, e) { e.s = 1 - e.s; },
  dessine(e, r, P) { const O = [0, 23, 12, 6, 17, 3, 20, 9, 14, 1, 22, 11, 7, 18, 4, 15, 10, 2, 21, 8, 13, 5, 19, 16].slice(0, r.n); return socle(P, -114, -34, 228, 68) + range(P, Array.from({ length: 24 }, (_, i) => { const x = -101 + i * 8.8, v = O.includes(i); return { x, y: 0, svg: couleur(v ? (e.s && (i === 9 || i === 10) ? 'rouge' : 'bleu') : '', boite(P, x - 3.6, -14, 0, 7.2, 28, v ? 12 + 72 * (e.s ? S(i) : G(i)) : 1, 1)) }; })); },
  lecture(e, r) { return r.n < 4 ? '**' + r.n + ' fossiles.** Un petit au début, un grand à la fin. Change d\'histoire : tu ne vois aucune différence.' : r.n < 12 ? r.n + ' fossiles. ' + (e.s ? 'Tous petits, puis tous grands. **Il manque quelque chose au milieu, ou c\'était un saut ?**' : 'Ça monte à peu près régulièrement.') : e.s ? '**Presque rien, puis tout d\'un coup.** En rouge, le passage : si court qu\'on a failli le rater.' : '**Une pente douce**, celle qu\'on attendait avant 1972.'; }
};
