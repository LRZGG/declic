/* Variance : cinq pions, leur moyenne, et l'écart de chacun. */
const BASE = [-6, -3, 0, 2, 7];
const valeurs = r => BASE.map(v => v * r.ecart + r.centre);
const calcul = r => { const v = valeurs(r), m = v.reduce((a, b) => a + b, 0) / v.length; return { v, m, va: v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length }; };
machine = {
  titre: 'La variance',
  explication: 'Chaque pion est une valeur. Le mur est la moyenne. Les barres rouges sont les écarts : la variance est la moyenne de leurs carrés.',
  cadrage: { points: [[-120, -44, -15], [120, -44, -15], [-120, 46, -15], [120, 46, -15], [0, -30, 40]], azimut: 62, elevation: 30, hauteur: 230 },
  reglages: [{ id: 'ecart', nom: 'Écarter les pions', min: 0, max: 1.4, pas: .05, valeur: 1 }, { id: 'centre', nom: 'Déplacer tout le groupe', min: -3, max: 3, pas: .5, valeur: 0 }],
  boutons: [],
  etat: { m: 0 },
  dessine(etat, r, P) {
    const u = 8, { v, m } = calcul(r), y = i => -30 + i * 12;
    const fond = socle(P, -120, -44, 240, 90) + reglette(P, -104, 104, 32, u);
    const barres = v.map((x, i) => { const a = Math.min(x, m) * u, l = Math.abs(x - m) * u; return l > 7 ? couleur('rouge', boite(P, a, y(i) - 2, 0, l, 4, 2, .5)) : ''; }).join('');
    const mur = boite(P, m * u - 1.5, -40, 0, 3, 66, 26, 1);
    const pion = i => couleur('bleu', cylindre(P, v[i] * u, y(i), 0, 6, 18));
    const ordre = v.map((_, i) => i), derriere = ordre.filter(i => v[i] < m), devant = ordre.filter(i => v[i] >= m);
    return fond + barres + derriere.map(pion).join('') + mur + devant.map(pion).join('');
  },
  lecture(etat, r) { const { m, va } = calcul(r); return 'Moyenne : ' + nombre(m) + '. **Variance : ' + nombre(va) + '**' + (va < .05 ? '. Tous pareils : aucun écart.' : ''); }
};
