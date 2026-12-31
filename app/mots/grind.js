machine = {
  titre: 'Combien de voyages ?',
  explication: 'Mine fictive. Chaque wagon transporte au plus la charge choisie. Le dernier peut partir à moitié vide.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Lingots par wagon', min: 2, max: 12, pas: 1, valeur: 5 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -56, 232, 112);
    for (let j = 0; j < 3; j++) {
      const y = j*34-34;
      for (const d of [-8, 8]) s += tige(P, [-106, y+d, 2], [106, y+d, 2]);
      for (let i = 0; i < 4; i++) {
        const n = Math.min(r.n, 24 - (4*j+i)*r.n), x = -78+i*52;
        if (n <= 0) break;
        s += boite(P, x-20, y-12, 4, 40, 24, 7);
        for (let a = 0; a < n; a++) s += couleur(n < r.n ? 'rouge' : 'jaune', boite(P, x-14, y-9, 11+4*a, 28, 18, 3));
      }
    }
    return s;
  },
  lecture(e, r) {
    const n = Math.ceil(24/r.n);
    return 'Pour **24 lingots**, il faut **' + n + ' voyages**. Le dernier emporte **' + (24-(n-1)*r.n) + '** lingots.';
  }
};
