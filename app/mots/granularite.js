/* Le même relief, vu avec des blocs plus ou moins fins. */
const relief = (x, y) => 14 + 34 * Math.exp(-((x + 28) ** 2 + (y + 14) ** 2) / 700) + 24 * Math.exp(-((x - 34) ** 2 + (y - 20) ** 2) / 260) + 5 * Math.sin(x / 7) * Math.cos(y / 8);
machine = {
  titre: 'La taille du grain',
  explication: 'Le terrain ne change jamais. Seule change la taille des morceaux avec lesquels tu le regardes. Gros grain : vite lu, peu précis. Grain fin : l\'inverse.',
  cadrage: { points: [[-72, -72, -15], [72, -72, -15], [-72, 72, -15], [72, 72, -15], [0, 0, 62]], azimut: 45, elevation: 34, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Affiner le grain', min: 1, max: 8, pas: 1, valeur: 3 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const n = r.n, L = 120, w = L / n, l = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { let h = 0; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) h += relief(-60 + (i + (a + .5) / 4) * w, -60 + (j + (b + .5) / 4) * w); h /= 16; const x = -60 + i * w, y = -60 + j * w, b = boite(P, x + .5, y + .5, 0, w - 1, w - 1, h, 1); l.push({ x, y, z: 0, svg: h > 32 ? couleur('bleu', b) : b }); }
    return socle(P, -72, -72, 144, 144) + range(P, l);
  },
  lecture(etat, r) { const c = r.n * r.n; return '**' + c + (c > 1 ? ' blocs' : ' bloc') + '**. ' + (r.n < 2 ? 'Tu connais la hauteur moyenne, rien d\'autre.' : r.n < 4 ? 'On devine où ça monte.' : r.n < 6 ? 'Les deux bosses se séparent.' : 'Tous les creux se voient, mais il y a beaucoup à lire.'); }
};
