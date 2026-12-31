machine = {
  titre: 'Où passent les pièces ?',
  explication: 'Économie fictive. Chaque joueur part avec huit pièces. Le jeu verse une prime bleue au premier puis prélève une taxe rouge au second. Essaie ensuite un achat entre eux.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'p', nom: 'Prime créée', min: 0, max: 8, pas: 1, valeur: 5 },
    { id: 't', nom: 'Taxe détruite', min: 0, max: 8, pas: 1, valeur: 3 },
    { id: 'a', nom: 'Achat au second joueur', min: 0, max: 8, pas: 1, valeur: 2 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -52, 232, 104);
    const pile = (x, n, c, base=0) => {
      for (let i = 0; i < n; i++) s += couleur(c, cylindre(P, x, 0, 5*(i+base), 17, 4.5));
    };
    pile(-84, 8-r.a, '');
    pile(-84, r.p, 'bleu', 8-r.a);
    pile(-26, 8-r.t, '');
    pile(-26, r.a, 'jaune', 8-r.t);
    s += trait(P,[19,-40,1],[19,40,1]);
    pile(65, r.t, 'rouge');
    return s + texte(P,-84,30,1,'A',13) + texte(P,-26,30,1,'B',13) + texte(P,65,30,1,'TAX',12);
  },
  lecture(e, r) {
    return 'A : **' + (8+r.p-r.a) + '**. B : **' + (8+r.a-r.t) + '**. Total : **' + (16+r.p-r.t) + '**. Le jaune change de main. Le rouge est hors jeu.';
  }
};
