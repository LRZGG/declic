/* Le défi et le niveau. Entre l'ennui et la panique, un couloir. */
machine = {
  titre: 'Le couloir du flow',
  explication: 'Vers la droite, ton niveau monte. Vers le fond, la difficulté monte. En jaune, le couloir où l\'on oublie l\'heure. Le pion rouge, c\'est toi. Entraîne-toi sans changer d\'exercice, et regarde où tu glisses.',
  cadrage: { points: [[-104, -66, -15], [104, -66, -15], [-104, 66, -15], [104, 66, -15], [0, 0, 30]], azimut: 50, elevation: 44, hauteur: 310 },
  reglages: [{ id: 'd', nom: 'Difficulté', min: 0, max: 100, pas: 5, valeur: 35 }, { id: 'n', nom: 'Ton niveau', min: 0, max: 100, pas: 5, valeur: 75 }], boutons: [], etat: {},
  dessine(e, r, P) { const X = v => -92 + v * 1.84, Y = v => 54 - v * 1.08; let s = socle(P, -104, -66, 208, 132); s += couleur('jaune', plaque(P, [[X(0), Y(0), .5], [X(16), Y(0), .5], [X(100), Y(84), .5], [X(100), Y(100), .5]], 3) + plaque(P, [[X(0), Y(0), .5], [X(100), Y(100), .5], [X(84), Y(100), .5], [X(0), Y(16), .5]], 3)); s += texte(P, X(80), Y(18), .4, 'ennui', 13) + texte(P, X(20), Y(74), .4, 'panique', 13); return s + couleur('rouge', cylindre(P, X(r.n), Y(r.d), .5, 7, 26)); },
  lecture(e, r) { const d = r.d - r.n; return d > 16 ? '**Panique.** C\'est ' + d + ' points trop dur. Baisse d\'un cran, ou entraîne-toi.' : d < -16 ? '**Ennui.** C\'est ' + (-d) + ' points trop facile. Monte la difficulté.' : '**Flow.** Le défi est juste à ta hauteur. ' + (r.d < 20 ? 'Même débutant, on peut y être.' : 'Tu ne vois plus l\'heure.'); }
};
