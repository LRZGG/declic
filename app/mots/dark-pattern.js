machine = {
  titre: 'Deux portes, deux efforts',
  explication: 'Parcours fictif. Chaque cran réclame un geste. Fais coulisser les verrous du refus jusqu’à rendre les deux chemins aussi courts.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Gestes pour refuser', min: 1, max: 6, pas: 1, valeur: 5 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -55, 232, 110);
    for (const y of [-26, 26]) {
      s += boite(P, -96, y-15, 0, 192, 30, 4);
      s += texte(P, -76, y, 5, y < 0 ? 'OUI' : 'NON', 12);
      for (let i = 0; i < (y < 0 ? 1 : r.n); i++)
        s += couleur(i ? 'rouge' : '', boite(P, 75-i*24, y-15, 4, 6, 30, 32));
    }
    return s;
  },
  lecture(e, r) {
    return r.n === 1 ? 'Un geste de chaque côté. Le choix reste-t-il clair ?' : 'Refuser exige **' + r.n + ' fois** autant de gestes qu’accepter. À quoi servent les **' + (r.n-1) + '** de plus ?';
  }
};
