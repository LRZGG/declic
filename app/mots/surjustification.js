machine = {
  titre: 'Quand le prix disparaît',
  explication: 'Atelier fictif. Chaque crayon vaut une minute de dessin libre. Avant le concours, les deux groupes dessinaient autant. Imagine la suite.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'a', nom: 'Après un prix promis', min: 0, max: 8, pas: 1, valeur: 3 },
    { id: 'b', nom: 'Sans prix', min: 0, max: 8, pas: 1, valeur: 6 }],
  etat: { avant: false }, boutons: [{ id: 'voir', nom: 'Avant ou après' }],
  appuie(id, e) { e.avant = !e.avant; },
  dessine(e, r, P) {
    let s = socle(P, -116, -55, 232, 110);
    for (const x of [-52, 52]) {
      const n = e.avant ? 6 : x < 0 ? r.a : r.b;
      s += boite(P, x-45, -41, 0, 90, 82, 4);
      for (let i = 0; i < n; i++) {
        const a = x-35+i*10;
        s += couleur(x < 0 ? 'bleu' : '', boite(P, a-4, -26, 4, 8, 56, 7));
        s += plaque(P, [[a-4,-26,11],[a,-37,8],[a+4,-26,11],[a,-26,11]]);
      }
    }
    return s;
  },
  lecture(e, r) {
    return e.avant ? 'Avant : **6 minutes** de chaque côté.' : 'Après : **' + r.a + ' min** en bleu contre **' + r.b + ' min** sans prix. ' + (r.a < 6 && r.a < r.b ? 'Compatible avec une perte d’envie, sans la prouver.' : 'Pas de baisse propre au groupe bleu.');
  }
};
