machine = {
  titre: 'Passer sous la presse',
  explication: 'Chronologie fictive. Chaque dalle vaut une image. Le bleu protège pendant l’esquive. Les dents de la presse restent dangereuses sur toute leur largeur.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 't', nom: 'Début du coup', min: 1, max: 10, pas: 1, valeur: 4 },
    { id: 'n', nom: 'Durée du coup en images', min: 1, max: 5, pas: 1, valeur: 4 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -46, 232, 92);
    for (let i = 1; i <= 14; i++) {
      const x = (i-7.5)*14, sauf = i >= 4 && i <= 7;
      s += couleur(sauf ? 'bleu' : '', boite(P, x-6, -20, 0, 12, 40, 9));
      if (i >= r.t && i < r.t+r.n)
        s += couleur(sauf ? '' : 'rouge', boite(P, x-5, -12, sauf ? 22 : 9, 10, 24, sauf ? 20 : 33));
      s += texte(P, x, 30, 1, i, 9);
    }
    return s + boite(P, (r.t-8)*14, -15, 42, 14*r.n, 30, 9);
  },
  lecture(e, r) {
    const fin = r.t+r.n-1, n = r.n-Math.max(0, Math.min(7,fin)-Math.max(4,r.t)+1);
    return 'Coup de **' + r.t + ' à ' + fin + '**. ' + (n ? 'Images à découvert : **' + n + '**.' : '**Esquivé** de bout en bout.');
  }
};
