/* Deux murs de nature différente. Le message reste protégé tant qu'il en reste un. */
machine = {
  titre: 'Deux serrures valent mieux qu\'une',
  explication: 'Le mur gris est l\'ancien chiffrement, éprouvé depuis des décennies. Le bleu est le nouveau, encore jeune. Casse l\'un ou l\'autre : le message, au fond, tient toujours. Il faut casser les deux.',
  cadrage: { points: [[-110, -50, -15], [110, -50, -15], [-110, 50, -15], [110, 50, -15], [0, -40, 58]], azimut: 60, elevation: 32, hauteur: 260 },
  reglages: [], boutons: [{ id: 'a', nom: 'Casser l\'ancien' }, { id: 'n', nom: 'Casser le neuf' }, { id: 'r', nom: 'Réparer' }], etat: { a: 0, n: 0 },
  appuie(id, e) { if (id === 'r') { e.a = 0; e.n = 0; } else e[id] = 1; },
  dessine(e, r, P) {
    const mur = (x, c, k) => { const g = (y, w, h) => { const b = boite(P, x, y, 0, 12, w, h, 2); return c ? couleur(c, b) : b; }; return k ? g(-38, 22, 44) + g(16, 22, 30) : g(-38, 76, 50); };
    const lu = e.a && e.n;
    return socle(P, -110, -50, 220, 100) + couleur(lu ? 'rouge' : 'jaune', cylindre(P, -70, 0, 0, 13, 20)) + mur(-22, 'bleu', e.n) + mur(34, '', e.a) + (e.a ? rayon(P, [98, 0, 8], [e.n ? -56 : -8, 0, 8]) : rayon(P, [98, 0, 8], [48, 0, 8])) + cylindre(P, 98, 0, 0, 6, 26);
  },
  lecture(e) { return e.a && e.n ? '**Message lu.** Il a fallu casser les deux.' : e.a ? 'L\'ancien est cassé, **le neuf tient** : message protégé.' : e.n ? 'Le neuf est cassé, **l\'ancien tient** : pas pire qu\'avant.' : '**Deux murs debout.** L\'espion est dehors.'; }
};
