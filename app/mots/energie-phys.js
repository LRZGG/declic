/* Une bille sur une rampe : hauteur, vitesse, chaleur. Le total ne bouge pas. */
machine = {
  titre: 'Elle change de forme, pas de total',
  explication: 'La bille descend, puis remonte. Trois colonnes : énergie de hauteur en bleu, de vitesse en rouge, chaleur des frottements en jaune. Additionne-les où tu veux : toujours 100. Un seul aller, sans revenir.',
  cadrage: { points: [[-114, -52, -15], [114, -52, -15], [-114, 52, -15], [114, 52, -15], [-100, -30, 84], [100, -30, 84]], azimut: 60, elevation: 30, hauteur: 310 },
  reglages: [{ id: 'x', nom: 'Position de la bille', min: 0, max: 100, pas: 1, valeur: 35 }, { id: 'f', nom: 'Frottements', min: 0, max: 60, pas: 5, valeur: 20 }], boutons: [], etat: {},
  dessine(e, r, P) { const o = en(r), Z = t => 74 * (2 * t - 1) ** 2, X = t => -100 + 200 * t; let s = socle(P, -114, -52, 228, 104); for (let i = 0; i < 25; i++) { const a = i / 25; s += boite(P, X(a), -44, 0, 8, 26, Math.max(1, Z(a + .02)), 0); } s += couleur('rouge', cylindre(P, X(o.t), -31, Math.max(1, Z(o.t)), 7, 11)); return s + range(P, [[o.h, 'bleu'], [o.v, 'rouge'], [o.c, 'jaune']].map(([v, c], i) => ({ x: -44 + i * 44, y: 36, svg: couleur(c, boite(P, -58 + i * 44, 26, 0, 28, 20, Math.max(.8, v * .36), 1)) }))); },
  lecture(e, r) { const o = en(r), h = Math.round(o.h), c = Math.round(o.c); return 'Hauteur **' + h + '**, vitesse **' + (100 - h - c) + '**, chaleur **' + c + '**. Total : 100. ' + (o.fin ? 'La bille ne peut pas monter plus haut, le reste est parti en chaleur.' : ''); }
};
function en(r) { const g = t => { const h = 100 * (2 * t - 1) ** 2, c = r.f * t; return { t, h, c, v: 100 - h - c }; }; let t = r.x / 100, o = g(t), fin = 0; if (o.v < 0) { fin = 1; while (o.v < 0 && t > .5) { t -= .002; o = g(t); } } o.v = Math.max(0, o.v); o.fin = fin; return o; }
