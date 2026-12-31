/* Taille de la Terre sur la photo : 0,12 pixel à 6 milliards de km. Le reste est une règle de trois. */
const D = r => 10 ** (6 + r.d * .3778), px = r => .12 * 6e9 / D(r);
machine = {
  titre: 'Recule de six milliards de kilomètres',
  explication: 'Chaque dalle est un pixel de la photo. En bleu, la Terre. Recule. À la fin, elle est plus petite qu\'une seule dalle. Et tous les gens dont tu as entendu parler sont dessus. Calculé à partir de la vraie photo de 1990.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, 0, 20]], azimut: 56, elevation: 48, hauteur: 300 },
  reglages: [{ id: 'd', nom: 'Distance', min: 0, max: 10, pas: 1, valeur: 10 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = px(r), R = n / 2 * 21; let s = socle(P, -112, -62, 224, 124); for (let i = 0; i < 10; i++) for (let j = 0; j < 5; j++) s += boite(P, -105 + i * 21, -52 + j * 21, 0, 19.6, 19.6, 1.6, 1); return s + couleur('bleu', R > 58 ? boite(P, -106, -56, 1.6, 212, 112, 6, 4) : cylindre(P, 9, 0, 1.6, Math.max(1.3, R), Math.min(10, 2 + R * .3))); },
  lecture(e, r) { const d = D(r), n = px(r), M = d / 1e6; return 'À **' + (M >= 1000 ? nombre(M / 1000, 1) + (M >= 2000 ? ' milliards' : ' milliard') : nombre(M, 0) + (M >= 2 ? ' millions' : ' million')) + ' de km**, la Terre fait ' + (n >= 1 ? '**' + nombre(n, n < 10 ? 1 : 0) + (n >= 2 ? ' pixels' : ' pixel') + '**.' : '**' + nombre(n, 2) + ' pixel**.') + ' ' + (r.d >= 10 ? 'Ton problème de ce matin est dedans, quelque part.' : n < 1 ? 'Moins d\'une dalle. On ne la trouve que si on la cherche.' : n > 100 ? 'Elle remplit tout l\'écran, et bien plus. D\'ici, tout semble important.' : 'Une jolie bille. Plus aucune frontière.'); }
};
