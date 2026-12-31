/* Tous reliés à tous : n (n - 1) / 2 conversations. */
machine = {
  titre: 'Les conversations explosent',
  explication: 'Chaque pion bleu est une personne. Chaque trait est une conversation à entretenir. La pile jaune les compte. Ajoute une personne à la fois : les bras montent d\'un, les traits montent de plus en plus vite. Compte exact.',
  cadrage: { points: [[-110, -64, -15], [110, -64, -15], [-110, 64, -15], [110, 64, -15], [86, 0, 96]], azimut: 54, elevation: 38, hauteur: 310 },
  reglages: [{ id: 'n', nom: 'Personnes dans l\'équipe', min: 2, max: 12, pas: 1, valeur: 8 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = r.n, L = n * (n - 1) / 2, p = Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI; return [-34 + 58 * Math.cos(a), 50 * Math.sin(a)]; }); let s = socle(P, -110, -64, 220, 128); for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) s += trait(P, [...p[i], 1], [...p[j], 1]); return s + range(P, [...p.map(q => ({ x: q[0], y: q[1], svg: couleur('bleu', cylindre(P, q[0], q[1], 0, 6.5, 18)) })), { x: 80, y: 0, svg: couleur('jaune', cylindre(P, 80, 0, 0, 14, L * 1.45)) }]); },
  lecture(e, r) { const n = r.n, L = n * (n - 1) / 2; return '**' + n + ' personnes, ' + L + (L > 1 ? ' conversations' : ' conversation') + '.** ' + (n < 12 ? 'La prochaine en ajoute ' + n + ' d\'un coup.' : 'Soit ' + nombre(L / n, 1) + ' par personne à porter.') + (n >= 9 ? ' Qui travaille encore ?' : ''); }
};
