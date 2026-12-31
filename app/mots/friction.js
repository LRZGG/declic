/* Huit colonnes partent ensemble. Chacune accroche à sa façon. */
const D = [.35, .9, .15, .6, 1, .45, .75, .25];
machine = {
  titre: 'Tous partis à l\'heure',
  explication: 'Huit groupes partent de la ligne de gauche et doivent arriver ensemble, au pointillé. C\'est le plan. En bleu, où ils sont vraiment. Ajoute de la friction : personne ne désobéit, et pourtant, plus rien n\'est aligné. Retards inventés.',
  cadrage: { points: [[-112, -64, -15], [112, -64, -15], [-112, 64, -15], [112, 64, -15], [0, 0, 24]], azimut: 56, elevation: 44, hauteur: 300 },
  reglages: [{ id: 'f', nom: 'Friction', min: 0, max: 10, pas: 1, valeur: 6 }, { id: 't', nom: 'Heures de marche', min: 0, max: 10, pas: 1, valeur: 10 }], boutons: [], etat: {},
  dessine(e, r, P) { let s = socle(P, -112, -64, 224, 128) + rayon(P, [90, -58, .5], [90, 58, .5]); const l = []; D.forEach((d, i) => { const y = -52 + i * 15, x = -98 + 188 * r.t / 10 * (1 - d * r.f * .085); s += trait(P, [-98, y, .4], [x, y, .4]); l.push({ x, y, svg: couleur(x > 88 ? 'bleu' : r.t === 10 ? 'rouge' : 'bleu', boite(P, x - 7, y - 4.5, 0, 14, 9, 13, 2)) }); }); return s + range(P, l); },
  lecture(e, r) { const A = D.map(d => 1 - d * r.f * .085), n = A.filter(a => a > .989).length, m = Math.round(100 * (1 - Math.min(...A))); return r.t < 10 ? 'Heure ' + r.t + '. ' + (r.f ? 'La ligne se déforme déjà. Sur la carte du chef, elle est toujours droite.' : 'Parfaitement alignés.') : r.f === 0 ? '**Tous à l\'heure.** Cette guerre n\'existe que sur le papier.' : '**' + n + ' sur 8 à l\'heure.** Le dernier a encore **' + m + ' %** du chemin à faire. Personne n\'a commis de faute.'; }
};
