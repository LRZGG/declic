/* Les restes de a puissance x se répètent. La longueur du motif donne les facteurs. */
const NN = [15, 21, 33, 35], pgcd = (a, b) => b ? pgcd(b, a % b) : a, puis = (a, n, N) => { let v = 1; for (let i = 0; i < n; i++) v = v * a % N; return v; };
function calcul(r) { const N = NN[r.n], a = r.a, g = pgcd(a, N); if (g > 1) return { N, a, g }; let k = 1; while (puis(a, k, N) !== 1) k++; if (k % 2) return { N, a, k }; const h = puis(a, k / 2, N); if (h === N - 1) return { N, a, k }; return { N, a, k, f: [pgcd(h - 1, N), pgcd(h + 1, N)].sort((x, y) => x - y) }; }
machine = {
  titre: 'Trouver le motif qui se répète',
  explication: 'Chaque barre est un reste. En rouge, le motif repart à 1. Trouver sa longueur suffit pour casser le nombre. À la main c\'est facile ici ; avec 617 chiffres, on ne connaît qu\'un gros ordinateur quantique pour la lire.',
  cadrage: { points: [[-120, -34, -15], [120, -34, -15], [-120, 34, -15], [120, 34, -15], [-100, 0, 74]], azimut: 62, elevation: 28, hauteur: 250 },
  reglages: [{ id: 'n', nom: 'Nombre à casser : 15, 21, 33 ou 35', min: 0, max: 3, pas: 1, valeur: 0 }, { id: 'a', nom: 'Base tirée au hasard', min: 2, max: 14, pas: 1, valeur: 7 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const c = calcul(r); let s = socle(P, -120, -34, 240, 68);
    for (let i = 0; i < 16; i++) { const v = puis(c.a, i, c.N), b = boite(P, -112 + i * 14.2, -9, 0, 10, 18, 4 + v / c.N * 62, 1); s += v === 1 ? couleur('rouge', b) : c.g ? b : couleur('bleu', b); }
    return s;
  },
  lecture(etat, r) { const c = calcul(r); if (c.g) return 'Coup de chance : ' + c.a + ' partage déjà le facteur **' + c.g + '** avec ' + c.N + '.'; const d = 'Motif de longueur **' + c.k + '**. '; return c.f ? d + 'On en déduit ' + c.N + ' = **' + c.f[0] + ' × ' + c.f[1] + '**.' : d + 'Cette base ne donne rien, on en tire une autre.'; }
};
