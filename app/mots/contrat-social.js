/* Dix personnes, dix forces. Chacune met une part en commun. */
const F = [30, 22, 74, 18, 40, 26, 58, 15, 34, 28];
machine = {
  titre: 'Le plus fort contre tous',
  explication: 'Dix personnes, avec chacune sa force, en bleu. En rouge, la plus forte : sans règle, c\'est elle qui commande. Demande à chacun de déposer une part au milieu, en jaune. Cherche à partir de quand la règle commune dépasse le plus fort.',
  cadrage: { points: [[-108, -66, -15], [108, -66, -15], [-108, 66, -15], [108, 66, -15], [0, 0, 100]], azimut: 54, elevation: 34, hauteur: 320 },
  reglages: [{ id: 'd', nom: 'Part que chacun dépose (%)', min: 0, max: 50, pas: 5, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const k = r.d / 100, t = F.reduce((a, b) => a + b, 0) * k, l = F.map((f, i) => { const a = i / 10 * 2 * Math.PI, x = 82 * Math.cos(a), y = 50 * Math.sin(a); return { x, y, svg: couleur(f === 74 ? 'rouge' : 'bleu', cylindre(P, x, y, 0, 8, Math.max(1, f * (1 - k)))) }; }); l.push({ x: 0, y: 0, svg: couleur('jaune', cylindre(P, 0, 0, 0, 19, Math.max(1, t * .55))) }); return socle(P, -108, -66, 216, 132) + range(P, l); },
  lecture(e, r) { const k = r.d / 100, t = Math.round(F.reduce((a, b) => a + b, 0) * k), m = Math.round(74 * (1 - k)); return r.d === 0 ? '**Le rouge fait la loi**, avec une force de 74. Jusqu\'à ce qu\'il dorme.' : 'Le pot commun : **' + t + '**. Le plus fort : **' + m + '**. ' + (t < m ? 'Pas encore assez. Il peut encore se moquer des règles.' : 'Chacun a cédé ' + r.d + ' %, et **plus personne n\'est au-dessus des règles**. Même lui y gagne : il peut dormir.'); }
};
