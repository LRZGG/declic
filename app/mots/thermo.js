/* Une machine thermique idéale : ce qui entre, ce qui travaille, ce qui est perdu. */
const part = r => Math.max(0, 1 - (r.f + 273.15) / (r.c + 273.15));
machine = {
  titre: 'Ce qu\'on peut tirer d\'une chaleur',
  explication: 'À gauche, la chaleur prise à la source chaude. À droite, en jaune, la part qui peut devenir du mouvement, même avec une machine parfaite. En bleu, ce qui repart forcément vers le froid.',
  cadrage: { points: [[-110, -40, -15], [110, -40, -15], [-110, 40, -15], [110, 40, -15], [-60, 0, 108]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 'c', nom: 'Source chaude (°C)', min: 30, max: 1000, pas: 10, valeur: 500 }, { id: 'f', nom: 'Source froide (°C)', min: 0, max: 30, pas: 1, valeur: 20 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const e = part(r), H = 100, w = H * e;
    let s = socle(P, -110, -40, 220, 80);
    s += couleur('rouge', boite(P, -84, -20, 0, 46, 40, H, 3)) + trait(P, [-30, 0, 50], [20, 0, 50], 'hi') + trait(P, [12, 0, 56], [20, 0, 50], 'hi') + trait(P, [12, 0, 44], [20, 0, 50], 'hi');
    s += couleur('bleu', boite(P, 34, -20, 0, 46, 40, H - w, 3)); if (w > .5) s += couleur('jaune', boite(P, 34, -20, H - w + 1.5, 46, 40, w, 3));
    return s;
  },
  lecture(etat, r) { const e = part(r) * 100; return 'Au mieux, **' + nombre(e, 0) + ' %** de la chaleur devient du mouvement. ' + (e < 15 ? 'Presque pas d\'écart de température : presque rien à en tirer.' : 'Le reste part au froid, et aucun ingénieur n\'y peut rien.'); }
};
