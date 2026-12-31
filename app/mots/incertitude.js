/* Largeur en position contre largeur en vitesse : deux courbes en cloche dont le produit est fixé. */
machine = {
  titre: 'Serre l\'un, l\'autre s\'étale',
  explication: 'Derrière, en bleu : où peut être la particule. Devant, en rouge : à quelle vitesse. Serre la position : la vitesse s\'étale. Ce n\'est pas un défaut de l\'appareil, le produit des deux a un plancher.',
  cadrage: { points: [[-114, -48, -15], [114, -48, -15], [-114, 48, -15], [114, 48, -15], [0, -20, 90], [0, 20, 80]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 's', nom: 'Flou sur la position', min: 25, max: 400, pas: 5, valeur: 60 }], boutons: [], etat: {},
  dessine(e, r, P) { const a = 9 * Math.sqrt(r.s / 25), b = 9 * Math.sqrt(400 / r.s) * 1, l = []; for (let i = -10; i <= 10; i++) { const x = i * 10; for (const [y, w, c] of [[-22, a, 'bleu'], [20, b, 'rouge']]) l.push({ x, y, svg: couleur(c, boite(P, x - 4.6, y - 10, 0, 9.2, 20, Math.max(.6, 84 * Math.sqrt(9 / w) * Math.exp(-x * x / (2 * w * w))), .5)) }); } return socle(P, -114, -48, 228, 96) + range(P, l); },
  lecture(e, r) { const a = Math.sqrt(r.s / 25), b = Math.sqrt(400 / r.s); return 'Flou en position : **' + nombre(a, 1) + '**. Flou en vitesse : **' + nombre(b, 1) + '**. Le produit reste à ' + nombre(a * b, 0) + '. ' + (r.s < 45 ? 'Tu sais où elle est, plus du tout où elle va.' : r.s > 300 ? 'Tu connais sa vitesse, mais elle est un peu partout.' : 'On ne peut pas serrer les deux.'); }
};
