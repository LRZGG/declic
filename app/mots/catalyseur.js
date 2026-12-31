/* Même départ, même arrivée, une colline plus basse. Vitesse calculée avec la loi d'Arrhenius, à 25 °C. */
const E0 = 75, col = (x, h) => 20 + (x > 0 ? -14 * Math.min(1, x / 60) : 0) + h * Math.exp(-x * x / 900);
machine = {
  titre: 'Une colline moins haute',
  explication: 'La bille doit passer la colline. Le trait du fond montre sa hauteur d\'origine. Le catalyseur l\'abaisse, sans toucher au départ ni à l\'arrivée. Regarde de combien la vitesse change.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [0, -30, 100]], azimut: 64, elevation: 22, hauteur: 290 },
  reglages: [{ id: 'c', nom: 'Barrière enlevée (kJ/mol)', min: 0, max: 45, pas: 1, valeur: 20 }], boutons: [], etat: {},
  dessine(e, r, P) { const h = E0 - r.c; let s = socle(P, -114, -34, 228, 68); const c = []; for (let x = -104; x <= 104; x += 8) c.push([x, -26, col(x, E0)]); s += courbe(P, c); for (let i = 0; i < 26; i++) { const x = -104 + i * 8; s += boite(P, x, -16, 0, 8, 32, col(x + 4, h), 0); } return s + couleur('rouge', cylindre(P, -78, 0, col(-78, h), 8, 12)) + (r.c ? couleur('bleu', boite(P, -8, 18, 0, 16, 10, 8 + r.c * .4, 1)) : ''); },
  lecture(e, r) { const f = Math.exp(r.c * 1000 / (8.314 * 298)), t = f < 10 ? nombre(f, 1) : f < 1e4 ? String(Math.round(f)) : f < 1e6 ? Math.round(f / 1000) + ' mille' : f < 2e6 ? '1 million de' : Math.round(f / 1e6) + ' millions de'; return r.c ? 'Barrière : ' + (E0 - r.c) + ' au lieu de 75. La réaction va **' + t + ' fois plus vite**, à température égale.' : 'Barrière : 75. Presque personne ne passe. **Enlève un peu de colline.**'; }
};
