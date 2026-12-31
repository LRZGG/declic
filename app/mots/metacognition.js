/* Dix sujets : ce que tu sais, et ce que tu crois savoir. */
const S = [90, 75, 20, 60, 35, 85, 15, 50, 70, 30], C = [80, 85, 75, 50, 80, 40, 20, 85, 65, 70], cr = (i, r) => C[i] + (S[i] - C[i]) * r.t / 100;
machine = {
  titre: 'La jauge d\'essence de la tête',
  explication: 'Dix sujets. Bleu : ce que tu sais vraiment. Pointe rouge : ce que tu crois savoir. Te tester ne remplit pas le réservoir, ça règle la jauge. Et c\'est elle qui te dit quoi réviser. Exemple inventé.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [0, 0, 84]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 't', nom: 'À quel point tu t\'es testé (%)', min: 0, max: 100, pas: 5, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { return socle(P, -114, -34, 228, 68) + range(P, S.map((v, i) => { const x = -94 + i * 21, z = cr(i, r) * .8; return { x, y: 0, svg: couleur('bleu', cylindre(P, x, 0, 0, 8, v * .8)) + couleur('rouge', boite(P, x - 8, 12, z, 16, 5, 4, 1)) + trait(P, [x, 15, 0], [x, 15, z], 'lo') }; })); },
  lecture(e, r) { const p = S.filter((v, i) => v < 55 && cr(i, r) >= 55).length, m = Math.round(S.reduce((a, v, i) => a + Math.abs(v - cr(i, r)), 0) / 10); return 'Erreur moyenne de la jauge : **' + m + ' points**. ' + (p ? '**' + p + (p > 1 ? ' sujets fragiles' : ' sujet fragile') + '** que tu crois acquis. Tu ne les réviseras pas.' : 'Plus aucun piège : tu sais exactement quoi réviser.'); }
};
