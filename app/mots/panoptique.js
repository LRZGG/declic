/* Douze cellules autour d'une tour. Voit-on qui est dedans ? */
machine = {
  titre: 'La tour est peut-être vide',
  explication: 'Douze cellules autour d\'une tour. En bleu, ceux qui se tiennent à carreau. En rouge, ceux qui font ce qu\'ils veulent. Choisis combien de gardiens sont là, puis pose des vitres sans tain sur la tour, en jaune.',
  cadrage: { points: [[-86, -74, -15], [86, -74, -15], [-86, 74, -15], [86, 74, -15], [0, 0, 74]], azimut: 50, elevation: 40, hauteur: 320 },
  reglages: [{ id: 'g', nom: 'Gardiens dans la tour', min: 0, max: 12, pas: 1, valeur: 0 }], boutons: [{ id: 't', nom: 'Vitres sans tain, ou claires' }], etat: { t: 1 },
  appuie(id, e) { e.t = 1 - e.t; },
  dessine(e, r, P) { const l = [{ x: 0, y: 0, svg: cylindre(P, 0, 0, 0, 13, 34) + (e.t ? couleur('jaune', cylindre(P, 0, 0, 34, 17, 18)) : cylindre(P, 0, 0, 34, 17, 3) + (r.g ? couleur('bleu', cylindre(P, 0, 0, 37, 7, 14)) : '')) }]; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .2, x = 66 * Math.cos(a), y = 58 * Math.sin(a), ok = e.t || (i * 5) % 12 < r.g; l.push({ x, y, svg: boite(P, x - 12, y - 12, 0, 24, 24, 3, 2) + couleur(ok ? 'bleu' : 'rouge', cylindre(P, x, y, 3, 6, ok ? 10 : 20)) }); } return socle(P, -86, -74, 172, 148) + range(P, l); },
  lecture(e, r) { const g = r.g + (r.g > 1 ? ' gardiens' : ' gardien'); return e.t ? '**Douze sur douze se tiennent bien**, avec ' + g + '. ' + (r.g === 0 ? 'La tour est vide. Personne ne le sait, et ça suffit.' : 'Essaie d\'en enlever : rien ne change.') : 'On voit dans la tour. Avec ' + g + ', **' + r.g + ' sur 12** se tiennent bien. ' + (r.g < 12 ? 'Les autres savent qu\'on ne les regarde pas.' : 'Il en faut un par personne.'); }
};
