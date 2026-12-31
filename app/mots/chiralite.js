/* Un plateau à trois bras, et son reflet qu'on fait tourner. */
const M = [['bleu', 90], ['rouge', 210], ['jaune', 330]], H = { bleu: 40, rouge: 26, jaune: 13 };
machine = {
  titre: 'Tourne le reflet, pour voir',
  explication: 'À gauche, une pièce à trois bras différents. À droite, son reflet dans un miroir. Tourne-le : tu n\'arriveras jamais à placer les trois bras comme à gauche. Rends deux bras pareils, et tout change.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-60, 0, 50], [60, 0, 50]], azimut: 50, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'a', nom: 'Tourner le reflet (°)', min: 0, max: 360, pas: 10, valeur: 40 }], boutons: [{ id: 's', nom: 'Deux bras pareils, ou non' }], etat: { s: 0 },
  appuie(id, e) { e.s = 1 - e.s; },
  dessine(e, r, P) { const c = t => e.s && t === 'jaune' ? 'rouge' : t, pc = (X, L) => cylindre(P, X, 0, 0, 44, 3) + range(P, [{ x: X, y: 0, svg: cylindre(P, X, 0, 3, 8, 6) }, ...L.map(([t, a]) => { const x = X + 31 * Math.cos(a * Math.PI / 180), y = -31 * Math.sin(a * Math.PI / 180); return { x, y, svg: couleur(c(t), cylindre(P, x, y, 3, 8, H[c(t)])) }; })]); return socle(P, -116, -56, 232, 112) + pc(-58, M) + trait(P, [0, -50, 0], [0, 50, 0]) + pc(58, M.map(([t, a]) => [t, 180 - a + r.a])); },
  lecture(e, r) { const c = t => e.s && t === 'jaune' ? 'rouge' : t, n = M.filter(([t, a]) => M.some(([u, b]) => c(u) === c(t) && Math.abs(((180 - b + r.a - a) % 360 + 540) % 360 - 180) < 6)).length; return n === 3 ? '**Les trois bras coïncident.** Deux bras pareils, et la pièce n\'est plus chirale.' : '**' + n + ' bras sur 3** au bon endroit. ' + (e.s ? 'Continue de tourner, il y a une solution.' : n ? 'Un de bon, les deux autres sont inversés. Toujours.' : 'Tourne encore.'); }
};
