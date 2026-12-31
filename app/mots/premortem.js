/* L'étude de 1989 : imaginer l'échec comme certain donne environ 30 % de raisons en plus. */
machine = {
  titre: 'Ça a raté. Raconte.',
  explication: 'Chaque cube est une raison d\'échouer trouvée par le groupe. Bleu : la question habituelle, « qu\'est-ce qui pourrait rater ? ». Rouge : les raisons en plus quand on dit « ça a raté ». Environ 30 %, d\'après l\'étude de 1989. Elle ne dit pas si elles sont bonnes.',
  cadrage: { points: [[-110, -50, -15], [110, -50, -15], [-110, 50, -15], [110, 50, -15], [0, -30, 30]], azimut: 58, elevation: 38, hauteur: 280 },
  reglages: [{ id: 'n', nom: 'Raisons trouvées d\'habitude', min: 3, max: 24, pas: 1, valeur: 12 }], boutons: [{ id: 'c', nom: '« Pourrait rater » ou « a raté »' }], etat: { c: 1 },
  appuie(id, e) { e.c = 1 - e.c; },
  dessine(e, r, P) { const t = e.c ? Math.round(r.n * 1.3) : r.n, l = []; for (let i = 0; i < 32; i++) { const x = -88 + (i % 8) * 25, y = -36 + Math.floor(i / 8) * 24, on = i < t; l.push({ x, y, svg: on ? couleur(i < r.n ? 'bleu' : 'rouge', boite(P, x - 8, y - 8, 0, 16, 16, 15, 2)) : boite(P, x - 8, y - 8, 0, 16, 16, 1, 2) }); } return socle(P, -110, -50, 220, 100) + range(P, l); },
  lecture(e, r) { const t = Math.round(r.n * 1.3), d = t - r.n; return e.c ? '« Ça a raté, pourquoi ? » **' + t + ' raisons**, dont ' + d + (d > 1 ? ' que personne n\'avait dites' : ' que personne n\'avait dite') + '. Peut-être de celui qui se taisait.' : '« Qu\'est-ce qui pourrait rater ? » **' + r.n + ' raisons**, et un ou deux silences gênés.'; }
};
