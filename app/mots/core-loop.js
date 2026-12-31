machine = {
  titre: 'La récolte paie les semis',
  explication: 'Potager fictif. Plante une graine, récolte puis garde de quoi repartir. Essaie aussi de tout vendre.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Fruits par graine', min: 1, max: 5, pas: 1, valeur: 3 }],
  boutons: [{ id: 'tour', nom: 'Étape suivante' }, { id: 'vente', nom: 'Vider le stock' }],
  etat: { phase: 1, vendu: 0 },
  appuie(id, e, r) {
    if (e.phase === 3) { e.phase = 0; e.vendu = 0; return; }
    if (e.phase === 2 || (e.phase === 1 && id === 'vente')) {
      e.vendu += r.n - (id === 'vente' ? 0 : 1);
      e.phase = id === 'vente' ? 3 : 0;
    } else if (id === 'tour') e.phase++;
    else e.phase = 3;
  },
  dessine(e, r, P) {
    let s = socle(P, -116, -50, 232, 100) + cylindre(P, -80, 0, 0, 22, 6);
    if (!e.phase) s += couleur('jaune', cylindre(P, -80, 0, 6, 8, 7));
    s += cylindre(P, -8, 0, 0, 23, 24) + cylindre(P, -8, 0, 24, 26, 5);
    if (e.phase === 1) {
      s += tige(P, [-8, 0, 29], [-8, 0, 71]);
      for (let i = 0; i < r.n; i++) {
        const x = -8 + (i % 2 ? 19 : -19), z = 36 + i * 10;
        s += tige(P, [-8, 0, z - 7], [x, 0, z]) + couleur('jaune', cylindre(P, x, 0, z, 7, 9));
      }
    }
    s += boite(P, 46, -26, 0, 56, 52, 7);
    if (e.phase === 2) for (let i = 0; i < r.n; i++) s += couleur('jaune', cylindre(P, 74, 0, 7 + 10*i, 12, 9));
    return s;
  },
  lecture(e) {
    return ['Une graine en réserve. Plante-la.', 'Ça pousse. Passe à la récolte.', 'Garde un fruit pour semer en avançant, ou vends tout.', 'Plus de graines ! Touche pour recommencer.'][e.phase] + ' Fruits vendus : **' + e.vendu + '**.';
  }
};
