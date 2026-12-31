/* Une carte cachée. L'éclaireur découvre, le reste se devine. */
const W = 12, H = 7, EN = [[9, 1], [10, 4], [7, 5], [5, 1], [11, 6]];
machine = {
  titre: 'Tu décides sans tout voir',
  explication: 'Les blocs hauts sont le brouillard. Ton éclaireur, en bleu, voit autour de lui. En rouge, les ennemis repérés. Il y en a cinq sur la carte. Déplace-toi : ce que tu quittes des yeux retourne dans le brouillard.',
  cadrage: { points: [[-114, -70, -15], [114, -70, -15], [-114, 70, -15], [114, 70, -15], [0, -40, 26]], azimut: 56, elevation: 44, hauteur: 310 },
  reglages: [{ id: 'x', nom: 'Avancer', min: 0, max: 11, pas: 1, valeur: 4 }, { id: 'y', nom: 'Se décaler', min: 0, max: 6, pas: 1, valeur: 2 }, { id: 'v', nom: 'Portée de la vue', min: 1, max: 4, pas: 1, valeur: 2 }], boutons: [], etat: {},
  dessine(e, r, P) { const X = i => -99 + i * 18, Y = j => -54 + j * 18, l = []; for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const v = Math.hypot(i - r.x, j - r.y) <= r.v + .3, n = v && EN.some(z => z[0] === i && z[1] === j); if (i === r.x && j === r.y) l.push({ x: X(i), y: Y(j), svg: couleur('bleu', cylindre(P, X(i), Y(j), 0, 6.5, 22)) }); else l.push({ x: X(i), y: Y(j), svg: n ? couleur('rouge', cylindre(P, X(i), Y(j), 0, 6.5, 16)) : boite(P, X(i) - 8.5, Y(j) - 8.5, 0, 17, 17, v ? 1 : 12, 1) }); } return socle(P, -114, -70, 228, 140) + range(P, l); },
  lecture(e, r) { let c = 0; for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) if (Math.hypot(i - r.x, j - r.y) <= r.v + .3) c++; const n = EN.filter(z => Math.hypot(z[0] - r.x, z[1] - r.y) <= r.v + .3).length, q = Math.round(100 * c / (W * H)); return 'Tu vois **' + q + ' %** de la carte et **' + n + (n > 1 ? ' ennemis' : ' ennemi') + ' sur 5**. ' + (n === 0 ? 'Rien en vue ne veut pas dire rien.' : n === 5 ? 'Tout est là. Ça n\'arrive jamais.' : 'Et les autres ?'); }
};
