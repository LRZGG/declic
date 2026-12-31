/* Quarante cas tirés d'une loi de Pareto, rangés du plus petit au plus gros. */
const V = r => { const a = 5 - r.e * .39, L = []; for (let i = 0; i < 40; i++) L.push((1 - (i + .5) / 40) ** (-1 / a)); return L; };
machine = {
  titre: 'Le dernier pèse plus que la foule',
  explication: 'Quarante cas, du plus petit au plus gros. En rouge, le plus gros. En jaune, à droite, sa part du total. Épaissis la queue : la foule ne bouge presque pas, et un seul finit par tout écraser. Calcul exact, sur une loi de Pareto.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [70, 0, 100]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'e', nom: 'Épaisseur de la queue', min: 0, max: 10, pas: 1, valeur: 9 }], boutons: [], etat: {},
  dessine(e, r, P) { const L = V(r), t = L.reduce((a, b) => a + b, 0), m = L[39]; const l = L.map((v, i) => { const x = -104 + i * 4.5; return { x, y: 0, svg: couleur(i === 39 ? 'rouge' : 'bleu', boite(P, x, -16, 0, 4, 32, Math.max(1.5, v / Math.max(m, 6) * 98), .5)) }; }); l.push({ x: 98, y: 0, svg: couleur('jaune', cylindre(P, 98, 0, 0, 10, m / t * 200)) }); return socle(P, -114, -44, 228, 88) + range(P, l); },
  lecture(e, r) { const L = V(r), t = L.reduce((a, b) => a + b, 0), p = Math.round(100 * L[39] / t); return 'Le plus gros fait **' + p + ' % du total**, à lui seul, sur quarante. Il vaut **' + nombre(L[39] / L[20], 0) + ' fois** le cas du milieu. ' + (r.e >= 8 ? 'Ici, la moyenne raconte surtout son histoire à lui.' : r.e <= 2 ? 'Personne ne sort vraiment du lot : la moyenne a un sens.' : 'La moyenne commence à mentir.'); }
};
