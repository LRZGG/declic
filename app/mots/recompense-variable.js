/* Quarante appuis. Le même nombre de récompenses, à intervalle fixe ou au hasard. */
const suite = (n, h) => { let g = 11; const R = []; for (let i = 1; i <= 40; i++) { g = (g * 16807) % 2147483647; R.push(h ? g / 2147483647 < 1 / n : i % n === 0); } return R; };
machine = {
  titre: 'Peut-être la prochaine fois',
  explication: 'Quarante appuis, de gauche à droite et rang par rang. En jaune, ceux qui sont récompensés. En rouge, la plus longue série sans rien. Au hasard, on ne sait jamais quand s\'arrêter : le prochain est peut-être le bon.',
  cadrage: { points: [[-112, -56, -15], [112, -56, -15], [-112, 56, -15], [112, 56, -15], [0, -40, 30]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Une récompense tous les… appuis', min: 1, max: 10, pas: 1, valeur: 5 }], boutons: [{ id: 'h', nom: 'Réglé, ou au hasard' }], etat: { h: 1 },
  appuie(id, e) { e.h = 1 - e.h; },
  dessine(e, r, P) { const S = suite(r.n, e.h), t = trou(S), l = []; for (let i = 0; i < 40; i++) { const x = -94 + (i % 10) * 21, y = -38 + Math.floor(i / 10) * 25, v = S[i], k = !v && i >= t.a && i < t.a + t.n; l.push({ x, y, svg: couleur(v ? 'jaune' : k ? 'rouge' : '', cylindre(P, x, y, 0, 7, v ? 22 : 5)) }); } return socle(P, -112, -56, 224, 112) + range(P, l); },
  lecture(e, r) { const S = suite(r.n, e.h), t = trou(S), g = S.filter(Boolean).length; return (e.h ? 'Au hasard' : 'Réglé') + ' : **' + g + (g > 1 ? ' récompenses' : ' récompense') + '**, et jusqu\'à **' + t.n + (t.n > 1 ? ' appuis' : ' appui') + ' sans rien**. ' + (r.n === 1 ? 'Le jour où ça s\'arrête, on le voit tout de suite.' : e.h ? 'Il en a vu d\'autres : il continue.' : 'Il sait quand elle tombe. Après, il souffle.'); }
};
function trou(S) { let a = 0, n = 0, c = 0; S.forEach((v, i) => { c = v ? 0 : c + 1; if (c > n) { n = c; a = i - c + 1; } }); return { a, n }; }
