/* Quarante malades traités. Et quarante autres, qu'on oublie de montrer. */
machine = {
  titre: 'Et sans rien faire ?',
  explication: 'Devant, 40 personnes traitées. En rouge, celles qui sont guéries. Impressionnant ? Fais apparaître le groupe témoin, derrière, qui n\'a rien reçu. Puis règle la maladie : certaines passent toutes seules.',
  cadrage: { points: [[-114, -58, -15], [114, -58, -15], [-114, 58, -15], [114, 58, -15], [0, -40, 24]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'g', nom: 'Guérissent tout seuls (%)', min: 0, max: 95, pas: 5, valeur: 85 }, { id: 'e', nom: 'Effet réel du sirop (points)', min: 0, max: 40, pas: 5, valeur: 5 }], boutons: [{ id: 't', nom: 'Montrer ou cacher le témoin' }], etat: { t: 0 },
  appuie(id, e) { e.t = 1 - e.t; },
  dessine(e, r, P) { const a = Math.min(100, r.g + r.e), l = [], gp = (y0, v, c) => { for (let i = 0; i < 40; i++) { const x = -99 + (i % 14) * 15.2, y = y0 + Math.floor(i / 14) * 15, on = (i * 17 + 5) % 40 < Math.round(v * .4), b = cylindre(P, x, y, 0, 5, on ? 14 : 5); l.push({ x, y, svg: on ? couleur(c, b) : b }); } }; gp(12, a, 'rouge'); if (e.t) gp(-46, r.g, 'bleu'); return socle(P, -114, -58, 228, 116) + range(P, l); },
  lecture(e, r) { const a = Math.min(100, r.g + r.e), d = a - r.g; return '**' + a + ' % de guéris** avec le sirop. ' + (e.t ? 'Sans sirop : **' + r.g + ' %**. Le sirop apporte ' + d + (d > 1 ? ' points' : ' point') + '. ' + (d <= 5 ? 'Autant dire presque rien.' : 'Là, il fait quelque chose.') : a >= 70 ? 'Ça donne envie d\'en acheter. Il manque une question.' : 'Bon ou mauvais ? Impossible à dire.'); }
};
