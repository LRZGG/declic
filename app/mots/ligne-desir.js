/* Une pelouse, trois bâtiments, et des pieds. L'herbe s'use là où on passe. */
const B = [[-88, -40], [88, -34], [-10, 46]], W = 16, H = 9;
const us = (x, y) => { let m = 1e9; for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) { const [x1, y1] = B[a], [x2, y2] = B[b], t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2))); m = Math.min(m, Math.hypot(x - x1 - t * (x2 - x1), y - y1 - t * (y2 - y1))); } return m; };
machine = {
  titre: 'Le plan dessiné avec les pieds',
  explication: 'Trois bâtiments, en rouge, et une pelouse toute neuve, sans allée. Fais passer des gens. Chacun va tout droit, sans se concerter. En jaune, la terre qui apparaît : c\'est là qu\'il faut paver.',
  cadrage: { points: [[-114, -66, -15], [114, -66, -15], [-114, 66, -15], [114, 66, -15], [0, -40, 30]], azimut: 56, elevation: 42, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Passages', min: 0, max: 1000, pas: 20, valeur: 300 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const x = -100 + i * 13.3, y = -56 + j * 14, d = us(x, y), u = 1 - Math.exp(-r.p / 260 * Math.exp(-((d / 9) ** 2))), h = 9 * (1 - u); if (B.some(b => Math.abs(b[0] - x) < 14 && Math.abs(b[1] - y) < 13)) continue; l.push({ x, y, svg: u > .5 ? couleur('jaune', boite(P, x - 6.3, y - 6.6, 0, 12.6, 13.2, 1, .5)) : boite(P, x - 6.3, y - 6.6, 0, 12.6, 13.2, Math.max(1, h), 1) }); } return socle(P, -114, -66, 228, 132) + range(P, [...l, ...B.map(b => ({ x: b[0], y: b[1], svg: couleur('rouge', boite(P, b[0] - 12, b[1] - 11, 0, 24, 22, 28, 2)) }))]); },
  lecture(e, r) { return r.p === 0 ? '**Une belle pelouse.** Où mettrais-tu les allées ?' : r.p < 180 ? r.p + ' passages : l\'herbe se couche, **rien n\'est encore visible**.' : r.p < 500 ? r.p + ' passages : **les sentiers apparaissent**, et ils attirent les suivants.' : r.p + ' passages : **le plan est là.** Personne ne l\'a dessiné.'; }
};
