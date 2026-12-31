/* On ajoute la vérité manquante aux règles. Une autre apparaît. */
machine = {
  titre: 'Toujours une de plus, dehors',
  explication: 'En bleu, les règles du système. En rouge, une vérité qu\'elles ne peuvent pas prouver. Ajoute-la aux règles : le système grandit, et une nouvelle vérité rouge apparaît. Ce n\'est qu\'une image, mais le théorème dit bien que ça ne finit jamais.',
  cadrage: { points: [[-112, -60, -15], [112, -60, -15], [-112, 60, -15], [112, 60, -15], [80, 0, 46]], azimut: 56, elevation: 38, hauteur: 290 },
  reglages: [], boutons: [{ id: 'a', nom: 'L\'ajouter aux règles' }, { id: 'z', nom: 'Repartir de cinq' }], etat: { n: 5 },
  appuie(id, e) { e.n = id === 'z' ? 5 : e.n >= 24 ? 5 : e.n + 1; },
  dessine(e, r, P) { const l = [], w = Math.ceil(e.n / 4); for (let i = 0; i < e.n; i++) { const x = -90 + Math.floor(i / 4) * 25, y = -39 + (i % 4) * 26; l.push({ x, y, svg: couleur('bleu', boite(P, x - 10, y - 10, 0, 20, 20, 16, 2)) }); } const x = -90 + w * 25 + 8, y = -26 + (e.n * 17 % 3) * 26; l.push({ x, y, svg: couleur('rouge', cylindre(P, x, y, 0, 10, 34)) }); return socle(P, -112, -60, 224, 120) + range(P, l); },
  lecture(e) { return '**' + e.n + ' règles**, et une vérité dehors. ' + (e.n === 5 ? 'Facile : il suffit de l\'ajouter.' : e.n < 12 ? 'Tu viens de boucher le trou. Il est à côté.' : e.n < 24 ? 'Tu as compris le principe. Gödel aussi, à 24 ans.' : 'On n\'a plus de place. Lui, si.'); }
};
