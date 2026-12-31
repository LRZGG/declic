/* Pousser A : est-ce que ça touche à B ? L'ombre de A sur l'axe B le dit. */
machine = {
  titre: 'Est-ce que A touche à B ?',
  explication: 'La barre bleue est ce que tu changes sur A. Le trait rouge est ce que ça change sur B, sans le vouloir. À angle droit, il disparaît : A et B sont orthogonaux.',
  cadrage: { points: [[-66, -84, -15], [106, -84, -15], [-66, 60, -15], [106, 60, -15], [0, 0, 24]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'g', nom: 'Angle entre A et B', min: 20, max: 90, pas: 5, valeur: 50 }, { id: 'a', nom: 'Pousser A', min: 0, max: 10, pas: .5, valeur: 8 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const t = r.g * Math.PI / 180, u = 9.6, O = [-44, 40, 4], B = l => [O[0] + l * u * Math.cos(t), O[1] - l * u * Math.sin(t), 4], A = l => [O[0] + l * u, O[1], 4], p = r.a * Math.cos(t);
    let s = socle(P, -66, -84, 172, 144) + trait(P, O, A(12), 'mid') + trait(P, O, B(10.6), 'mid') + texte(P, A(12.6)[0], A(0)[1] - 3, .5, 'A', 15) + texte(P, B(11.4)[0] - 4, B(11.4)[1], .5, 'B', 15);
    for (let i = 1; i <= 10; i++) s += trait(P, [A(i)[0], O[1] - 2, 0], [A(i)[0], O[1] + 3, 0], 'lo');
    if (r.a > 0) { s += rayon(P, A(r.a), B(p)); if (p > .05) s += courbe(P, [O, B(p)]) + bille(P, B(p)[0], B(p)[1], 0, 5); s += couleur('bleu', tige(P, O, A(r.a))) + couleur('bleu', cylindre(P, A(r.a)[0], A(r.a)[1], 0, 6, 12)); }
    return s;
  },
  lecture(etat, r) { const p = r.a * Math.cos(r.g * Math.PI / 180); return 'Tu pousses A de ' + nombre(r.a) + ', B bouge de **' + nombre(p) + '**. ' + (r.g === 90 ? 'Orthogonaux : tu règles l\'un sans toucher l\'autre.' : r.g < 45 ? 'Presque la même chose : impossible de régler l\'un tout seul.' : 'Ils se mélangent un peu.'); }
};
