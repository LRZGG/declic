/* Quarante innocents, quarante coupables, et une barre à franchir pour condamner. */
const nq = p => { const t = Math.sqrt(-2 * Math.log(p < .5 ? p : 1 - p)), z = t - (2.30753 + .27061 * t) / (1 + .99229 * t + .04481 * t * t); return p < .5 ? -z : z; };
const I = Array.from({ length: 40 }, (_, i) => 36 + 15 * nq((i + .5) / 40)), C = Array.from({ length: 40 }, (_, i) => 66 + 15 * nq((i + .5) / 40));
machine = {
  titre: 'Où mettre la barre ?',
  explication: 'Vers la droite, plus de preuves. Devant, 40 innocents. Derrière, 40 coupables. À droite de la barre, on condamne. En rouge, les erreurs. Déplace-la : on ne supprime pas les erreurs, on choisit lesquelles. Cas inventés.',
  cadrage: { points: [[-116, -58, -15], [116, -58, -15], [-116, 58, -15], [116, 58, -15], [0, -40, 34]], azimut: 60, elevation: 40, hauteur: 290 },
  reglages: [{ id: 'b', nom: 'Preuves exigées pour condamner', min: 10, max: 95, pas: 1, valeur: 50 }], boutons: [], etat: {},
  dessine(e, r, P) { const X = v => -104 + Math.max(0, Math.min(100, v)) * 2.08, l = [], f = (T, y0, bad) => T.forEach((v, i) => { const x = X(v), y = y0 + (i % 4) * 9, b = bad(v), c = cylindre(P, x, y, 0, 3.6, 11); l.push({ x, y, svg: b ? couleur('rouge', c) : c }); }); f(C, -46, v => v < r.b); f(I, 14, v => v >= r.b); const x = X(r.b); return socle(P, -116, -58, 232, 116) + range(P, l.concat([{ x, y: 0, svg: couleur('bleu', boite(P, x - 1.5, -52, 0, 3, 104, 3, .5)) }])); },
  lecture(e, r) { const a = I.filter(v => v >= r.b).length, b = C.filter(v => v < r.b).length; return '**' + a + (a > 1 ? ' innocents condamnés' : ' innocent condamné') + '**, **' + b + (b > 1 ? ' coupables libres' : ' coupable libre') + '**. ' + (a === 0 ? 'Aucun innocent touché, et voilà le prix.' : b / a >= 10 ? 'Plus de dix pour un : Blackstone serait d\'accord.' : b > a ? 'On protège plutôt les innocents.' : 'On protège mal les innocents.'); }
};
