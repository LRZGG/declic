/* Entraîné sur une seule friction, ou sur mille. Puis lâché dans le vrai monde. */
const ok = (f, r) => { const s = 5 + r.v * .42; return (100 - r.v * .22) * Math.exp(-((f - 50) ** 2) / (2 * s * s)); };
machine = {
  titre: 'Champion en simulation',
  explication: 'Chaque colonne est un sol, du plus glissant au plus collant. Sa hauteur : la réussite du robot. Il s\'est entraîné autour du milieu. En rouge, le vrai sol. Varie l\'entraînement : il baisse au centre, et tient partout ailleurs. Modèle simplifié.',
  cadrage: { points: [[-114, -36, -15], [114, -36, -15], [-114, 36, -15], [114, 36, -15], [0, 0, 94]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 'v', nom: 'Variété de l\'entraînement', min: 0, max: 100, pas: 5, valeur: 10 }, { id: 'f', nom: 'Le vrai sol', min: 0, max: 100, pas: 5, valeur: 75 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i <= 20; i++) { const f = i * 5, x = -100 + i * 10, h = Math.max(1, ok(f, r) * .9), b = boite(P, x - 4.5, -16, 0, 9, 32, h, 1); l.push({ x, y: 0, svg: couleur(f === r.f ? 'rouge' : 'bleu', b) }); } return socle(P, -114, -36, 228, 72) + range(P, l) + couleur('rouge', cylindre(P, -100 + r.f * 2, 26, 0, 4, 12)); },
  lecture(e, r) { const a = Math.round(ok(50, r)), b = Math.round(ok(r.f, r)); return 'En simulation : **' + a + ' %** de réussite. Sur le vrai sol : **' + b + ' %**. ' + (b < 20 ? 'Il n\'avait jamais rien vu de pareil.' : a - b < 25 ? 'Le vrai monde n\'est qu\'un cas de plus.' : 'Il s\'en sort, à moitié.'); }
};
