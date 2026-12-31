const niveaux = r => [0, 18, 36, r.h, 96];
const ecarts = r => niveaux(r).slice(1).map((z, i) => z - niveaux(r)[i]);
machine = {
  titre: 'Le même sommet',
  explication: 'Escalier fictif. Déplace la dernière marche intermédiaire. En rouge, le plus grand écart à franchir.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'h', nom: 'Hauteur de l’avant-dernière marche', min: 36, max: 84, pas: 2, valeur: 44 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -46, 232, 92);
    const d = ecarts(r);
    niveaux(r).slice(1).forEach((z, i) => {
      const x = -95 + i*48;
      s += boite(P, x, -28, 0, 46, 56, z-3);
      s += couleur(d[i] === Math.max(...d) ? 'rouge' : '', boite(P, x, -28, z-3, 46, 56, 3));
    });
    return s;
  },
  lecture(e, r) {
    return 'Écarts : **' + ecarts(r).join(' / ') + '**. La plus haute marche mesure **' + Math.max(...ecarts(r)) + '**.';
  }
};
