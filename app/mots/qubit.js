/* Une flèche entre 0 et 1 : elle fixe les chances, la mesure tranche. */
const p1 = r => Math.sin(r.a * Math.PI / 180) ** 2;
machine = {
  titre: 'Entre 0 et 1, puis tranché',
  explication: 'La flèche règle les chances d\'obtenir 1. Dès que tu mesures, elle tombe sur 0 ou sur 1, et le reste est perdu. Un qubit ne te donne donc jamais toutes les réponses à la fois.',
  cadrage: { points: [[-110, -44, -15], [110, -44, -15], [-110, 44, -15], [110, 44, -15], [-80, 0, 104]], azimut: 62, elevation: 24, hauteur: 290 },
  reglages: [{ id: 'a', nom: 'Incliner la flèche', min: 0, max: 90, pas: 1, valeur: 35 }], boutons: [{ id: 'un', nom: 'Mesurer' }, { id: 'cent', nom: '100 fois' }],
  etat: { c: [0, 0], m: null, a: 35 },
  appuie(id, e, r) { if (e.a !== r.a) { e.a = r.a; e.c = [0, 0]; } for (let i = 0; i < (id === 'un' ? 1 : 100); i++) { e.m = Math.random() < p1(r) ? 1 : 0; e.c[e.m]++; } },
  dessine(e, r, P) {
    const libre = e.m === null || e.a !== r.a, a = (libre ? r.a : e.m * 90) * Math.PI / 180, O = [-84, 0, 6], L = 80, t = e.c[0] + e.c[1], c = libre && e.a !== r.a ? [0, 0] : e.c, n = c[0] + c[1] || 1;
    let s = socle(P, -110, -44, 220, 88) + trait(P, O, [O[0], 0, 94], 'mid') + trait(P, O, [O[0] + 88, 0, 6], 'mid');
    const arc = []; for (let i = 0; i <= 14; i++) { const b = i / 14 * Math.PI / 2; arc.push([O[0] + L * Math.sin(b), 0, O[2] + L * Math.cos(b)]); } for (let i = 1; i < arc.length; i++) s += trait(P, arc[i - 1], arc[i], 'lo');
    const F = [O[0] + L * Math.sin(a), 0, O[2] + L * Math.cos(a)];
    s += texte(P, -84, 24, .3, '0', 15) + texte(P, 6, 24, .3, '1', 15) + tige(P, O, F) + couleur(libre ? 'bleu' : 'rouge', cylindre(P, F[0], 0, F[2] - 5, 7, 10));
    return s + couleur('bleu', boite(P, 38, -26, 0, 22, 22, Math.max(.6, 70 * c[0] / n), 1)) + couleur('rouge', boite(P, 74, -26, 0, 22, 22, Math.max(.6, 70 * c[1] / n), 1)) + texte(P, 49, 14, .3, '0', 14) + texte(P, 85, 14, .3, '1', 14);
  },
  lecture(e, r) { const p = Math.round(p1(r) * 100); if (e.m === null || e.a !== r.a) return 'Pas encore mesuré : **' + (100 - p) + ' % de chances pour 0, ' + p + ' % pour 1**.'; const n = e.c[0] + e.c[1]; return 'Résultat : **' + e.m + '**. En ' + n + (n > 1 ? ' mesures' : ' mesure') + ' : ' + e.c[0] + ' fois 0, ' + e.c[1] + ' fois 1.'; }
};
