/* Des copies en plus, des pannes au hasard. Il suffit qu'une copie tienne. */
machine = {
  titre: 'Une copie suffit',
  explication: 'Cent jours, un par case. Chaque serveur tombe un certain nombre de jours. Le site est coupé, en rouge, seulement si tous tombent le même jour. Ajoute une copie. On suppose les pannes indépendantes, ce qui est souvent faux.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Serveurs', min: 1, max: 4, pas: 1, valeur: 1 }, { id: 'p', nom: 'Jours de panne de chacun, sur 100', min: 1, max: 50, pas: 1, valeur: 20 }], boutons: [], etat: {},
  dessine(e, r, P) { const c = Math.round(100 * (r.p / 100) ** r.n), l = []; for (let i = 0; i < 100; i++) { const x = -95 + (i % 20) * 10, y = -44 + Math.floor(i / 20) * 22, k = (i * 37 + 13) % 100 < c, b = boite(P, x - 3.8, y - 8, 0, 7.6, 16, k ? 16 : 4, .5); l.push({ x, y, svg: k ? couleur('rouge', b) : b }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const v = 100 * (r.p / 100) ** r.n; return r.n + (r.n > 1 ? ' serveurs' : ' serveur') + ' : coupé **' + (v < 1 ? nombre(v, v < .1 ? 3 : 2) : nombre(v, v % 1 ? 1 : 0)) + (v >= 2 ? ' jours' : ' jour') + ' sur 100**. ' + (r.n === 1 ? 'Une seule panne suffit.' : 'Il faut que les ' + r.n + ' tombent le même jour.'); }
};
