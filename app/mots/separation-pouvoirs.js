/* Un abus passe s'il séduit chaque main indépendante : t puissance (nombre de mains). */
const M = r => 4 - r.k, a = r => (r.t / 100) ** M(r);
machine = {
  titre: 'Combien de mains faut-il tromper ?',
  explication: 'Trois sièges : faire la règle, l\'appliquer, juger. En bleu, le nombre de personnes différentes. En rouge, la chance qu\'un abus passe. Mets deux pouvoirs, puis trois, dans les mêmes mains. Calcul simple : il faut que chaque main dise oui.',
  cadrage: { points: [[-108, -46, -15], [108, -46, -15], [-108, 46, -15], [108, 46, -15], [80, 0, 92]], azimut: 58, elevation: 32, hauteur: 290 },
  reglages: [{ id: 'k', nom: 'Pouvoirs dans les mêmes mains', min: 1, max: 3, pas: 1, valeur: 1 }, { id: 't', nom: 'Tentation d\'abuser (%)', min: 10, max: 90, pas: 10, valeur: 50 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = M(r), l = []; for (let i = 0; i < 3; i++) { const x = -78 + i * 42; l.push({ x, y: 0, svg: boite(P, x - 16, -18, 0, 32, 36, 9, 3) + boite(P, x - 16, -18, 9, 32, 6, 26, 2) }); } const pos = n === 3 ? [-78, -36, 6] : n === 2 ? [-57, 6] : [-36]; pos.forEach((x, i) => { const large = (n === 2 && i === 0) || n === 1; l.push({ x, y: 14, svg: couleur('bleu', boite(P, x - (n === 1 ? 52 : large ? 31 : 8), 0, 10, n === 1 ? 104 : large ? 62 : 16, 14, 26, 6)) }); }); l.push({ x: 76, y: 0, svg: couleur('rouge', cylindre(P, 76, 0, 0, 17, Math.max(.8, a(r) * 90))) }); return socle(P, -108, -46, 216, 92) + range(P, l); },
  lecture(e, r) { const n = M(r), p = 100 * a(r); return '**' + n + (n > 1 ? ' personnes différentes' : ' seule personne') + '.** Un abus passe ' + (p < 1 ? '**moins d\'une fois sur 100**' : '**' + nombre(p, 0) + ' fois sur 100**') + '. ' + (n === 1 ? 'Elle fait la règle, l\'applique, et se juge. Tout dépend de son humeur.' : n === 2 ? 'Il reste quelqu\'un à convaincre.' : 'Il faut en tromper trois. C\'est lent, et c\'est voulu.'); }
};
