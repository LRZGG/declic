/* On appuie sur le chiffre. Au début tout monte, puis le chiffre part tout seul. */
const chif = p => 25 + .7 * p, vrai = p => Math.max(2, 25 + .75 * p - .0105 * p * p);
machine = {
  titre: 'Le chiffre part sans la réalité',
  explication: 'Bleu : le chiffre qu\'on récompense. Rouge : ce qu\'il devait mesurer. Augmente la pression. Au début les deux montent, ensuite les gens soignent le chiffre. Courbe inventée, pour montrer la forme.',
  cadrage: { points: [[-112, -46, -15], [112, -46, -15], [-112, 46, -15], [112, 46, -15], [70, 0, 98]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Pression sur le chiffre', min: 0, max: 100, pas: 5, valeur: 75 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = Math.round(r.p / 10), l = []; for (let i = 0; i <= 10; i++) { const x = -95 + i * 19, on = i <= n; for (const [y, f, c] of [[-20, chif, 'bleu'], [18, vrai, 'rouge']]) l.push({ x, y, svg: on ? couleur(c, boite(P, x - 7, y - 9, 0, 14, 18, f(i * 10), 1)) : boite(P, x - 7, y - 9, 0, 14, 18, 1, 1) }); } return socle(P, -112, -46, 224, 92) + range(P, l); },
  lecture(e, r) { const a = Math.round(chif(r.p)), b = Math.round(vrai(r.p)); return 'Le chiffre : **' + a + '**. La réalité : **' + b + '**. ' + (r.p <= 10 ? 'Le chiffre dit à peu près vrai.' : r.p <= 35 ? 'Les deux montent, l\'objectif aide.' : r.p < 75 ? 'La réalité ne suit plus.' : 'Le rapport est excellent, et ça va plus mal qu\'au début.'); }
};
