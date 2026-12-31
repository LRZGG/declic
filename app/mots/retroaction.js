/* L'écart de chaque tour dépend de celui d'avant. */
const suite = g => Array.from({ length: 12 }, (_, i) => 3 * Math.pow(g, i));
machine = {
  titre: 'Ce qui revient à chaque tour',
  explication: 'La planche du milieu est l\'équilibre. Chaque barre est l\'écart après un tour, calculé à partir du précédent. Sous 1, la boucle calme. Au-dessus de 1, elle s\'emballe.',
  cadrage: { points: [[-122, -34, -15], [122, -34, -15], [-122, 34, -15], [122, 34, -15], [100, 0, 104], [-100, 0, 0]], azimut: 62, elevation: 26, hauteur: 290 },
  reglages: [{ id: 'g', nom: 'Part de l\'écart qui revient', min: -1.1, max: 1.2, pas: .05, valeur: .8 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const z0 = 46, v = suite(r.g), x = i => -108 + i * 18.5, h = a => Math.max(-44, Math.min(56, a * 5));
    let s = socle(P, -122, -34, 244, 68) + tige(P, [-116, 0, 0], [-116, 0, z0]) + tige(P, [116, 0, 0], [116, 0, z0]);
    const bas = v.map((a, i) => h(a) < -.5 ? couleur('rouge', boite(P, x(i), -7, z0 + h(a), 12, 14, -h(a), 1)) : '').join('');
    const haut = v.map((a, i) => h(a) > .5 ? couleur('bleu', boite(P, x(i), -7, z0 + 2, 12, 14, h(a), 1)) : '').join('');
    return s + bas + boite(P, -120, -14, z0, 240, 28, 2, 2) + haut;
  },
  lecture(etat, r) { const v = suite(r.g), a = Math.abs(r.g); return 'Écart de départ : 3. Après 11 tours : **' + nombre(v[11]) + '**. ' + (Math.abs(a - 1) < .01 ? 'Ça ne se calme jamais.' : a > 1 ? 'La boucle amplifie : ça s\'emballe.' : r.g < 0 ? 'Ça oscille, puis ça se calme.' : 'La boucle freine : retour à l\'équilibre.'); }
};
