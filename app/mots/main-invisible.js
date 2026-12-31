/* Offre = prix, demande = 100 - prix. Chaque jour, le prix bouge vers l'équilibre. */
machine = {
  titre: 'Personne ne fixe le prix',
  explication: 'Bleu : le pain que les boulangers veulent vendre. Rouge : le pain que les gens veulent acheter. Jaune : le prix. Choisis un prix absurde, puis laisse passer les jours. Chacun ne pense qu\'à lui, et les deux colonnes se rejoignent. Modèle simplifié.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [62, 0, 104]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [], boutons: [{ id: 'j', nom: 'Un jour passe' }, { id: 'h', nom: 'Prix trop haut' }, { id: 'b', nom: 'Prix trop bas' }], etat: { p: 85, j: 0 },
  appuie(id, e) { if (id === 'j') { e.p += (100 - 2 * e.p) * .3; e.j++; } else { e.p = id === 'h' ? 85 : 12; e.j = 0; } },
  dessine(e, r, P) { return socle(P, -104, -42, 208, 84) + range(P, [[-62, e.p, 'bleu'], [0, 100 - e.p, 'rouge'], [62, e.p, 'jaune']].map(([x, h, c], i) => ({ x, y: 0, svg: couleur(c, i === 2 ? boite(P, x - 14, -14, 0, 28, 28, Math.max(1, h), 3) : cylindre(P, x, 0, 0, 18, Math.max(1, h))) }))); },
  lecture(e) { const d = Math.round(2 * e.p - 100), j = 'Jour ' + e.j + ', prix ' + Math.round(e.p) + '. '; return j + (d > 3 ? '**' + d + ' pains invendus.** Demain, chaque boulanger baisse un peu son prix. Pour lui.' : d < -3 ? '**Il manque ' + -d + ' pains.** Demain, le prix monte, et de nouveaux boulangers arrivent.' : '**Tout est vendu, personne n\'attend.** Et personne n\'a donné d\'ordre.'); }
};
