/* Les mêmes liens, deux façons de poser les points. */
const L = [[0, 1], [0, 2], [1, 2], [2, 3], [3, 4], [4, 5], [3, 5], [5, 6]], A = [[-84, -30], [-84, 30], [-44, 0], [0, 0], [38, -32], [38, 32], [88, 32]], B = [[60, -40], [-20, 44], [-88, -20], [84, 26], [-60, 40], [10, -46], [-30, -8]];
machine = {
  titre: 'Seuls les liens comptent',
  explication: 'Sept personnes à une soirée, et qui connaît qui. Mélange les places : le dessin change, le graphe est le même. Choisis quelqu\'un, en rouge. En bleu, ceux qu\'il peut toucher en deux présentations.',
  cadrage: { points: [[-108, -62, -15], [108, -62, -15], [-108, 62, -15], [108, 62, -15], [0, -40, 22]], azimut: 56, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'p', nom: 'Personne choisie', min: 1, max: 7, pas: 1, valeur: 4 }], boutons: [{ id: 'm', nom: 'Mélanger les places' }], etat: { t: 0, v: 0 },
  appuie(id, e) { e.v = 1 - e.v; }, pas(dt, e) { const d = e.v - e.t; if (Math.abs(d) < .005) { e.t = e.v; return false; } e.t += d * Math.min(1, dt * 5); return true; },
  dessine(e, r, P) { const q = A.map((a, i) => [a[0] + (B[i][0] - a[0]) * e.t, a[1] + (B[i][1] - a[1]) * e.t]), D = dist(r.p - 1); let s = socle(P, -108, -62, 216, 124); for (const [a, b] of L) s += trait(P, [...q[a], .5], [...q[b], .5]); return s + range(P, q.map((p, i) => ({ x: p[0], y: p[1], svg: couleur(D[i] === 0 ? 'rouge' : D[i] <= 2 ? 'bleu' : '', cylindre(P, p[0], p[1], 0, 8, 14)) }))); },
  lecture(e, r) { const D = dist(r.p - 1), n = D.filter(d => d === 1).length, m = D.filter(d => d > 0 && d <= 2).length; return 'Personne ' + r.p + ' : **' + n + (n > 1 ? ' liens directs' : ' lien direct') + '**, ' + m + ' personnes à portée de deux présentations, le plus loin à ' + Math.max(...D) + '.'; }
};
function dist(s) { const D = Array(7).fill(9); D[s] = 0; for (let k = 0; k < 7; k++) for (const [a, b] of L) { D[a] = Math.min(D[a], D[b] + 1); D[b] = Math.min(D[b], D[a] + 1); } return D; }
