machine = {
  titre: 'La portée invisible',
  explication: 'Banc d’essai fictif vu en coupe. La lame grise ne change pas. Seule sa zone active, en bleu, peut toucher la cible.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Portée active', min: 40, max: 170, pas: 5, valeur: 100 },
    { id: 'x', nom: 'Position de la cible', min: 0, max: 90, pas: 5, valeur: 35 }],
  dessine(e, r, P) {
    const bout = r.n-80;
    let s = socle(P, -116, -50, 232, 100);
    s += tige(P, [-105,0,20], [-80,0,20]) + boite(P, -84, -19, 3, 5, 38, 34);
    s += plaque(P, [[-79,-8,20],[34,-8,20],[51,0,20],[-79,8,20]]);
    s += couleur('bleu', boite(P, -80, 14, 14, r.n, 6, 12));
    s += couleur(bout >= r.x ? 'rouge' : '', boite(P, r.x, -14, 0, 12, 28, 44));
    return s + rayon(P, [bout, 14, 26], [bout, 34, 0]) + reglette(P, -80, 96, 34, 8);
  },
  lecture(e, r) {
    const ecart = r.x+80-r.n;
    if (ecart <= 0) return '**Touché**. ' + (r.x > 51 ? 'La zone dépasse même la pointe !' : 'Le bord actif atteint la cible.');
    return '**Raté** de ' + ecart + ' unités.' + (r.x <= 51 ? ' Pourtant le dessin de la lame arrive jusque-là.' : '');
  }
};
