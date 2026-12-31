/* Une règle de 0 à 100, un nombre sans rapport, et des réponses qui glissent vers lui. */
const med = a => 25 + (a - 10) * 20 / 55, EC = [-11, -7, -4, 0, 3, 7, 12];
machine = {
  titre: 'La roue tire les réponses',
  explication: 'Piquet bleu : le nombre sorti de la roue. Pions rouges : sept personnes qui estiment ensuite tout autre chose. Calé sur l\'étude de 1974, où 10 donnait 25 %, et 65 donnait 45 %. Entre les deux, je suppose une ligne droite.',
  cadrage: { points: [[-116, -44, -15], [116, -44, -15], [-116, 44, -15], [116, 44, -15], [0, -20, 62]], azimut: 62, elevation: 32, hauteur: 260 },
  reglages: [{ id: 'a', nom: 'Nombre tiré à la roue', min: 0, max: 100, pas: 5, valeur: 65 }], boutons: [], etat: {},
  dessine(e, r, P) { const X = v => -100 + 2 * v, m = med(r.a); let s = socle(P, -116, -44, 232, 88) + reglette(P, -100, 100, 24, 10) + texte(P, -100, 39, .3, '0', 10) + texte(P, 100, 39, .3, '100', 10);
    s += rayon(P, [X(r.a), -24, 52], [X(m), 6, 14]);
    return s + range(P, [{ x: X(r.a), y: -24, svg: couleur('bleu', cylindre(P, X(r.a), -24, 0, 6, 54)) }, ...EC.map((d, i) => { const x = X(Math.max(1, m + d)), y = i % 2 ? 0 : 13; return { x, y, svg: couleur('rouge', cylindre(P, x, y, 0, 5, 14)) }; })]); },
  lecture(e, r) { return 'La roue dit **' + r.a + '**, les gens répondent autour de **' + Math.round(med(r.a)) + ' %**. ' + (r.a >= 65 ? 'Le grand nombre tire vers le haut.' : r.a <= 20 ? 'Le petit nombre tire vers le bas.' : 'Et pourtant, la roue ne sait rien.'); }
};
