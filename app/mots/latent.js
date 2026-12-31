/* Deux réglages cachés suffisent à ranger six animaux. */
const ANI = [['souris', 1, 1], ['chat', 3, 4], ['chien', 5, 5], ['loup', 6, 8.5], ['vache', 9, 2], ['lion', 8.5, 9.5]];
const px = t => -100 + t * 20, py = f => 56 - f * 11;
machine = {
  titre: 'Un espace latent à deux axes',
  explication: 'Personne n\'a écrit « taille » ni « férocité » sur les photos. Le modèle a trouvé ces axes tout seul. Chaque point de l\'espace est un animal possible, même entre deux.',
  cadrage: { points: [[-118, -62, -15], [118, -62, -15], [-118, 66, -15], [118, 66, -15], [0, -50, 34]], azimut: 60, elevation: 38, hauteur: 290 },
  reglages: [{ id: 't', nom: 'Axe 1 : taille', min: 0, max: 10, pas: .1, valeur: 5.6 }, { id: 'f', nom: 'Axe 2 : férocité', min: 0, max: 10, pas: .1, valeur: 6.8 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const x = px(r.t), y = py(r.f), d = ANI.map(a => Math.hypot(a[1] - r.t, a[2] - r.f)), pro = d.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]).slice(0, 2).map(q => q[1]);
    let s = socle(P, -118, -62, 236, 128);
    for (let i = 0; i <= 10; i += 2) s += trait(P, [px(i), py(0), 0], [px(i), py(10), 0], 'lo') + trait(P, [px(0), py(i), 0], [px(10), py(i), 0], 'lo');
    s += pro.map(i => rayon(P, [x, y, 1], [px(ANI[i][1]), py(ANI[i][2]), 1])).join('');
    s += ANI.map(a => texte(P, px(a[1]), py(a[2]) + 17, 0.2, a[0], 10)).join('');
    return s + range(P, [...ANI.map((a, i) => ({ x: px(a[1]), y: py(a[2]), z: 0, svg: pro.includes(i) ? couleur('bleu', cylindre(P, px(a[1]), py(a[2]), 0, 6, 16)) : cylindre(P, px(a[1]), py(a[2]), 0, 6, 16) })), { x, y, z: 0, svg: couleur('rouge', cylindre(P, x, y, 0, 4.5, 28)) }]);
  },
  lecture(etat, r) { const d = ANI.map(a => [Math.hypot(a[1] - r.t, a[2] - r.f), a[0]]).sort((a, b) => a[0] - b[0]); return 'Ton point : [' + nombre(r.t) + ' ; ' + nombre(r.f) + ']. ' + (d[0][0] < .5 ? 'C\'est **' + d[0][1] + '**.' : 'Entre **' + d[0][1] + '** et **' + d[1][1] + '**.'); }
};
