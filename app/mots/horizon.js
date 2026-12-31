/* La vitesse qu'il faut pour repartir, selon la distance. Vraie formule, pour un trou noir de dix soleils. */
const vl = d => Math.sqrt(1 / d);
machine = {
  titre: 'Le point de non-retour',
  explication: 'Au centre, un trou noir de dix soleils. Le cercle rouge est l\'horizon. Le vaisseau, en bleu, s\'approche. La colonne jaune est la vitesse qu\'il lui faut pour repartir. Le pointillé, c\'est la vitesse de la lumière : personne ne la dépasse.',
  cadrage: { points: [[-114, -66, -15], [114, -66, -15], [-114, 66, -15], [114, 66, -15], [-92, -40, 84]], azimut: 54, elevation: 40, hauteur: 320 },
  reglages: [{ id: 'd', nom: 'Distance au centre (en rayons d\'horizon)', min: .6, max: 6, pas: .1, valeur: 2.5 }], boutons: [], etat: {},
  dessine(e, r, P) { const R = 15, cx = 6; let s = socle(P, -114, -66, 228, 132); for (const q of [58, 46, 35, 25]) s += cylindre(P, cx, 0, 0, q, .6); s += couleur('rouge', cylindre(P, cx, 0, .6, R + 2, 1.2)) + cylindre(P, cx, 0, 1.8, R - 2, .6); const h = Math.min(100, vl(r.d) * 66), H = 66; s += trait(P, [-106, -52, 0], [-106, -52, H], 'mid') + trait(P, [-68, -52, 0], [-68, -52, H], 'mid') + rayon(P, [-106, -52, H], [-68, -52, H]) + couleur('jaune', cylindre(P, -87, -42, 0, 10, h)); return s + couleur(r.d <= 1 ? 'rouge' : 'bleu', boite(P, cx + r.d * R - 5, -4, 2, 10, 8, 8, 2)); },
  lecture(e, r) { const v = vl(r.d) * 100, km = Math.round(r.d * 30); return 'À ' + km + ' km du centre, il faut **' + Math.round(v) + ' % de la vitesse de la lumière** pour repartir. ' + (r.d < 1 ? '**C\'est impossible.** Il a passé l\'horizon, et il n\'a rien senti de spécial.' : r.d < 1.05 ? '**Pile sur l\'horizon.** Seule la lumière y suffirait, tout juste.' : r.d < 1.6 ? 'Encore possible, en théorie.' : 'Il peut encore faire demi-tour.'); }
};
