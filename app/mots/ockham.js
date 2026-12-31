/* Chaque supposition en plus doit être vraie elle aussi. Les chances fondent. */
machine = {
  titre: 'Chaque « et si » coûte cher',
  explication: 'La première colonne est une explication sans rien supposer. Chaque marche ajoute une supposition, qui doit être vraie elle aussi. On les imagine indépendantes. Ajoutes-en, et regarde la dernière marche.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [-94, 0, 92]], azimut: 60, elevation: 28, hauteur: 280 },
  reglages: [{ id: 'n', nom: 'Suppositions', min: 0, max: 8, pas: 1, valeur: 4 }, { id: 'p', nom: 'Chances de chacune (%)', min: 50, max: 99, pas: 1, valeur: 80 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i <= 8; i++) { const x = -94 + i * 23.5, h = 88 * (r.p / 100) ** i, on = i <= r.n, b = boite(P, x - 9, -14, 0, 18, 28, on ? h : 1, 1.5); l.push({ x, y: 0, svg: i === r.n ? couleur('rouge', b) : i === 0 ? couleur('bleu', b) : b }); } return socle(P, -114, -34, 228, 68) + range(P, l); },
  lecture(e, r) { const v = Math.round(100 * (r.p / 100) ** r.n); return r.n ? r.n + (r.n > 1 ? ' suppositions, chacune' : ' supposition') + ' à ' + r.p + ' % : **' + v + ' % de chances** que tout tienne. ' + (v < 50 ? 'Moins d\'une chance sur deux.' : 'Ça se défend encore.') : 'Aucune supposition : **100 %**. Commence par celle-là.'; }
};
