/* Douze neurones, chacun son endroit. On lit la position dans la tête du rat. */
const Z = [[-84, -40], [-40, -46], [10, -38], [56, -46], [92, -20], [-94, 4], [-50, -4], [-4, 6], [44, 0], [90, 28], [-66, 42], [24, 44]], act = (z, r) => Math.exp(-((z[0] - r.x) ** 2 + (z[1] - r.y) ** 2) / (2 * 26 * 26));
machine = {
  titre: 'Lire où il est dans sa tête',
  explication: 'Le pion rouge est un rat dans une pièce. Chaque pilier bleu est un neurone, posé à l\'endroit qu\'il préfère. Plus le rat en est proche, plus le neurone crépite. Déplace le rat : la carte s\'allume autour de lui.',
  cadrage: { points: [[-114, -64, -15], [114, -64, -15], [-114, 64, -15], [114, 64, -15], [0, -30, 60]], azimut: 56, elevation: 40, hauteur: 310 },
  reglages: [{ id: 'x', nom: 'Le rat, de gauche à droite', min: -96, max: 96, pas: 4, valeur: 32 }, { id: 'y', nom: 'Le rat, du fond vers toi', min: -48, max: 48, pas: 4, valeur: 12 }], boutons: [], etat: {},
  dessine(e, r, P) { return socle(P, -114, -64, 228, 128) + range(P, [...Z.map(z => { const a = act(z, r); return { x: z[0], y: z[1], svg: couleur(a > .15 ? 'bleu' : '', cylindre(P, z[0], z[1], 0, 8, 3 + a * 58)) }; }), { x: r.x, y: r.y + .1, svg: couleur('rouge', boite(P, r.x - 7, r.y - 4, 0, 14, 8, 7, 3)) }]); },
  lecture(e, r) { const A = Z.map(z => act(z, r)), t = A.reduce((a, b) => a + b, 0), x = Z.reduce((s, z, i) => s + z[0] * A[i], 0) / t, y = Z.reduce((s, z, i) => s + z[1] * A[i], 0) / t, d = Math.hypot(x - r.x, y - r.y), m = A.indexOf(Math.max(...A)) + 1; return 'Le neurone ' + m + ' crépite le plus, et ' + A.filter(a => a > .15).length + ' répondent. En ne regardant qu\'eux, on retrouve sa place **à ' + Math.round(d) + ' cm près**, dans une pièce de 2 mètres.'; }
};
