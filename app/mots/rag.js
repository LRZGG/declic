/* Douze pages rangées par sujet. On ouvre les plus proches de la question avant de répondre. */
const PG = [[-84, -36], [-60, -10], [-88, 20], [-40, 38], [-30, -40], [-6, -6], [4, 40], [26, -34], [44, 8], [62, 40], [78, -30], [92, 6]], BON = 8;
machine = {
  titre: 'Ouvrir la bonne page',
  explication: 'Chaque bloc est une page de tes documents, rangée près de celles qui parlent de la même chose. Pion rouge : ta question. En bleu, les pages ouvertes. La réponse est dans la page jaune.',
  cadrage: { points: [[-110, -62, -15], [110, -62, -15], [-110, 62, -15], [110, 62, -15], [0, -40, 28]], azimut: 56, elevation: 44, hauteur: 290 },
  reglages: [{ id: 'q', nom: 'Ta question, du vague au précis', min: 0, max: 100, pas: 5, valeur: 40 }, { id: 'k', nom: 'Pages ouvertes', min: 0, max: 6, pas: 1, valeur: 2 }], boutons: [], etat: {},
  dessine(e, r, P) { const q = [-60 + r.q * .96, 24 - r.q * .14], o = pr(q, r.k); let s = socle(P, -110, -62, 220, 124); for (const i of o) s += rayon(P, [q[0], q[1], 1], [PG[i][0], PG[i][1], 1]); return s + range(P, [...PG.map((p, i) => ({ x: p[0], y: p[1], svg: couleur(i === BON ? 'jaune' : o.includes(i) ? 'bleu' : '', boite(P, p[0] - 8, p[1] - 11, 0, 16, 22, o.includes(i) ? 14 : 3, 1)) })), { x: q[0], y: q[1], svg: couleur('rouge', cylindre(P, q[0], q[1], 0, 4.5, 24)) }]); },
  lecture(e, r) { const o = pr([-60 + r.q * .96, 24 - r.q * .14], r.k); return r.k === 0 ? '**Livre fermé.** Il répond avec ses souvenirs, justes ou non.' : o.includes(BON) ? '**La bonne page est ouverte**, parmi ' + r.k + '. Il peut répondre, et citer.' : '**' + r.k + (r.k > 1 ? ' pages ouvertes, toutes à côté.' : ' page ouverte, à côté.') + '** Il répondra à partir de mauvais documents. Précise la question.'; }
};
function pr(q, k) { return PG.map((p, i) => [Math.hypot(p[0] - q[0], p[1] - q[1]), i]).sort((a, b) => a[0] - b[0]).slice(0, k).map(z => z[1]); }
