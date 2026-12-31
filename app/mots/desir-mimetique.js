/* Huit jouets identiques. Le désir monte avec le nombre de regards. */
machine = {
  titre: 'Le jouet que l\'autre a pris',
  explication: 'Huit jouets strictement pareils. La hauteur dit à quel point on le veut. Le premier enfant, en bleu, en choisit un au hasard. Ajoute des enfants qui regardent, en rouge. Puis change le choix du premier. Hauteurs inventées.',
  cadrage: { points: [[-112, -44, -15], [112, -44, -15], [-112, 56, -15], [112, 56, -15], [0, -20, 92]], azimut: 58, elevation: 32, hauteur: 300 },
  reglages: [{ id: 'k', nom: 'Enfants qui regardent', min: 0, max: 5, pas: 1, valeur: 3 }, { id: 'j', nom: 'Jouet pris par le premier', min: 1, max: 8, pas: 1, valeur: 3 }], boutons: [], etat: {},
  dessine(e, r, P) { const X = i => -91 + i * 26, l = []; for (let i = 0; i < 8; i++) { const on = i === r.j - 1, h = on ? 14 + 14 * r.k : 12; l.push({ x: X(i), y: -22, svg: couleur(on ? 'jaune' : '', boite(P, X(i) - 9, -31, 0, 18, 18, h, 3)) }); } const c = X(r.j - 1); l.push({ x: c, y: 6, svg: couleur('bleu', cylindre(P, c, 6, 0, 6.5, 22)) }); for (let i = 0; i < r.k; i++) { const x = Math.max(-100, Math.min(100, c + (i - (r.k - 1) / 2) * 19)); l.push({ x, y: 38, svg: couleur('rouge', cylindre(P, x, 38, 0, 6.5, 19)) }); } return socle(P, -112, -44, 224, 100) + range(P, l); },
  lecture(e, r) { const h = 14 + 14 * r.k; return r.k === 0 ? 'Personne ne regarde. **Il vaut les autres**, à peu de chose près.' : 'Le jouet ' + r.j + ' est désiré **' + nombre(h / 12, 1) + ' fois plus** que les sept autres. ' + 'Il est exactement pareil. ' + (r.k >= 4 ? '**Et maintenant, ils se battent.**' : 'Change-le : le désir suivra.'); }
};
