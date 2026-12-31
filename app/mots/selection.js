/* Une population, un milieu. Les mieux placés laissent plus de petits. */
const DEP = Array.from({ length: 24 }, (_, i) => .08 + (i * 7 % 24) / 24 * .5);
machine = {
  titre: 'Personne ne choisit, et pourtant',
  explication: 'Chaque pion a une taille. La ligne rouge est la taille la mieux adaptée au milieu. À chaque génération, les plus éloignés ont moins de petits, et les petits ressemblent à leurs parents, à peu près.',
  cadrage: { points: [[-114, -56, -15], [114, -56, -15], [-114, 56, -15], [114, 56, -15], [-90, -40, 78]], azimut: 60, elevation: 30, hauteur: 300 },
  reglages: [{ id: 'm', nom: 'Taille idéale dans ce milieu', min: 5, max: 95, pas: 5, valeur: 80 }], boutons: [{ id: 'un', nom: 'Une génération' }, { id: 'dix', nom: 'Dix' }, { id: 'z', nom: 'Départ' }], etat: { p: DEP, g: 0 },
  appuie(id, e, r) { if (id === 'z') { e.p = DEP; e.g = 0; return; } for (let k = 0; k < (id === 'un' ? 1 : 10); k++) { const v = e.p.map((t, i) => [Math.abs(t - r.m / 100) + Math.random() * .12, t]).sort((a, b) => a[0] - b[0]).slice(0, 14).map(x => x[1]); e.p = Array.from({ length: 24 }, () => Math.max(.02, Math.min(1, v[Math.floor(Math.random() * v.length)] + (Math.random() - .5) * .14))); e.g++; } },
  dessine(e, r, P) {
    const h = 6 + r.m / 100 * 62; let s = socle(P, -114, -56, 228, 112) + trait(P, [-106, -50, 0], [-106, -50, h], 'mid') + trait(P, [106, -50, 0], [106, -50, h], 'mid') + rayon(P, [-106, -50, h], [106, -50, h]);
    return s + range(P, e.p.map((t, i) => { const x = -88 + (i % 8) * 25, y = -26 + Math.floor(i / 8) * 28; return { x, y, z: 0, svg: couleur(Math.abs(t - r.m / 100) < .12 ? 'rouge' : 'bleu', cylindre(P, x, y, 0, 7, 6 + t * 62)) }; }));
  },
  lecture(e, r) { const m = e.p.reduce((a, b) => a + b, 0) / 24 * 100, d = Math.abs(m - r.m); return (e.g ? 'Génération ' + e.g : 'Au départ') + ' : taille moyenne **' + Math.round(m) + '**, idéal ' + r.m + '. ' + (d < 8 ? 'La population est adaptée. Change le milieu.' : 'Elle est encore loin.'); }
};
