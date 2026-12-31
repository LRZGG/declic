/* Le saumon mort : cent points du cerveau, et du hasard. */
machine = {
  titre: 'Le saumon mort pense',
  explication: 'Le cerveau d\'un poisson mort, découpé en petits cubes. On teste chacun, au seuil de 5 %. En rouge, ceux qui « s\'allument » par pur hasard. Teste plus de cubes, puis applique la correction.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Cubes testés', min: 1, max: 100, pas: 1, valeur: 60 }], boutons: [{ id: 'c', nom: 'Avec ou sans correction' }, { id: 'h', nom: 'Refaire le scan' }], etat: { c: 0, g: 3 },
  appuie(id, e) { if (id === 'c') e.c = 1 - e.c; else e.g = Math.floor(Math.random() * 1e6) + 1; },
  dessine(e, r, P) { const R = tir(e, r), l = []; for (let i = 0; i < 100; i++) { const x = -95 + (i % 20) * 10, y = -44 + Math.floor(i / 20) * 22, t = i < r.n; l.push({ x, y, svg: couleur(R[i] ? 'rouge' : t ? 'bleu' : '', boite(P, x - 4, y - 8, 0, 8, 16, R[i] ? 18 : t ? 5 : 1, 1)) }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const k = tir(e, r).filter(Boolean).length, p = 100 * (1 - .95 ** r.n); return '**' + k + (k > 1 ? ' zones allumées' : ' zone allumée') + '** chez un poisson mort. ' + (e.c ? 'Avec la correction, le seuil devient ' + (r.n > 1 ? r.n + ' fois plus sévère' : 'le même') + '. ' + (k ? 'Très rare, mais ça arrive.' : 'Le poisson est bien mort.') : 'Avec ' + r.n + (r.n > 1 ? ' tests' : ' test') + ', on a **' + Math.round(p) + ' % de chances** de « découvrir » quelque chose.'); }
};
function tir(e, r) { let g = e.g * 7919 + 13; const R = []; for (let i = 0; i < 100; i++) { g = (g * 16807) % 2147483647; R.push(i < r.n && g / 2147483647 < (e.c ? .05 / r.n : .05)); } return R; }
