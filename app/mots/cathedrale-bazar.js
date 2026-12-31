/* Chance qu'un bug soit vu : 1 - (1 - p) puissance (lecteurs réels). */
const v = (e, r) => 1 - .94 ** (r.n * (e.v ? 1 : .04));
machine = {
  titre: 'Assez d\'yeux, vraiment ?',
  explication: 'Cent bugs. En rouge, ceux que quelqu\'un a vus. Plus il y a de monde devant le code, plus il en reste peu. Puis appuie sur le bouton : les mêmes personnes, mais seulement 4 % lisent vraiment. Chaque lecteur trouve 6 % des bugs. Calcul exact, chiffres inventés.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Personnes devant le code', min: 1, max: 100, pas: 1, valeur: 60 }], boutons: [{ id: 'v', nom: 'Elles lisent, ou elles supposent' }], etat: { v: 1 },
  appuie(id, e) { e.v = 1 - e.v; },
  dessine(e, r, P) { const n = Math.round(v(e, r) * 100), l = []; for (let i = 0; i < 100; i++) { const x = -95 + (i % 20) * 10, y = -44 + Math.floor(i / 20) * 22, on = (i * 37 + 11) % 100 < n; l.push({ x, y, svg: on ? couleur('rouge', cylindre(P, x, y, 0, 3.6, 4)) : cylindre(P, x, y, 0, 3.6, 16) }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const n = Math.round(v(e, r) * 100); return r.n + (r.n > 1 ? ' personnes' : ' personne') + ' devant le code. **' + n + (n > 1 ? ' bugs vus' : ' bug vu') + ' sur 100.** ' + (e.v ? n > 90 ? 'Le bazar a raison : presque plus rien ne se cache.' : 'Encore quelques yeux.' : 'Chacun s\'est dit que quelqu\'un d\'autre avait regardé. **' + (100 - n) + ' dorment encore.**'); }
};
