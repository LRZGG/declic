machine = {
  titre: 'Le dernier coffre',
  explication: 'Suite fictive sans gain spontané. Les coffres vides restent gris. La garantie donne le lot jaune puis le compte repart. Simule aussi un gain en avance.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'n', nom: 'Seuil de garantie', min: 2, max: 9, pas: 1, valeur: 6 }],
  etat: { essais: 3, gain: false },
  boutons: [{ id: 'ouvrir', nom: 'Ouvrir' }, { id: 'chance', nom: 'Gain précoce' }],
  appuie(id, e, r) {
    const n = e.essais % r.n + 1;
    e.gain = id === 'chance' || n === r.n;
    e.essais = e.gain ? 0 : n;
  },
  dessine(e, r, P) {
    let s = socle(P, -116, -44, 232, 88);
    for (let i = 0; i < r.n; i++) {
      const x = (i-(r.n-1)/2)*23;
      s += boite(P, x-10, -14, 0, 20, 28, 12);
      if (i >= e.essais % r.n) s += couleur(i === r.n-1 ? 'jaune' : 'bleu', boite(P, x-10, -14, 12, 20, 28, 9));
      else s += boite(P, x-10, -15, 12, 20, 4, 21);
    }
    if (e.gain) s += couleur('jaune', cylindre(P, 0, 28, 0, 10, 7));
    return s;
  },
  lecture(e, r) {
    return (e.gain ? 'Lot obtenu, retour à zéro. ' : '') + 'Essais sans gain : **' + e.essais % r.n + '**. Encore **' + (r.n-e.essais % r.n) + '** au maximum.';
  }
};
