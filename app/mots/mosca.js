/* L'inégalité de Mosca : secret + migration contre l'arrivée de la machine. */
machine = {
  titre: 'Est-il déjà trop tard ?',
  explication: 'Bleu : le temps que ton secret doit tenir. Gris : le temps qu\'il te faut pour changer de chiffrement. Le mur rouge est l\'arrivée d\'une machine capable de lire. Personne ne connaît sa vraie place.',
  cadrage: { points: [[-116, -40, -15], [116, -40, -15], [-116, 40, -15], [116, 40, -15], [0, -30, 56]], azimut: 62, elevation: 32, hauteur: 240 },
  reglages: [{ id: 's', nom: 'Mon secret doit tenir (ans)', min: 0, max: 25, pas: 1, valeur: 10 }, { id: 'm', nom: 'Ma migration prendra (ans)', min: 0, max: 15, pas: 1, valeur: 5 }, { id: 'q', nom: 'La machine arrive dans (ans)', min: 1, max: 40, pas: 1, valeur: 12 }], boutons: [], etat: {},
  dessine(etat, r, P) {
    const u = 5.1, x0 = -102, S = r.s * u, M = r.m * u, X = x0 + r.q * u; let s = socle(P, -116, -40, 232, 80) + reglette(P, x0, x0 + 40 * u, 24, u);
    const mur = couleur('rouge', boite(P, X, -28, 0, 3, 46, 46, 1)), coupe = (a, b, c) => { if (b - a < .3) return ['', '']; const g = Math.min(b, X), d = Math.max(a, X + 3), f = (i, j) => j - i > .3 ? (c ? couleur(c, boite(P, i, -14, 0, j - i, 24, 20, 1)) : boite(P, i, -14, 0, j - i, 24, 20, 1)) : ''; return [f(a, g), f(d, b)]; };
    const m = coupe(x0, x0 + M, ''), t = coupe(x0 + M, x0 + M + S, 'bleu');
    return s + m[0] + t[0] + mur + m[1] + t[1];
  },
  lecture(etat, r) { const d = r.s + r.m - r.q; return d > 0 ? '**Trop court de ' + d + (d > 1 ? ' ans' : ' an') + '.** Ce que tu envoies d\'ici la fin de ta migration pourra être lu alors qu\'il est encore sensible.' : '**Ça passe, avec ' + -d + (d < -1 ? ' ans' : ' an') + ' de marge.** Si l\'estimation est bonne.'; }
};
