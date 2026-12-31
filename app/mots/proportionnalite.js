/* Quatre réponses, de la plus douce à la plus dure. Il faut la plus douce qui suffit. */
const M = [['Ne rien faire', 0, 0], ['Prévenir', 30, 5], ['Encadrer', 65, 20], ['Interdire', 100, 90]];
machine = {
  titre: 'La plus douce qui suffit',
  explication: 'Quatre réponses, de la plus douce à la plus dure. Bleu : ce qu\'elle règle. Rouge : ce qu\'elle coûte en liberté. Le pointillé est la taille du risque. Cherche la première qui le dépasse. Chiffres inventés.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [90, 0, 92]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 'r', nom: 'Taille du risque', min: 5, max: 95, pas: 5, valeur: 45 }, { id: 'm', nom: 'Ta réponse, de douce à dure', min: 1, max: 4, pas: 1, valeur: 4 }], boutons: [], etat: {},
  dessine(e, r, P) { const h = r.r * .82, l = []; let s = socle(P, -114, -44, 228, 88) + trait(P, [-108, -36, 0], [-108, -36, h], 'mid') + trait(P, [108, -36, 0], [108, -36, h], 'mid') + rayon(P, [-108, -36, h], [108, -36, h]); M.forEach(([n, a, c], i) => { const x = -81 + i * 54, on = i === r.m - 1; s += on ? couleur('jaune', boite(P, x - 25, -28, 0, 50, 58, 2, 3)) : ''; [[a, -11, 'bleu'], [c, 11, 'rouge']].forEach(([v, d, k]) => { const b = cylindre(P, x + d, 2, on ? 2 : 0, 9, Math.max(1, v * .82)); l.push({ x: x + d, y: 2, svg: on ? couleur(k, b) : b }); }); }); return s + range(P, l); },
  lecture(e, r) { const [n, a, c] = M[r.m - 1], i = M.findIndex(m => m[1] >= r.r) + 1; return '**' + n + '.** ' + (a < r.r ? 'Le risque n\'est pas couvert. Il faut un cran de plus.' : i < r.m ? 'Ça marche, mais « ' + M[i - 1][0].toLowerCase() + ' » suffisait. **Disproportionné.**' : 'Ça couvre le risque, et rien de plus doux ne suffit. **Proportionné.**'); }
};
