/* Dix joueurs, deux matchs. Le score mélange du talent et de la chance. */
const T0 = [44, 52, 47, 58, 50, 41, 55, 49, 60, 46], A0 = [.9, -.7, .1, 1, -.3, -.9, .2, .95, -.6, .4], B0 = [-.2, .5, -.8, .1, .7, .3, -.5, -.1, .4, -.9];
const sc = (t, c, r) => Math.max(4, Math.min(98, 50 + (t - 50) * (1 - r.c / 100) * 2.4 + c * r.c * .45));
machine = {
  titre: 'Les champions retombent',
  explication: 'Devant, le premier match. Derrière, le second, avec les mêmes joueurs. En rouge, les trois meilleurs du premier. Leur talent n\'a pas changé. Mets la chance à zéro, puis à fond.',
  cadrage: { points: [[-114, -46, -15], [114, -46, -15], [-114, 46, -15], [114, 46, -15], [0, -24, 84]], azimut: 60, elevation: 32, hauteur: 300 },
  reglages: [{ id: 'c', nom: 'Part de la chance (%)', min: 0, max: 100, pas: 5, valeur: 70 }], boutons: [{ id: 'r', nom: 'Rejouer les deux matchs' }], etat: { a: A0, b: B0 },
  appuie(id, e) { const h = () => T0.map(() => Math.random() * 2 - 1); e.a = h(); e.b = h(); },
  dessine(e, r, P) { const s1 = T0.map((t, i) => sc(t, e.a[i], r)), s2 = T0.map((t, i) => sc(t, e.b[i], r)), top = s1.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(z => z[1]), l = [];
    T0.forEach((_, i) => { const x = -95 + i * 21; [[s1, 22], [s2, -22]].forEach(([s, y]) => l.push({ x, y, svg: couleur(top.includes(i) ? 'rouge' : '', cylindre(P, x, y, 0, 7, s[i] * .78)) })); }); return socle(P, -114, -46, 228, 92) + range(P, l); },
  lecture(e, r) { const s1 = T0.map((t, i) => sc(t, e.a[i], r)), s2 = T0.map((t, i) => sc(t, e.b[i], r)), top = s1.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(z => z[1]), m = s => top.reduce((a, i) => a + s[i], 0) / 3, a = m(s1), b = m(s2); return 'Les trois meilleurs : **' + Math.round(a) + '** de moyenne, puis **' + Math.round(b) + '**. ' + (r.c === 0 ? 'Sans chance, rien ne bouge.' : a - b > 5 ? 'Personne n\'a mal joué, la chance est juste passée.' : 'Cette fois, la chance les a suivis. C\'est plus rare.'); }
};
