const scores = r => [4*(1+r.t), r.f*(1+Math.floor(r.t/3))];
machine = {
  titre: 'Dague ou marteau ?',
  explication: 'Duel fictif. Dès le départ, puis à intervalles réguliers, la dague frappe à chaque seconde et le marteau toutes les trois secondes. Compte aussi le coup à la limite.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 't', nom: 'Durée en secondes', min: 0, max: 8, pas: 1, valeur: 2 },
    { id: 'f', nom: 'Force du marteau', min: 6, max: 16, pas: 1, valeur: 10 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -56, 232, 112);
    scores(r).forEach((score, i) => {
      const y = i ? 25 : -25;
      s += tige(P, [-101, y, 4], [-52, y, 4]);
      s += i ? boite(P, -64, y-17, 0, 16, 34, 16) : plaque(P, [[-85,y-8,6],[-61,y-8,6],[-43,y,6],[-85,y+8,6]]);
      const force = i ? r.f : 4;
      for (let j = 0; j < score/force; j++) s += couleur(i ? 'rouge' : 'bleu', boite(P, -38+j*3*force, y-12, 0, 3*force-1, 24, 16));
    });
    return s;
  },
  lecture(e, r) {
    const [a, b] = scores(r);
    return 'Dégâts en ' + r.t + ' s : dague **' + a + '**, marteau **' + b + '**. ' + (a === b ? 'Égalité.' : a > b ? 'La dague passe devant.' : 'Le marteau passe devant.');
  }
};
