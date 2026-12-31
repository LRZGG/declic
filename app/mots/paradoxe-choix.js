/* Étude de 2000 : 6 pots, 30 % d'acheteurs ; 24 pots, 3 %. Entre les deux, une droite. Puis 50 études réunies : effet nul. */
const p = (e, r) => e.t ? 20 : Math.max(3, Math.min(30, 30 - (r.n - 6) * 1.5));
machine = {
  titre: 'Le stand de confitures',
  explication: 'En jaune, les pots sur la table. En rouge, ceux qui achètent, sur cinquante personnes arrêtées. D\'abord l\'étude de 2000 : 30 % avec 6 pots, 3 % avec 24, et une droite supposée entre les deux. Puis appuie : la moyenne de 50 expériences, sans effet du nombre.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -56, 30]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Pots sur la table', min: 2, max: 30, pas: 1, valeur: 24 }], boutons: [{ id: 't', nom: 'Une étude, ou cinquante' }], etat: { t: 0 },
  appuie(id, e) { e.t = 1 - e.t; },
  dessine(e, r, P) { const l = [], k = Math.round(p(e, r) / 2); let s = socle(P, -112, -62, 224, 124) + boite(P, -104, -56, 0, 208, 34, 8, 2); for (let i = 0; i < r.n; i++) { const x = -97 + (i % 15) * 13.8, y = -47 + Math.floor(i / 15) * 16; l.push({ x, y, svg: couleur('jaune', cylindre(P, x, y, 8, 4.6, 10)) }); } for (let i = 0; i < 50; i++) { const x = -96 + (i % 17) * 12, y = 4 + Math.floor(i / 17) * 21, on = (i * 19 + 5) % 50 < k; l.push({ x, y, svg: on ? couleur('rouge', cylindre(P, x, y, 0, 4.6, 14)) : cylindre(P, x, y, 0, 4.6, 6) }); } return s + range(P, l); },
  lecture(e, r) { const v = Math.round(p(e, r)); return r.n + ' pots, **' + v + ' % d\'acheteurs**. ' + (e.t ? 'Cinquante expériences réunies : **le nombre de pots ne change rien, en moyenne**. Niveau choisi pour l\'exemple.' : r.n >= 20 ? 'Trop de choix tue le choix ! Quelle belle histoire. Appuie sur le bouton.' : r.n <= 7 ? 'Peu de pots, et ça se vend.' : 'Chaque pot de plus fait fuir un peu de monde. Dans cette étude-là.'); }
};
