/* Un avion, des impacts partout. Seuls ceux qui rentrent se laissent compter. */
const Z = [['aile', [-26, -44]], ['aile', [-14, 40]], ['corps', [-52, 4]], ['aile', [-20, -30]], ['moteur', [14, -23]], ['corps', [-34, -5]], ['aile', [-8, 48]], ['queue', [-84, 14]], ['moteur', [10, 23]], ['corps', [-60, -4]], ['aile', [-18, 32]], ['cabine', [58, 3]], ['aile', [-24, -52]], ['queue', [-86, -14]], ['moteur', [16, 25]], ['corps', [-22, 5]], ['aile', [-10, -40]], ['cabine', [64, -4]], ['queue', [-80, 3]], ['moteur', [12, -26]], ['corps', [-44, -2]], ['aile', [-22, 54]], ['cabine', [52, -3]], ['moteur', [18, 21]]];
const perdu = z => z[0] === 'moteur' || z[0] === 'cabine';
machine = {
  titre: 'Où renforcer l\'avion ?',
  explication: 'Bleu : les impacts relevés sur les avions rentrés. Des trous partout, sauf sur les moteurs et la cabine. On blinde les ailes, alors ? Appuie sur le bouton avant de répondre. Avion et impacts inventés.',
  cadrage: { points: [[-112, -66, -15], [112, -66, -15], [-112, 66, -15], [112, 66, -15], [0, -50, 24]], azimut: 56, elevation: 46, hauteur: 300 },
  reglages: [{ id: 'n', nom: 'Avions touchés', min: 4, max: 24, pas: 1, valeur: 24 }], boutons: [{ id: 'v', nom: 'Montrer ou cacher ceux qui manquent' }], etat: { v: 0 },
  appuie(id, e) { e.v = 1 - e.v; },
  dessine(e, r, P) {
    const corps = [[-92, -22, 14, 44, 4], [-30, -60, 28, 52, 4], [-30, 8, 28, 52, 4], [-96, -8, 156, 16, 7], [0, -32, 28, 14, 7], [0, 18, 28, 14, 7]]; let s = socle(P, -112, -66, 224, 132);
    s += range(P, corps.map(([x, y, w, d, h]) => ({ x: x + w / 2, y: y + d / 2, svg: boite(P, x, y, 1, w, d, h, 5) }))) + cylindre(P, 60, 0, 1, 8, 7);
    return s + range(P, Z.slice(0, r.n).filter(z => e.v || !perdu(z)).map(z => ({ x: z[1][0], y: z[1][1], svg: couleur(perdu(z) ? 'rouge' : 'bleu', cylindre(P, z[1][0], z[1][1], 8, 3, 7)) })));
  },
  lecture(e, r) { const k = Z.slice(0, r.n), m = k.filter(perdu).length, n = r.n - m; return e.v ? '**' + m + ' avions ne sont pas rentrés**, tous touchés au moteur ou à la cabine. C\'est là qu\'il faut blinder.' : n + ' avions rentrés, **zéro impact** aux moteurs. Bonne nouvelle, ou mauvais signe ?'; }
};
