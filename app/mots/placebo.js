/* Trois groupes. Ce qui guérit tout seul, ce que fait l'attente, ce que fait le produit. */
machine = {
  titre: 'Trois verres, trois raisons',
  explication: 'Trois groupes de malades : sans rien, avec un faux comprimé, avec le vrai. Gris : la guérison toute seule. Jaune : l\'effet de l\'attente. Rouge : le produit. Mets le produit à zéro : le troisième groupe va mieux quand même. Chiffres inventés.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [62, 0, 100]], azimut: 58, elevation: 28, hauteur: 310 },
  reglages: [{ id: 'g', nom: 'Guérison toute seule', min: 0, max: 40, pas: 5, valeur: 30 }, { id: 'a', nom: 'Effet de l\'attente', min: 0, max: 30, pas: 5, valeur: 20 }, { id: 'p', nom: 'Effet du produit', min: 0, max: 30, pas: 5, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = [], c = (x, V) => { let z = 0, s = cylindre(P, x, 0, 0, 20, 1.5); z = 1.5; for (const [v, k] of V) if (v) { s += couleur(k, cylindre(P, x, 0, z, 16, v)); z += v; } l.push({ x, y: 0, svg: s }); }; c(-62, [[r.g, '']]); c(0, [[r.g, ''], [r.a, 'jaune']]); c(62, [[r.g, ''], [r.a, 'jaune'], [r.p, 'rouge']]); return socle(P, -104, -42, 208, 84) + range(P, l); },
  lecture(e, r) { const a = r.g, b = r.g + r.a, c = b + r.p; return 'Vont mieux : ' + a + ' % sans rien, ' + b + ' % avec le faux, **' + c + ' % avec le vrai**. Le produit y est pour **' + r.p + (r.p > 1 ? ' points' : ' point') + '**. ' + (r.p === 0 && c > 0 ? 'Sans les deux autres groupes, on aurait juré qu\'il marchait.' : r.p ? 'C\'est cet écart qui compte, pas le total.' : ''); }
};
