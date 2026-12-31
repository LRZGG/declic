/* Deux neurones, quatre scènes. L'un ne sert qu'à agir, l'autre répond aussi quand on regarde. */
const S = [['Le singe prend la cacahuète', 1, 1], ['Un chercheur prend la cacahuète', 0, 1], ['La cacahuète est posée là, toute seule', 0, 0], ['Le chercheur fait le geste, sans rien prendre', 0, .15]];
machine = {
  titre: 'Il n\'a pas bougé, et ça crépite',
  explication: 'Bleu : un neurone du geste ordinaire. Rouge : un neurone miroir. Chaque tige est une impulsion. Change de scène, et cherche celle où les deux ne sont pas d\'accord. Nombre d\'impulsions schématique.',
  cadrage: { points: [[-110, -54, -15], [110, -54, -15], [-110, 54, -15], [110, 54, -15], [0, 0, 48]], azimut: 58, elevation: 36, hauteur: 290 },
  reglages: [{ id: 's', nom: 'Scène', min: 1, max: 4, pas: 1, valeur: 2 }], boutons: [], etat: {},
  dessine(e, r, P) { const [, a, b] = S[r.s - 1], k = r.s; let s = socle(P, -110, -54, 220, 108); const l = []; const X = [k === 1 ? -58 : -92, k === 2 ? -52 : k === 4 ? -44 : -14]; l.push({ x: X[0], y: -26, svg: boite(P, X[0] - 9, -36, 0, 18, 20, 24, 5) }); if (k !== 1 && k !== 3) l.push({ x: X[1], y: -26, svg: boite(P, X[1] - 8, -35, 0, 16, 18, 40, 4) }); if (k !== 4) l.push({ x: -72, y: -4, svg: couleur('jaune', boite(P, -77, -8, 0, 11, 7, 6, 3)) }); for (const [y, v, c] of [[-16, a, 'bleu'], [30, b, 'rouge']]) for (let i = 0; i < 12; i++) { const x = 14 + i * 7.6, on = i < Math.round(v * 12); l.push({ x, y, svg: on ? couleur(c, boite(P, x - 2, y - 9, 0, 4, 18, 26 + (i * 5 % 4) * 3, 1)) : boite(P, x - 2, y - 9, 0, 4, 18, 1, 1) }); } return s + range(P, l); },
  lecture(e, r) { const [n, a, b] = S[r.s - 1]; return '**' + n + '.** ' + (a && b ? 'Les deux neurones s\'activent.' : b > .5 ? 'Le bleu se tait. **Le rouge crépite, alors que le singe ne fait rien.**' : b ? 'Presque rien : il faut un vrai but, pas une grimace.' : 'Silence. L\'objet seul ne suffit pas.'); }
};
