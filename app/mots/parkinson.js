/* Le travail utile est fixe. Le reste remplit le temps donné. */
machine = {
  titre: 'Le temps donné sera rempli',
  explication: 'Une valise de temps. En bleu, le travail utile : quatre heures, toujours les mêmes. En jaune, ce qui vient remplir le reste : relectures, réunions, couleurs du tableau. En rouge, ce qui manque si on serre trop. Exemple inventé.',
  cadrage: { points: [[-112, -44, -15], [112, -44, -15], [-112, 44, -15], [112, 44, -15], [0, -20, 40]], azimut: 58, elevation: 36, hauteur: 280 },
  reglages: [{ id: 't', nom: 'Temps donné (heures)', min: 1, max: 20, pas: 1, valeur: 14 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i < 20; i++) { const x = -92 + (i % 10) * 20.4, y = -16 + Math.floor(i / 10) * 32, c = i < 4 ? (i < r.t ? 'bleu' : 'rouge') : i < r.t ? 'jaune' : ''; l.push({ x, y, svg: couleur(c, boite(P, x - 8.5, y - 12, 0, 17, 24, c === 'rouge' ? 5 : c ? 24 : 1, 2)) }); } return socle(P, -112, -44, 224, 88) + range(P, l); },
  lecture(e, r) { const j = r.t - 4; return r.t < 4 ? 'Il manque **' + (4 - r.t) + (4 - r.t > 1 ? ' heures utiles' : ' heure utile') + '**. Là, tu bâcles.' : j === 0 ? '**Quatre heures, pile.** Personne n\'a changé la couleur du tableau.' : 'Donné : ' + r.t + ' heures. Utile : 4. **' + j + (j > 1 ? ' heures' : ' heure') + '** pour remplir, soit ' + Math.round(100 * j / r.t) + ' %. Et tout le monde a eu l\'air occupé.'; }
};
