machine = {
  titre: 'Quel bouclier emporter ?',
  explication: 'Dix duels fictifs. Ton bouclier arrête seulement les coups de sa couleur. Change les adversaires sans changer les règles.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Adversaires rouges', min: 0, max: 10, pas: 1, valeur: 7 }],
  boutons: [{ id: 'change', nom: 'Changer de bouclier' }], etat: { rouge: true },
  appuie(id, e) { e.rouge = !e.rouge; },
  dessine(e, r, P) {
    let s = socle(P, -116, -55, 232, 110);
    for (let i = 0; i < 10; i++) {
      const x = -90 + 20*i, rouge = i < r.n;
      s += couleur(rouge ? 'rouge' : 'bleu', cylindre(P, x, -30, 0, 7, 28));
      s += trait(P, [x, -20, 1], [x, 12, 1]);
      if (rouge === e.rouge) s += couleur(rouge ? 'rouge' : 'bleu', boite(P, x-9, 12, 0, 18, 8, 20));
      else s += couleur(rouge ? 'rouge' : 'bleu', cylindre(P, x, 34, 0, 5, 6));
    }
    return s;
  },
  lecture(e, r) {
    const n = e.rouge ? r.n : 10 - r.n;
    return 'Bouclier ' + (e.rouge ? 'rouge' : 'bleu') + ' : **' + n + ' coups bloqués**. Avec l’autre : **' + (10-n) + '**.';
  }
};
