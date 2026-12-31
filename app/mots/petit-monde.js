/* Quarante personnes en cercle. Chemins calculés un par un. */
const N = 40, R = [[0, 21], [6, 30], [13, 35], [3, 16], [25, 9], [11, 38], [18, 33], [28, 1], [36, 14], [23, 7], [32, 19], [5, 26]];
function moy(k) { const V = Array.from({ length: N }, (_, i) => [(i + 1) % N, (i + 2) % N, (i + N - 1) % N, (i + N - 2) % N]); for (const [a, b] of R.slice(0, k)) { V[a].push(b); V[b].push(a); } let t = 0, m = 0; for (let s = 0; s < N; s++) { const d = Array(N).fill(-1), q = [s]; d[s] = 0; for (let i = 0; i < q.length; i++) for (const v of V[q[i]]) if (d[v] < 0) { d[v] = d[q[i]] + 1; q.push(v); } t += d.reduce((a, b) => a + b, 0); m = Math.max(m, ...d); } return { d: t / (N * (N - 1)), m }; }
machine = {
  titre: 'Trois raccourcis changent tout',
  explication: 'Quarante personnes en cercle. Chacune ne connaît que ses quatre voisins. La colonne jaune est le nombre d\'étapes, en moyenne, pour joindre n\'importe qui. Ajoute des raccourcis, en rouge, un par un. Chemins vraiment calculés.',
  cadrage: { points: [[-112, -66, -15], [112, -66, -15], [-112, 66, -15], [112, 66, -15], [90, 0, 92]], azimut: 52, elevation: 40, hauteur: 320 },
  reglages: [{ id: 'k', nom: 'Raccourcis', min: 0, max: 12, pas: 1, valeur: 3 }], boutons: [], etat: {},
  dessine(e, r, P) { const q = Array.from({ length: N }, (_, i) => { const a = i / N * 2 * Math.PI; return [-28 + 74 * Math.cos(a), 56 * Math.sin(a)]; }), l = []; let s = socle(P, -112, -66, 224, 132); for (const [a, b] of R.slice(0, r.k)) s += couleur('rouge', tige(P, [...q[a], 1.5], [...q[b], 1.5])); q.forEach(p => l.push({ x: p[0], y: p[1], svg: couleur('bleu', cylindre(P, p[0], p[1], 0, 3.6, 9)) })); l.push({ x: 84, y: 0, svg: couleur('jaune', cylindre(P, 84, 0, 0, 13, moy(r.k).d * 16)) }); return s + range(P, l); },
  lecture(e, r) { const o = moy(r.k), z = moy(0); return 'En moyenne **' + nombre(o.d, 1) + ' étapes**, et ' + o.m + ' au pire. ' + (r.k === 0 ? 'Tout le monde passe par le voisinage.' : r.k + (r.k > 1 ? ' raccourcis' : ' raccourci') + ' sur 80 liens, et le monde a rétréci de **' + Math.round(100 * (1 - o.d / z.d)) + ' %**.'); }
};
