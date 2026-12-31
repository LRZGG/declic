machine = {
  titre: 'Une lame par saison',
  explication: 'Forge fictive à prix et vitesse constants. La première lame ne change jamais. Chaque nouvelle saison ajoute le même bonus. Essaie de le ramener à zéro.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Saisons après la première', min: 1, max: 6, pas: 1, valeur: 5 },
    { id: 'b', nom: 'Bonus par saison', min: 0, max: 4, pas: 1, valeur: 2 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -48, 232, 96);
    for (let i = 0; i <= r.n; i++) {
      const x = (i-r.n/2)*29, z = 18+2*(10+i*r.b);
      s += cylindre(P, x, 0, 0, 4, 17) + boite(P, x-12, -4, 14, 24, 8, 4);
      s += couleur(i === r.n && r.b ? 'rouge' : '', plaque(P, [[x-7,0,18],[x-7,0,z],[x,0,z+9],[x+7,0,z],[x+7,0,18]]));
      s += texte(P, x, 22, 1, 10+i*r.b, 12);
    }
    return s + rayon(P, [-105,0,47], [105,0,47]);
  },
  lecture(e, r) {
    const force = 10+r.n*r.b;
    return 'Même prix : **10** au départ, **' + force + '** maintenant. ' + (force === 10 ? 'Plus de surenchère.' : 'La nouvelle frappe **' + (force-10)*10 + ' %** plus fort.');
  }
};
