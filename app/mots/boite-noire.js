/* On met un nombre, il en sort un autre. À toi de deviner la règle, puis d'ouvrir. */
const F = [[x => 2 * x + 1, 'double, puis ajoute 1'], [x => x * x, 'multiplie le nombre par lui-même'], [x => 10 - x, 'retire le nombre à 10'], [x => x % 3, 'donne le reste de la division par 3']];
machine = {
  titre: 'Devine sans ouvrir',
  explication: 'Bleu : ce que tu fais entrer. Rouge : ce qui sort. Essaie plusieurs nombres, et devine la règle cachée dans la boîte. Puis vérifie. C\'est comme ça qu\'on étudie une IA dont on ne voit pas l\'intérieur.',
  cadrage: { points: [[-114, -40, -15], [114, -40, -15], [-114, 40, -15], [114, 40, -15], [0, 0, 60], [86, 0, 84]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'x', nom: 'Nombre qui entre', min: 0, max: 7, pas: 1, valeur: 3 }], boutons: [{ id: 'o', nom: 'Ouvrir la boîte' }, { id: 'b', nom: 'Autre boîte' }], etat: { b: 0, o: 0 },
  appuie(id, e) { if (id === 'o') e.o = 1 - e.o; else { e.b = (e.b + 1) % 4; e.o = 0; } },
  dessine(e, r, P) { const y = F[e.b][0](r.x), col = (x, n, c) => { let s = ''; const h = Math.min(6, 84 / Math.max(1, n)); for (let i = 0; i < Math.min(n, 49); i++) s += couleur(c, cylindre(P, x, 0, i * h, 11, Math.max(.6, h - .6))); return s || cylindre(P, x, 0, 0, 11, .8); }; return socle(P, -114, -40, 228, 80) + range(P, [{ x: -84, y: 0, svg: col(-84, r.x, 'bleu') }, { x: 0, y: 0, svg: tige(P, [-66, 0, 4], [-36, 0, 4]) + (e.o ? boite(P, -34, -26, 0, 68, 52, 5, 3) + couleur('jaune', cylindre(P, -12, 0, 5, 12, 10) + cylindre(P, 14, 0, 5, 8, 18)) : boite(P, -34, -26, 0, 68, 52, 48, 3)) + tige(P, [36, 0, 4], [66, 0, 4]) }, { x: 86, y: 0, svg: col(86, y, 'rouge') }]); },
  lecture(e, r) { const y = F[e.b][0](r.x); return 'Entre **' + r.x + '**, sort **' + y + '**. ' + (e.o ? 'La règle : ' + F[e.b][1] + '.' : 'Quelle est la règle ?'); }
};
