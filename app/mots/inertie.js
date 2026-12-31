/* Un bus freine. Le passager, lui, continue. */
machine = {
  titre: 'Le bus freine, pas toi',
  explication: 'Le bus roule, puis s\'arrête net. Le passager, en rouge, n\'est pas poussé : il continue à la vitesse d\'avant, et seules ses chaussures le retiennent. Enlève l\'adhérence, puis freine.',
  cadrage: { points: [[-116, -36, -15], [116, -36, -15], [-116, 36, -15], [116, 36, -15], [0, 0, 56]], azimut: 62, elevation: 30, hauteur: 260 },
  reglages: [{ id: 'v', nom: 'Vitesse du bus (km/h)', min: 10, max: 50, pas: 5, valeur: 30 }, { id: 'a', nom: 'Adhérence des chaussures (%)', min: 5, max: 100, pas: 5, valeur: 40 }], boutons: [{ id: 'f', nom: 'Rouler, puis freiner' }], etat: { x: 14, g: 26, u: 0, t: 9 },
  appuie(id, e, r) { e.x = -60; e.g = 0; e.t = 0; e.u = r.v / 3.6; },
  pas(dt, e, r) { if (e.t > 8) return false; const v = r.v / 3.6; e.t += dt; if (e.x < 14) { e.x = Math.min(14, e.x + v * dt * 9); return true; } if (e.u <= 0 || e.g >= 40) { e.t = 9; return false; } e.u -= r.a / 100 * .7 * 9.8 * dt * 2.2; e.g = Math.min(40, e.g + Math.max(0, e.u) * dt * 8); return true; },
  dessine(e, r, P) { const x = e.x, p = x - 34 + e.g; return socle(P, -116, -36, 232, 72) + range(P, [{ x: x, y: -40, svg: boite(P, x - 48, -22, 6, 98, 4, 40, 1) }]) + boite(P, x - 48, -18, 6, 98, 36, 4, 2) + boite(P, x + 48, -18, 10, 4, 36, 36, 1) + couleur('rouge', cylindre(P, p, 0, 10, 7, 26)) + boite(P, x - 48, 18, 6, 98, 3, 8, 1) + [-30, 30].map(d => cylindre(P, x + d, 20, 0, 6, 6)).join(''); },
  lecture(e, r) { const v = r.v / 3.6, d = v * v / (2 * r.a / 100 * .7 * 9.8); return e.t < 8 && e.x < 14 ? 'Ils roulent ensemble. Rien ne se voit.' : 'Le bus est arrêté. À ' + r.v + ' km/h, le passager glisserait sur **' + nombre(d) + ' m**. ' + (d > 5 ? 'Il finit dans le pare-brise, et personne ne l\'a poussé.' : 'Seules ses chaussures l\'ont arrêté.'); }
};
