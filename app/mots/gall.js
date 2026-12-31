/* n pièces, chaque lien a 97 % de chances d'être bon. Tout d'un coup, ou une pièce à la fois. */
const ch = n => .97 ** (n * (n - 1) / 2), ess = n => { let s = 0; for (let i = 2; i <= n; i++) s += 1 / .97 ** (i - 1); return s; };
machine = {
  titre: 'D\'un coup, ou pièce par pièce',
  explication: 'En jaune, les pièces de ton système. En rouge, la chance qu\'il marche si tu montes tout d\'un coup. En bleu, le nombre d\'essais si tu ajoutes une pièce à la fois, en gardant un truc qui marche. Chaque lien a 97 % de chances d\'être bon. Calcul exact.',
  cadrage: { points: [[-112, -50, -15], [112, -50, -15], [-112, 50, -15], [112, 50, -15], [60, 0, 100]], azimut: 58, elevation: 32, hauteur: 300 },
  reglages: [{ id: 'n', nom: 'Pièces', min: 2, max: 16, pas: 1, valeur: 12 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i < 16; i++) { const x = -94 + (i % 4) * 24, y = -34 + Math.floor(i / 4) * 23, on = i < r.n; l.push({ x, y, svg: couleur(on ? 'jaune' : '', boite(P, x - 9, y - 8, 0, 18, 16, on ? 14 : 1, 2)) }); } l.push({ x: 40, y: 0, svg: couleur('rouge', cylindre(P, 40, 0, 0, 14, Math.max(.8, ch(r.n) * 96))) }, { x: 84, y: 0, svg: couleur('bleu', cylindre(P, 84, 0, 0, 14, ess(r.n) * 4)) }); return socle(P, -112, -50, 224, 100) + range(P, l); },
  lecture(e, r) { const p = 100 * ch(r.n), t = Math.round(1 / ch(r.n)); return r.n + ' pièces. D\'un coup : **' + (p < 1 ? 'moins de 1' : nombre(p, 0)) + ' %** de chances, soit environ ' + t + (t > 1 ? ' montages complets' : ' montage complet') + '. Une par une : **' + nombre(ess(r.n), 0) + (ess(r.n) >= 1.5 ? ' essais' : ' essai') + '**, et ça marche à chaque étape. ' + (r.n < 5 ? 'Tout petit, ça se vaut.' : ''); }
};
