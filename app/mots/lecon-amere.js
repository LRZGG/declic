/* Le savoir à la main part haut et plafonne. La méthode générale part bas et suit le calcul. */
const A = c => 48 + 24 * (1 - Math.exp(-c / 3)), B = c => Math.min(96, 6 + 9.2 * c);
machine = {
  titre: 'Ton astuce, puis la vague',
  explication: 'Vers la droite, la puissance de calcul monte. Bleu : la méthode où un expert a tout écrit à la main. Rouge : la méthode générale, qui apprend seule. Avance le curseur et cherche le croisement. Courbes inventées, forme typique.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [100, 0, 92]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'c', nom: 'Puissance de calcul', min: 0, max: 10, pas: 1, valeur: 4 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i <= 10; i++) { const x = -95 + i * 19, v = i <= r.c; l.push({ x, y: -16, svg: couleur(v ? 'bleu' : '', boite(P, x - 7, -26, 0, 14, 20, v ? A(i) * .9 : 1, 1)) }, { x, y: 16, svg: couleur(v ? 'rouge' : '', boite(P, x - 7, 6, 0, 14, 20, v ? B(i) * .9 : 1, 1)) }); } return socle(P, -114, -44, 228, 88) + range(P, l); },
  lecture(e, r) { const a = Math.round(A(r.c)), b = Math.round(B(r.c)); return 'À la main : **' + a + '**. Méthode générale : **' + b + '**. ' + (b < a - 25 ? 'L\'expert rit. Il a raison, pour l\'instant.' : b < a ? 'L\'écart fond. L\'expert ajoute des règles.' : b < a + 8 ? '**Croisement.** Tout se joue là.' : '**Des années de règles, dépassées.** C\'est la partie amère.'); }
};
