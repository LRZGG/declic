/* La même chose, une discussion, éclairée par trois images. */
const A = ['gagner', 'attaquer', 'avancer', 'arriver', 'écouter', 's\'accorder'], M = [['une guerre', [1, .95, .4, .15, .05, .05], 'On marque des points. Écouter ressemble à une défaite.'], ['un voyage', [.1, .05, 1, .9, .4, .5], 'On part d\'un point, on arrive à un autre. Peu importe qui conduit.'], ['une danse', [.05, .05, .4, .1, 1, .95], 'On suit le rythme de l\'autre. Gagner n\'a plus aucun sens.']];
machine = {
  titre: 'Une lampe dans la cave',
  explication: 'Les six blocs sont les facettes d\'une discussion : gagner, attaquer, avancer, arriver, écouter, s\'accorder. La métaphore est la lampe, en jaune. Change-la, et regarde ce qui reste dans le noir. Hauteurs choisies à la main.',
  cadrage: { points: [[-114, -58, -15], [114, -58, -15], [-114, 58, -15], [114, 58, -15], [0, -30, 66]], azimut: 60, elevation: 34, hauteur: 290 },
  reglages: [{ id: 'm', nom: 'Discuter, c\'est…', min: 1, max: 3, pas: 1, valeur: 1 }], boutons: [], etat: {},
  dessine(e, r, P) { const v = M[r.m - 1][1], X = i => -90 + i * 36, g = v.reduce((a, b, i) => a + b * X(i), 0) / v.reduce((a, b) => a + b, 0); let s = socle(P, -114, -58, 228, 116); v.forEach((h, i) => { if (h > .3) s += rayon(P, [g, 40, 18], [X(i), -10, 2]); }); s += range(P, v.map((h, i) => ({ x: X(i), y: -24, svg: couleur(h > .6 ? 'rouge' : h > .3 ? 'bleu' : '', boite(P, X(i) - 14, -38, 0, 28, 28, 3 + h * 58, 2)) }))); return s + couleur('jaune', cylindre(P, g, 40, 0, 9, 22)); },
  lecture(e, r) { const [n, v, t] = M[r.m - 1], o = A.filter((_, i) => v[i] > .6), k = A.filter((_, i) => v[i] < .2); return 'Discuter, c\'est **' + n + '**. En pleine lumière : ' + o.join(', ') + '. **Dans le noir : ' + k.join(', ') + '.** ' + t; }
};
