/* On paie quelque chose. Les gens produisent ce qu'on paie, pas ce qu'on voulait. */
machine = {
  titre: 'On obtient ce qu\'on paie',
  explication: 'On veut moins de rats, en rouge. Mais on paie à la queue de rat, en jaune. Monte la prime : au début on chasse, puis certains les élèvent. Courbe inventée, inspirée de Hanoï en 1902.',
  cadrage: { points: [[-112, -56, -15], [112, -56, -15], [-112, 56, -15], [112, 56, -15], [80, 0, 70]], azimut: 56, elevation: 40, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Prime par queue (centimes)', min: 0, max: 10, pas: 1, valeur: 7 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = rats(r.p), l = []; for (let i = 0; i < 40; i++) { const x = -96 + (i % 8) * 16, y = -44 + Math.floor(i / 8) * 21; if (i < n) l.push({ x, y, svg: couleur('rouge', boite(P, x - 5, y - 4, 0, 10, 8, 7, 3)) }); } l.push({ x: 76, y: 0, svg: couleur('jaune', cylindre(P, 76, 0, 0, 20, 1 + r.p * 6)) }); return socle(P, -112, -56, 224, 112) + range(P, l); },
  lecture(e, r) { const n = rats(r.p); return 'Prime de ' + r.p + (r.p > 1 ? ' centimes' : ' centime') + ' : **' + n + ' rats** dans la ville. ' + (r.p === 0 ? 'Personne ne chasse.' : r.p <= 3 ? 'Ça marche, on les chasse.' : r.p <= 5 ? 'Certains relâchent les rats sans queue, pour en avoir d\'autres.' : 'On élève des rats. La prime en crée plus qu\'elle n\'en tue.'); }
};
function rats(p) { return [24, 19, 15, 12, 13, 16, 21, 27, 33, 37, 40][p]; }
