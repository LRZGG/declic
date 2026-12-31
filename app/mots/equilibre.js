/* Deux bacs. Ça passe dans les deux sens, et ça finit par se compenser. */
machine = {
  titre: 'Arrêté, mais ça circule',
  explication: 'Des molécules passent de gauche à droite et de droite à gauche. Les niveaux se figent quand les deux flux sont égaux, pas quand tout s\'arrête. Ajoute du produit, et regarde la suite.',
  cadrage: { points: [[-112, -44, -15], [112, -44, -15], [-112, 44, -15], [112, 44, -15], [-60, 0, 96], [60, 0, 96]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 'a', nom: 'Facilité à passer à droite', min: 1, max: 9, pas: 1, valeur: 3 }, { id: 'b', nom: 'Facilité à revenir', min: 1, max: 9, pas: 1, valeur: 3 }], boutons: [{ id: 'p', nom: 'Ajouter 20 à gauche' }, { id: 'z', nom: 'Départ' }], etat: { g: 40, d: 40 },
  appuie(id, e) { if (id === 'z') { e.g = 80; e.d = 0; } else if (e.g + e.d < 155) e.g += 20; },
  pas(dt, e, r) { const f = (e.g * r.a - e.d * r.b) * .12; if (Math.abs(f) < .06) return false; const k = f * dt * 2.2; e.g -= k; e.d += k; return true; },
  dessine(e, r, P) { const s = socle(P, -112, -44, 224, 88), fa = e.g * r.a, fb = e.d * r.b, m = Math.max(fa, fb, 1), l = [{ x: -62, y: 0, svg: couleur('bleu', cylindre(P, -62, 0, 0, 30, 1 + Math.min(95, e.g * .6))) }, { x: 62, y: 0, svg: couleur('rouge', cylindre(P, 62, 0, 0, 30, 1 + Math.min(95, e.d * .6))) }, { x: 0, y: -14, svg: couleur('bleu', boite(P, -26 , -18, 0, 52 * fa / m, 9, 7, 1)) }, { x: 0, y: 14, svg: couleur('rouge', boite(P, 26 - 52 * fb / m, 10, 0, Math.max(.5, 52 * fb / m), 9, 7, 1)) }]; return s + range(P, l); },
  lecture(e, r) { const a = e.g * r.a / 10, b = e.d * r.b / 10, q = Math.abs(a - b) < .3; return 'À gauche **' + Math.round(e.g) + '**, à droite **' + Math.round(e.d) + '**. ' + (q ? 'Équilibre : environ ' + Math.round((a + b) / 2) + ' passages par seconde, **dans chaque sens**.' : Math.round(a) + ' passages par seconde vers la droite, ' + Math.round(b) + ' vers la gauche.'); }
};
