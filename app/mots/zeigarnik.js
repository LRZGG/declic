machine = {
  titre: 'Ce qui revient en mémoire',
  explication: 'Expérience fictive. Chaque bobine représente une tâche, avec un fil court si elle a été interrompue. Règle combien reviennent en mémoire, en bleu.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'a', nom: 'Interrompues citées', min: 0, max: 5, pas: 1, valeur: 3 },
    { id: 'b', nom: 'Terminées citées', min: 0, max: 5, pas: 1, valeur: 3 }],
  dessine(e, r, P) {
    let s = socle(P, -116, -56, 232, 112);
    for (const y of [-27, 24]) for (let i = 0; i < 5; i++) {
      const x = (i-2)*42, fin = y > 0, h = fin ? 30 : 10;
      s += cylindre(P, x, y, 0, 15, 3) + cylindre(P, x, y, 3, 5, 34);
      s += couleur(i < (fin ? r.b : r.a) ? 'bleu' : '', cylindre(P, x, y, 3, 12, h));
      s += cylindre(P, x, y, 37, 15, 3);
    }
    return s;
  },
  lecture(e, r) {
    return 'Interrompues **' + r.a + '/5**, terminées **' + r.b + '/5**. ' + (r.a > r.b ? 'Écart dans le sens attendu.' : r.a === r.b ? 'Aucun avantage.' : 'Écart inverse.') + ' Une seule comparaison ne tranche pas.';
  }
};
