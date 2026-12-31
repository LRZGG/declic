/* Sous le seuil, un frémissement. Au-dessus, une impulsion entière. Plus fort : plus souvent, pas plus haut. */
const nb = s => s < 40 ? 0 : 1 + Math.floor((s - 40) / 12);
machine = {
  titre: 'Tout, ou rien du tout',
  explication: 'Tu appuies sur la peau, plus ou moins fort. En bleu, la réponse du neurone au fil du temps. Le pointillé est le seuil. Monte doucement : rien, rien, puis tout d\'un coup. Et ensuite, regarde ce qui augmente vraiment.',
  cadrage: { points: [[-116, -36, -15], [116, -36, -15], [-116, 36, -15], [116, 36, -15], [0, 0, 86]], azimut: 62, elevation: 28, hauteur: 290 },
  reglages: [{ id: 's', nom: 'Force de l\'appui', min: 0, max: 100, pas: 1, valeur: 52 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = nb(r.s), l = [], F = [.12, .55, 1, .45, .06]; for (let i = 0; i < 40; i++) { const x = -102 + i * 5.2; let h = 4 + Math.min(r.s, 40) * .4 * Math.min(1, i / 6) * (n ? .6 : 1); if (n) { const pas = 36 / n, k = Math.floor((i - 2) / pas), j = Math.floor(i - 2 - k * pas); if (i >= 2 && k < n && j < 5) h = 8 + F[j] * 70; } l.push({ x, y: 0, svg: couleur(h > 26 ? 'rouge' : 'bleu', boite(P, x - 2.4, -13, 0, 4.8, 26, h, .5)) }); } const z = 26; return socle(P, -116, -36, 232, 72) + trait(P, [-110, -28, 0], [-110, -28, z], 'mid') + trait(P, [110, -28, 0], [110, -28, z], 'mid') + rayon(P, [-110, -28, z], [110, -28, z]) + range(P, l); },
  lecture(e, r) { const n = nb(r.s); return n ? 'Force ' + r.s + ' : **' + n + (n > 1 ? ' impulsions' : ' impulsion') + '**, ' + (n > 1 ? 'toutes de la même hauteur. Plus fort veut dire plus souvent.' : 'complète. Il a suffi de passer le seuil.') : 'Force ' + r.s + ' : **aucune impulsion**. ' + (r.s > 33 ? 'On y est presque, et pourtant rien ne part.' : 'Un frémissement, puis plus rien.'); }
};
