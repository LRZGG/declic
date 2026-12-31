/* Quatre groupes, du plus faible au plus fort : leur vrai niveau, et celui qu'ils se donnent. */
const V = [12.5, 37.5, 62.5, 87.5], cru = (v, r) => Math.max(2, Math.min(99, 50 + r.j / 100 * (v - 50) + r.o));
machine = {
  titre: 'Ce qu\'on vaut, ce qu\'on croit',
  explication: 'Quatre groupes, du plus faible au plus fort. Bleu : le vrai niveau. Rouge : celui qu\'ils se donnent. Rends chacun plus lucide, et regarde les deux bouts. C\'est un modèle, réglé pour ressembler à l\'étude de 1999.',
  cadrage: { points: [[-114, -40, -15], [114, -40, -15], [-114, 40, -15], [114, 40, -15], [-90, 0, 84], [90, 0, 84]], azimut: 62, elevation: 26, hauteur: 290 },
  reglages: [{ id: 'j', nom: 'Lucidité de chacun (%)', min: 0, max: 100, pas: 5, valeur: 20 }, { id: 'o', nom: 'Optimisme général', min: 0, max: 30, pas: 1, valeur: 12 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; V.forEach((v, i) => { const x = -84 + i * 56; l.push({ x: x - 11, y: 0, svg: couleur('bleu', cylindre(P, x - 11, 0, 0, 9, v * .8)) }, { x: x + 11, y: 0, svg: couleur('rouge', cylindre(P, x + 11, 0, 0, 9, cru(v, r) * .8)) }); });
    return socle(P, -114, -40, 228, 80) + range(P, l); },
  lecture(e, r) { const a = Math.round(cru(V[0], r) - V[0]), b = Math.round(cru(V[3], r) - V[3]); return 'Les plus faibles se trompent de **' + (a > 0 ? '+' : '') + nombre(a, 0) + ' points**, les meilleurs de **' + (b > 0 ? '+' : '') + nombre(b, 0) + '**. ' + (a > 25 ? 'L\'écart est énorme en bas.' : Math.abs(a) < 8 && Math.abs(b) < 8 ? 'Chacun se voit à peu près juste.' : 'L\'écart se resserre.'); }
};
