/* Douze semaines. Le raccourci fait gagner du temps, puis on paie à chaque passage. */
const ra = (n, i) => 10 - Math.min(9, i * n / 12), bi = n => n < 3 ? 6 : 10;
machine = {
  titre: 'Vite au début, lent à la fin',
  explication: 'Ce qu\'on livre chaque semaine. Rouge : en prenant des raccourcis. Bleu : en faisant propre, avec trois premières semaines plus lentes. Chaque raccourci ralentit tous les passages suivants. Modèle simplifié.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [-90, 0, 74]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 's', nom: 'Semaine', min: 1, max: 12, pas: 1, valeur: 12 }, { id: 'i', nom: 'Poids des raccourcis', min: 0, max: 12, pas: 1, valeur: 8 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let n = 0; n < 12; n++) { const x = -93 + n * 17, on = n < r.s; for (const [y, v, c] of [[-18, bi(n), 'bleu'], [18, ra(n, r.i), 'rouge']]) l.push({ x, y, svg: on ? couleur(c, boite(P, x - 6.5, y - 10, 0, 13, 20, v * 6, 1)) : boite(P, x - 6.5, y - 10, 0, 13, 20, .8, 1) }); } return socle(P, -114, -44, 228, 88) + range(P, l); },
  lecture(e, r) { let a = 0, b = 0; for (let n = 0; n < r.s; n++) { a += ra(n, r.i); b += bi(n); } a = Math.round(a); return 'Après ' + r.s + (r.s > 1 ? ' semaines' : ' semaine') + ' : **' + a + ' avec raccourcis, ' + b + ' en propre**. ' + (a > b ? 'Le raccourci est encore devant.' : a === b ? 'Égalité.' : 'Les intérêts ont tout mangé.'); }
};
