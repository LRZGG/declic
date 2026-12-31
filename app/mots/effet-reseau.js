/* Des téléphones, et toutes les conversations possibles. */
machine = {
  titre: 'Un téléphone tout seul',
  explication: 'Chaque pion est un abonné, chaque trait une conversation possible. Ajoute des abonnés un par un. La colonne jaune compte les traits : elle grandit bien plus vite que les abonnés.',
  cadrage: { points: [[-110, -64, -15], [110, -64, -15], [-110, 64, -15], [110, 64, -15], [84, 0, 84]], azimut: 55, elevation: 40, hauteur: 310 },
  reglages: [{ id: 'n', nom: 'Abonnés', min: 1, max: 12, pas: 1, valeur: 6 }], boutons: [], etat: {},
  dessine(e, r, P) { const q = Array.from({ length: r.n }, (_, i) => { const a = i / r.n * 2 * Math.PI - .5; return [-30 + 66 * Math.cos(a), 50 * Math.sin(a)]; }); let s = socle(P, -110, -64, 220, 128); for (let i = 0; i < r.n; i++) for (let j = 0; j < i; j++) s += trait(P, [...q[i], .5], [...q[j], .5], 'mid'); return s + range(P, [...q.map((p, i) => ({ x: p[0], y: p[1], svg: couleur(i === r.n - 1 ? 'rouge' : 'bleu', cylindre(P, p[0], p[1], 0, 7, 14)) })), { x: 82, y: 0, svg: couleur('jaune', cylindre(P, 82, 0, 0, 15, 1 + r.n * (r.n - 1) / 2 * 1.2)) }]); },
  lecture(e, r) { const t = r.n * (r.n - 1) / 2; return '**' + r.n + (r.n > 1 ? ' abonnés, ' : ' abonné, ') + t + (t > 1 ? ' conversations' : ' conversation') + ' possible' + (t > 1 ? 's' : '') + '**. ' + (r.n === 1 ? 'Personne à appeler.' : 'Le dernier arrivé, en rouge, en a ajouté ' + (r.n - 1) + ' pour tout le monde.'); }
};
