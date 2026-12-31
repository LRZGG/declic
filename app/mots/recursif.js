/* Des boîtes dans des boîtes. Ouvrir, c'est faire la même chose avec celle de dedans. */
machine = {
  titre: 'Ouvre, puis recommence dedans',
  explication: 'Une boîte contient une boîte plus petite, et ainsi de suite. La règle tient en une ligne : pour tout ouvrir, ouvre celle-ci, puis applique la règle à celle de dedans. Et arrête-toi à la pleine, en rouge.',
  cadrage: { points: [[-74, -74, -15], [74, -74, -15], [-74, 74, -15], [74, 74, -15], [0, 0, 80]], azimut: 45, elevation: 40, hauteur: 320 },
  reglages: [{ id: 'n', nom: 'Boîtes emboîtées', min: 1, max: 6, pas: 1, valeur: 5 }, { id: 'o', nom: 'Boîtes ouvertes', min: 0, max: 5, pas: 1, valeur: 2 }], boutons: [], etat: {},
  dessine(e, r, P) { const o = Math.min(r.o, r.n - 1); let s = socle(P, -74, -74, 148, 148), z = 0; const c = i => 58 - i * 8.6; for (let i = 0; i < o; i++) { const a = c(i); s += boite(P, -a, -a, z, 2 * a, 2 * a, 7, 3); z += 7; } const a = c(o); return s + couleur(o === r.n - 1 ? 'rouge' : 'bleu', boite(P, -a, -a, z, 2 * a, 2 * a, 2 * a * .55, 3)); },
  lecture(e, r) { const o = Math.min(r.o, r.n - 1); return o === r.n - 1 ? '**C\'est la dernière**, elle ne s\'ouvre pas : on s\'arrête. Sans ce cas-là, on tournerait sans fin.' : '**' + o + (o > 1 ? ' ouvertes' : ' ouverte') + '**, il en reste ' + (r.n - o) + '. Même problème qu\'au début, en plus petit.'; }
};
