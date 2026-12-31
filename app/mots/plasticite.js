/* Six chemins. Ceux qu'on emprunte s'élargissent, les autres se referment. */
machine = {
  titre: 'Le chemin emprunté s\'élargit',
  explication: 'Six chemins entre deux coins du cerveau. Pratique le premier plusieurs jours : il s\'élargit, et les autres maigrissent un peu. Change ensuite d\'activité. Rien n\'est figé, à aucun âge. Vitesses inventées.',
  cadrage: { points: [[-110, -62, -15], [110, -62, -15], [-110, 62, -15], [110, 62, -15], [0, 0, 34]], azimut: 56, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'c', nom: 'Chemin pratiqué', min: 1, max: 6, pas: 1, valeur: 2 }], boutons: [{ id: 'j', nom: 'Un jour' }, { id: 's', nom: 'Dix' }, { id: 'z', nom: 'Départ' }], etat: { w: [3, 9, 4, 5, 3, 4], j: 8 },
  appuie(id, e, r) { if (id === 'z') { e.w = [4, 4, 4, 4, 4, 4]; e.j = 0; return; } for (let k = 0; k < (id === 'j' ? 1 : 10); k++) { e.w = e.w.map((v, i) => i === r.c - 1 ? v + (15 - v) * .12 : Math.max(1, v - (v - 1) * .035)); e.j++; } },
  dessine(e, r, P) { let s = socle(P, -110, -62, 220, 124); return s + range(P, [{ x: -92, y: 0, svg: cylindre(P, -92, 0, 0, 12, 18) }, ...e.w.map((v, i) => { const y = -46 + i * 18.4; return { x: 0, y, svg: trait(P, [-80, 0, .5], [-60, y, .5], 'mid') + couleur(i === r.c - 1 ? 'rouge' : 'bleu', boite(P, -60, y - v / 2, 0, 120, v, 2 + v * .6, 1)) + trait(P, [60, y, .5], [80, 0, .5], 'mid') }; }), { x: 92, y: 0, svg: cylindre(P, 92, 0, 0, 12, 18) }]); },
  lecture(e, r) { const v = e.w[r.c - 1], m = Math.max(...e.w); return 'Jour ' + e.j + '. Le chemin ' + r.c + ' fait **' + nombre(v) + '** de large. ' + (v === m && v > 8 ? 'C\'est devenu une avenue.' : v < 3 ? 'Presque refermé, mais il est toujours là.' : v === m ? 'Il commence à se voir.' : 'Un autre est plus large. Pratique, et ça s\'inverse.'); }
};
