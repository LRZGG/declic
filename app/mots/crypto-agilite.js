/* Six services. L'algorithme est soudé dedans, ou posé dans une encoche. */
machine = {
  titre: 'Ampoule vissée ou soudée',
  explication: 'Six services utilisent un algorithme, la pièce du dessus. Il vient d\'être cassé, en rouge. S\'il est vissé, on échange la pièce. S\'il est soudé, il faut refaire tout le service. Coûts inventés : 1 jour contre 20.',
  cadrage: { points: [[-112, -46, -15], [112, -46, -15], [-112, 46, -15], [112, 46, -15], [0, -20, 50]], azimut: 58, elevation: 34, hauteur: 290 },
  reglages: [{ id: 'j', nom: 'Jours de travail', min: 0, max: 120, pas: 1, valeur: 6 }], boutons: [{ id: 's', nom: 'Vissé, ou soudé' }], etat: { s: 0 },
  appuie(id, e) { e.s = 1 - e.s; },
  dessine(e, r, P) { const n = Math.min(6, Math.floor(r.j / (e.s ? 20 : 1))), l = []; for (let i = 0; i < 6; i++) { const x = -70 + (i % 3) * 70, y = i < 3 ? -22 : 22, ok = i < n; l.push({ x, y, svg: (e.s && !ok ? couleur('rouge', boite(P, x - 22, y - 15, 0, 44, 30, 18, 3)) : boite(P, x - 22, y - 15, 0, 44, 30, 18, 3)) + couleur(ok ? 'bleu' : 'rouge', cylindre(P, x, y, 18, 9, 14)) }); } return socle(P, -112, -46, 224, 92) + range(P, l); },
  lecture(e, r) { const c = e.s ? 20 : 1, n = Math.min(6, Math.floor(r.j / c)); return '**' + n + ' services sur 6** protégés en ' + r.j + (r.j > 1 ? ' jours. ' : ' jour. ') + (n === 6 ? (e.s ? 'Enfin. Pendant ce temps, les autres étaient ouverts.' : 'Tout est changé, sans toucher aux services.') : e.s ? 'Soudé : ' + c + ' jours par service.' : 'Vissé : un jour par service.'); }
};
