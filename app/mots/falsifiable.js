/* Une prévision est une bande sur une règle. Plus elle est étroite, plus elle risque. */
machine = {
  titre: 'Une idée qui prend un risque',
  explication: 'La bande bleue est ta prévision pour demain, entre 0 et 40 degrés. Le pion est ce qui arrive. Une bande qui couvre tout ne peut jamais avoir tort, et ne t\'apprend rien.',
  cadrage: { points: [[-116, -40, -15], [116, -40, -15], [-116, 40, -15], [116, 40, -15], [0, -10, 46]], azimut: 62, elevation: 34, hauteur: 240 },
  reglages: [{ id: 'c', nom: 'Température annoncée (°)', min: 0, max: 40, pas: 1, valeur: 18 }, { id: 'l', nom: 'Marge, en plus ou en moins (°)', min: 1, max: 40, pas: 1, valeur: 4 }], boutons: [{ id: 't', nom: 'Voir demain' }], etat: { t: 21 },
  appuie(id, e) { e.t = Math.round((Math.random() + Math.random()) * 20); },
  dessine(e, r, P) { const X = v => -100 + v * 5, a = Math.max(0, r.c - r.l), b = Math.min(40, r.c + r.l), ok = e.t >= a && e.t <= b; return socle(P, -116, -40, 232, 80) + reglette(P, -100, 100, 22, 5) + texte(P, -100, 37, .3, '0', 10) + texte(P, 100, 37, .3, '40', 10) + couleur('bleu', boite(P, X(a), -20, 0, Math.max(2, X(b) - X(a)), 34, 5, 1)) + couleur(ok ? '' : 'rouge', cylindre(P, X(e.t), -3, ok ? 5 : 0, 7, 24)); },
  lecture(e, r) { const a = Math.max(0, r.c - r.l), b = Math.min(40, r.c + r.l), k = Math.round((b - a) / 40 * 100), ok = e.t >= a && e.t <= b; return 'Il fait ' + e.t + '°. ' + (k >= 100 ? '**Rien ne pouvait te donner tort.** Donc tu n\'as rien prédit.' : ok ? '**Raison**, avec une bande qui couvre ' + k + ' % de la règle. ' + (k < 30 ? 'Là, ça compte.' : 'Mais c\'était facile.') : '**Tort.** Et c\'est utile : tu sais quoi corriger.'); }
};
