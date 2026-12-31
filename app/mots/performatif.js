/* Trois conditions pour que la phrase fasse ce qu'elle dit. */
machine = {
  titre: 'Je vous déclare mariés',
  explication: 'Deux pions, une phrase. Elle ne marche que si trois conditions sont réunies : la bonne personne, le bon moment, la bonne formule. Coupe-en une. Les mots sont prononcés pareil, et il ne se passe rien.',
  cadrage: { points: [[-104, -50, -15], [104, -50, -15], [-104, 50, -15], [104, 50, -15], [0, 0, 56]], azimut: 58, elevation: 34, hauteur: 280 },
  reglages: [], boutons: [{ id: 'a', nom: 'La personne' }, { id: 'b', nom: 'Le moment' }, { id: 'c', nom: 'La formule' }], etat: { a: 1, b: 1, c: 1 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) { const ok = e.a && e.b && e.c, d = ok ? 11 : 34, X = 46, l = []; ['a', 'b', 'c'].forEach((k, i) => { const y = -30 + i * 30; l.push({ x: -76, y, svg: couleur(e[k] ? 'jaune' : '', boite(P, -88, y - 10, 0, 24, 20, e[k] ? 26 : 5, 3)) }); }); l.push({ x: X - d, y: 0, svg: couleur('bleu', cylindre(P, X - d, 0, 0, 10, 36)) }, { x: X + d, y: 0, svg: couleur('rouge', cylindre(P, X + d, 0, 0, 10, 36)) }); return socle(P, -104, -50, 208, 100) + (ok ? couleur('jaune', cylindre(P, X, 0, 0, 34, 2)) : '') + range(P, l); },
  lecture(e) { return e.a && e.b && e.c ? '**Mariés.** Rien n\'a bougé dans la pièce, à part leur vie entière.' : !e.a ? '« Je vous déclare mariés », dit l\'oncle. On rit. **Il ne s\'est rien passé.**' : !e.b ? 'Le maire le dit, mais à la répétition de la veille. **Ça ne compte pas.**' : 'Le maire dit « bon, ben voilà ». **Tout le monde attend la phrase.**'; }
};
