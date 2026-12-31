/* Une courbe de plus en plus souple passe par des points un peu bruités. */
const vrai = x => .75 * Math.sin(2.1 * x), XS = [-1, -.72, -.45, -.15, .12, .42, .7, 1], BR = [.16, -.2, .19, -.17, .22, -.2, .15, -.12], YS = XS.map((x, i) => vrai(x) + BR[i]), XT = [-.86, -.58, -.3, 0, .27, .56, .86], YT = XT.map((x, i) => vrai(x) + [-.07, .06, -.05, .07, -.06, .05, -.07][i]);
function ajuste(d) { const n = d + 1, A = Array.from({ length: n }, (_, i) => Array.from({ length: n + 1 }, (_, j) => XS.reduce((s, x, k) => s + Math.pow(x, i) * (j < n ? Math.pow(x, j) : YS[k]), 0))); for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; for (let k = 0; k < n; k++) if (k !== i) { const q = A[k][i] / A[i][i]; for (let j = i; j <= n; j++) A[k][j] -= q * A[i][j]; } } const w = A.map((l, i) => l[n] / l[i]); return x => w.reduce((s, c, i) => s + c * Math.pow(x, i), 0); }
const err = (f, X, Y) => Math.sqrt(X.reduce((s, x, i) => s + (f(x) - Y[i]) ** 2, 0) / X.length);
machine = {
  titre: 'Trop souple, il apprend par cœur',
  explication: 'Bleu : les exemples vus. Rouge : des points neufs, jamais montrés. Rends la courbe plus souple : elle finit par toucher tous les bleus, et par s\'éloigner des rouges.',
  cadrage: { points: [[-114, -66, -15], [114, -66, -15], [-114, 66, -15], [114, 66, -15], [0, -60, 20]], azimut: 58, elevation: 46, hauteur: 300 },
  reglages: [{ id: 'd', nom: 'Souplesse de la courbe', min: 1, max: 7, pas: 1, valeur: 3 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const f = ajuste(r.d), px = x => x * 98, py = y => -Math.max(-1.15, Math.min(1.15, y)) * 48; let s = socle(P, -114, -66, 228, 132);
    for (let i = 0; i < 70; i++) { const a = -1.05 + i * .03, b = a + .03; if (Math.abs(f(a)) < 1.15 && Math.abs(f(b)) < 1.15) s += tige(P, [px(a), py(f(a)), 1], [px(b), py(f(b)), 1]); }
    return s + range(P, [...XS.map((x, i) => ({ x: px(x), y: py(YS[i]), z: 0, svg: couleur('bleu', cylindre(P, px(x), py(YS[i]), 0, 5, 12)) })), ...XT.map((x, i) => ({ x: px(x), y: py(YT[i]), z: 0, svg: couleur('rouge', cylindre(P, px(x), py(YT[i]), 0, 3.8, 8)) }))]);
  },
  lecture(etat, r) { const f = ajuste(r.d), a = Math.round(err(f, XS, YS) * 100), b = Math.round(err(f, XT, YT) * 100); return 'Erreur sur les exemples vus : **' + a + '**. Sur les neufs : **' + b + '**. ' + (r.d < 3 ? 'Trop raide, il rate les deux.' : r.d < 5 ? 'Bon équilibre.' : 'Il récite, il ne comprend plus.'); }
};
