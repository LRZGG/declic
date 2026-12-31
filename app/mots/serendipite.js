/* Trouver sans chercher : il faut un détour, et il faut regarder. */
const T = [[-70, 26], [-58, -30], [-44, 8], [-36, 40], [-22, -20], [-12, 30], [2, -40], [10, 14], [24, -14], [32, 38], [44, -36], [54, 20], [68, -16], [74, 36]], X0 = -96, X1 = 96;
const chemin = d => { const l = []; for (let i = 0; i <= 80; i++) { const t = i / 80; l.push([X0 + (X1 - X0) * t, d * 4.2 * Math.sin(t * Math.PI * 5) * Math.sin(t * Math.PI)]); } return l; };
function calcul(r) { const c = chemin(r.d); let L = 0; for (let i = 1; i < c.length; i++) L += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]); const pr = T.map(t => Math.min(...c.map(p => Math.hypot(p[0] - t[0], p[1] - t[1])))); return { c, pr, vus: pr.map(x => x <= r.a * 2.6), L: Math.round((L / (X1 - X0) - 1) * 100) }; }
machine = {
  titre: 'Un détour, et les yeux ouverts',
  explication: 'Tu vas du départ au but, le cylindre bleu. Les pions sont des trouvailles que tu ne cherchais pas. Elles deviennent rouges si tu les remarques. Mets l\'attention à zéro : tu passes à côté de tout, même en flânant.',
  cadrage: { points: [[-114, -58, -15], [114, -58, -15], [-114, 58, -15], [114, 58, -15], [96, 0, 30]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Faire des détours', min: 0, max: 10, pas: 1, valeur: 6 }, { id: 'a', nom: 'Faire attention', min: 0, max: 5, pas: 1, valeur: 3 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const c = calcul(r); let s = socle(P, -114, -58, 228, 116);
    for (let i = 1; i < c.c.length; i++) s += tige(P, [c.c[i - 1][0], c.c[i - 1][1], 1], [c.c[i][0], c.c[i][1], 1]);
    const l = T.map((t, i) => { const b = cylindre(P, t[0], t[1], 0, 4.4, c.vus[i] ? 14 : 5); return { x: t[0], y: t[1], z: 0, svg: c.vus[i] ? couleur('rouge', b) : b }; });
    l.push({ x: X0, y: 0, z: 0, svg: cylindre(P, X0, 0, 0, 6, 6) }, { x: X1, y: 0, z: 0, svg: couleur('bleu', cylindre(P, X1, 0, 0, 7, 26)) });
    return s + range(P, l);
  },
  lecture(etat, r) { const c = calcul(r), n = c.vus.filter(Boolean).length; return (c.L ? 'Trajet ' + c.L + ' % plus long. ' : 'Tout droit. ') + (n ? '**' + n + (n > 1 ? ' trouvailles' : ' trouvaille') + '** en chemin.' : r.a ? '**Rien trouvé** en route.' : '**Rien remarqué.** Elles étaient pourtant là.'); }
};
