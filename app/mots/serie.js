machine = {
  titre: 'Le jour manqué',
  explication: 'Semaine fictive avec une absence. Un joker garde le fil sans ajouter de jour joué.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'j', nom: 'Jour manqué', min: 1, max: 7, pas: 1, valeur: 5 }],
  etat: { joker: false }, boutons: [{ id: 'j', nom: 'Avec ou sans joker' }],
  appuie(id, e) { e.joker = !e.joker; },
  dessine(e, r, P) {
    let s = socle(P, -116, -44, 232, 88);
    for (let i = 1; i <= 7; i++) {
      const x = (i-4)*30, actif = e.joker || i > r.j;
      s += texte(P, x, 30, 1, i, 12);
      if (i !== r.j || e.joker) s += couleur(i === r.j ? 'jaune' : actif ? 'bleu' : '', boite(P, x-12, -20, 0, 24, 32, 24));
      if (i > 1 && (e.joker || i !== r.j && i !== r.j+1)) s += tige(P, [x-18,-4,14], [x-12,-4,14]);
    }
    return s;
  },
  lecture(e, r) {
    return 'Jours joués : **6**. Série en fin de semaine : **' + (e.joker ? 6 : 7-r.j) + '**. ' + (e.joker ? 'Le jaune protège la suite.' : 'Le trou coupe la suite.');
  }
};
