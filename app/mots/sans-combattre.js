/* Une ville. On coupe ses alliés et ses vivres avant d'approcher. */
machine = {
  titre: 'La ville qui ouvre ses portes',
  explication: 'Une ville entourée de murs, et trois routes : ses alliés, ses vivres, son espoir de secours. En bleu, sa volonté de se battre. En rouge, ce que te coûterait l\'assaut. Coupe les routes une par une, avant de lancer quoi que ce soit. Chiffres inventés.',
  cadrage: { points: [[-110, -60, -15], [110, -60, -15], [-110, 60, -15], [110, 60, -15], [84, 0, 92]], azimut: 56, elevation: 36, hauteur: 310 },
  reglages: [], boutons: [{ id: 'a', nom: 'Les alliés' }, { id: 'v', nom: 'Les vivres' }, { id: 's', nom: 'Les secours' }], etat: { a: 0, v: 0, s: 0 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) { const n = e.a + e.v + e.s, w = 88 - n * 28, l = []; let s = socle(P, -110, -60, 220, 120); [['a', -92, -44], ['v', -96, 44], ['s', 18, 46]].forEach(([k, x, y]) => { s += couleur('jaune', e[k] ? '' : tige(P, [-38 + (x > 0 ? 18 : -14), y > 0 ? 16 : -14, 1], [x, y, 1])); l.push({ x, y, svg: e[k] ? couleur('', cylindre(P, x, y, 0, 8, 4)) : couleur('jaune', cylindre(P, x, y, 0, 8, 16)) }); }); l.push({ x: -38, y: 0, svg: boite(P, -62, -20, 0, 48, 40, n === 3 ? 3 : 26, 2) + (n === 3 ? '' : boite(P, -50, -10, 26, 24, 20, 14, 2)) }, { x: 62, y: -20, svg: couleur('bleu', cylindre(P, 62, -20, 0, 12, Math.max(1, w))) }, { x: 92, y: 14, svg: couleur('rouge', cylindre(P, 92, 14, 0, 12, Math.max(1, w * w / 95))) }); return s + range(P, l); },
  lecture(e) { const n = e.a + e.v + e.s, w = 88 - n * 28, c = Math.round(w * w / 95); return n === 3 ? '**La ville ouvre ses portes.** Aucun mort, et elle est entière. Il n\'y a rien à raconter, et c\'est ça, le chef-d\'œuvre.' : 'Volonté : ' + w + '. Un assaut maintenant te coûterait **' + c + '**. ' + (n === 0 ? 'Tu gagnerais peut-être. Et il resterait quoi, à gagner ?' : 'Une route coupée, et le prix de l\'assaut fond.'); }
};
