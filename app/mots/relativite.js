/* Deux horloges à lumière. Celle qui bouge bat plus lentement : calcul exact de la relativité restreinte. */
machine = {
  titre: 'L\'horloge qui bouge retarde',
  explication: 'Dans chaque horloge, un éclair rebondit entre deux miroirs. Vue d\'ici, l\'horloge rouge avance : son éclair fait un chemin plus long, à la même vitesse. Donc elle bat moins souvent. Monte la vitesse.',
  cadrage: { points: [[-114, -48, -15], [114, -48, -15], [-114, 48, -15], [114, 48, -15], [0, -20, 76]], azimut: 64, elevation: 24, hauteur: 300 },
  reglages: [{ id: 'v', nom: 'Vitesse (% de la lumière)', min: 0, max: 99, pas: 1, valeur: 80 }], boutons: [], etat: {},
  dessine(e, r, P) { const b = r.v / 100, g = 1 / Math.sqrt(1 - b * b), h = 56, dx = Math.min(92, b * g * h), m = (x, y, w, z) => boite(P, x - w / 2, y - 9, z, w, 18, 3, 1); return socle(P, -114, -48, 228, 96) + m(-80, -24, 34, 1) + couleur('bleu', tige(P, [-80, -24, 5], [-80, -24, h])) + m(-80, -24, 34, h + 2) + m(-80 + dx, 22, 34 + 2 * dx > 200 ? 200 : 34 + 2 * dx, 1) + couleur('rouge', tige(P, [-80, 22, 5], [-80 + dx, 22, h]) + tige(P, [-80 + dx, 22, h], [Math.min(106, -80 + 2 * dx), 22, 5 + Math.max(0, (-80 + 2 * dx - 106) / dx) * h])) + m(-80 + dx, 22, 34, h + 2); },
  lecture(e, r) { const g = 1 / Math.sqrt(1 - (r.v / 100) ** 2); return 'Quand 60 minutes passent ici, l\'horloge rouge en compte **' + nombre(60 / g) + '**. ' + (r.v < 10 ? 'À nos vitesses, on ne voit rien.' : r.v > 95 ? 'Presque arrêtée, vue d\'ici. Pour elle, tout est normal.' : 'Elle n\'est pas cassée : son temps passe autrement.'); }
};
