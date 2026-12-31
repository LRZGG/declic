/* Quatre étages : du concret, en bas, à l'idée la plus générale. */
const ETAGES = [[['Rex', 'Médor'], ['Félix', 'Minou'], ['Twingo', 'Clio'], ['TER', 'TGV']].flat(), ['chien', 'chat', 'voiture', 'train'], ['animal', 'véhicule'], ['chose']];
const HAUT = [0, 40, 78, 114];
machine = {
  titre: 'Monter d\'un étage',
  explication: 'En bas, les cas précis. À chaque étage, tu gardes ce qui est commun et tu lâches le reste. Abstraire, c\'est choisir le bon étage.',
  cadrage: { points: [[-120, -40, -15], [120, -40, -15], [-120, 40, -15], [120, 40, -15], [0, 0, 136]], azimut: 56, elevation: 27, hauteur: 300 },
  reglages: [{ id: 'n', nom: 'Monter en abstraction', min: 0, max: 3, pas: 1, valeur: 0 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const x = (n, i) => { const c = ETAGES[n].length, u = 224 / 8; return -112 + 224 * (i + .5) / c; };
    let s = socle(P, -120, -40, 240, 80);
    for (let n = 0; n < 4; n++) {
      const on = n === r.n, c = ETAGES[n].length;
      if (n) for (let i = 0; i < ETAGES[n - 1].length; i++) s += trait(P, [x(n - 1, i), 0, HAUT[n - 1] + 12], [x(n, Math.floor(i / 2)), 0, HAUT[n]], n <= r.n ? 'hi' : 'lo');
      s += ETAGES[n].map((_, i) => { const w = [18, 28, 44, 64][n], b = boite(P, x(n, i) - w / 2, -14, HAUT[n], w, 28, 12, 3); return on ? couleur('bleu', b) : b; }).join('');
    }
    return s;
  },
  lecture(etat, r) { const e = ETAGES[r.n]; return '**' + e.join(', ') + '**. ' + ['8 cas, tous les détails, aucune idée générale.', '4 idées. Tu as lâché les noms.', '2 idées. Tu as lâché l\'espèce et le type.', '1 idée qui couvre tout, et ne dit presque plus rien.'][r.n]; }
};
