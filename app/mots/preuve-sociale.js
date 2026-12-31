/* Milgram, 1968 : 1 complice arrête 4 % des passants, 15 en arrêtent 40 %. Entre les deux, une droite. */
const p = n => 4 + (n - 1) * 36 / 14;
machine = {
  titre: 'Regarder en l\'air, à plusieurs',
  explication: 'En bleu, des complices qui fixent une fenêtre vide. En rouge, les passants qui s\'arrêtent pour regarder aussi, sur cinquante. L\'étude de 1968 a mesuré 4 % avec un complice, 40 % avec quinze. Entre les deux, je suppose une ligne droite.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -56, 44]], azimut: 58, elevation: 40, hauteur: 300 },
  reglages: [{ id: 'n', nom: 'Complices qui regardent', min: 1, max: 15, pas: 1, valeur: 5 }], boutons: [], etat: {},
  dessine(e, r, P) { const k = Math.round(p(r.n) / 2), l = [{ x: 0, y: -54, svg: boite(P, -100, -58, 0, 200, 6, 40, 1) + couleur('jaune', boite(P, -9, -52, 18, 18, 1.5, 14, 1)) }]; for (let i = 0; i < r.n; i++) { const x = -91 + i * 13; l.push({ x, y: -28, svg: couleur('bleu', cylindre(P, x, -28, 0, 4.8, 15)) }); } for (let i = 0; i < 50; i++) { const x = -96 + (i % 17) * 12, y = 2 + Math.floor(i / 17) * 22, on = (i * 19 + 5) % 50 < k; l.push({ x, y, svg: on ? couleur('rouge', cylindre(P, x, y, 0, 4.6, 14)) : cylindre(P, x, y, 0, 4.6, 7) }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const k = Math.round(p(r.n) / 2); return r.n + (r.n > 1 ? ' complices' : ' complice') + ' : **' + nombre(p(r.n), 0) + ' %** des passants s\'arrêtent, soit ' + k + ' sur 50. ' + (r.n === 1 ? 'Un fou qui regarde en l\'air.' : r.n >= 12 ? 'Il doit bien y avoir quelque chose. **Il n\'y a rien.**' : 'Et chaque nouveau devient un complice sans le savoir.'); }
};
