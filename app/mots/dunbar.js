/* La règle graduée des groupes, en échelle logarithmique. Intervalles de l'étude de 2021. */
const X = n => -104 + 208 * Math.log10(Math.max(1, n)) / 3;
machine = {
  titre: 'Cent cinquante, à 370 près',
  explication: 'Une règle de 1 à 1 000 personnes, où chaque tiers multiplie par dix. En jaune, le fameux 150. En rouge, ce que le calcul refait en 2021 permet de dire : entre 4 et 520, ou entre 2 et 336 avec l\'autre méthode. En bleu, ton chiffre à toi.',
  cadrage: { points: [[-114, -40, -15], [114, -40, -15], [-114, 40, -15], [114, 40, -15], [0, 0, 52]], azimut: 60, elevation: 36, hauteur: 270 },
  reglages: [{ id: 'n', nom: 'Tes relations suivies', min: 1, max: 1000, pas: 1, valeur: 60 }], boutons: [{ id: 'm', nom: 'L\'autre méthode' }, { id: 'c', nom: 'Montrer ou cacher la marge' }], etat: { m: 0, c: 1 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) { const [a, b] = e.m ? [2, 336] : [4, 520]; let s = socle(P, -114, -40, 228, 80) + reglette(P, -104, 104, 32, 208 / 9); if (e.c) s += couleur('rouge', boite(P, X(a), -10, 0, X(b) - X(a), 20, 8, 1)); return s + range(P, [{ x: X(150), y: -20, svg: couleur('jaune', cylindre(P, X(150), -20, 0, 6, 46)) }, { x: X(r.n), y: 20, svg: couleur('bleu', cylindre(P, X(r.n), 20, 0, 6, 26)) }]); },
  lecture(e, r) { const [a, b] = e.m ? [2, 336] : [4, 520]; return !e.c ? 'Sans la marge : « la limite est 150 ». Ça sonne très sûr. Ton chiffre à toi : ' + r.n + '.' : 'Marge : de **' + a + ' à ' + b + '**. Avec tes ' + r.n + ', ' + (r.n >= a && r.n <= b ? 'tu es dedans. **150 aussi, et presque tout le monde aussi.**' : '**tu es dehors.** Là, le calcul aurait enfin quelque chose à dire.'); }
};
