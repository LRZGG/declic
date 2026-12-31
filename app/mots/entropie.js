/* Dix billes, deux côtés : combien de façons d'obtenir ce partage ? */
const C10 = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1];
const place = (g, i) => [(g ? -84 : 22) + (i % 4) * 21, -24 + Math.floor(i / 4) * 24];
machine = {
  titre: 'Pourquoi le désordre gagne',
  explication: 'Chaque secousse envoie une bille au hasard de l\'autre côté. Rien ne pousse vers le mélange : il y a juste beaucoup plus de façons d\'être mélangé que d\'être rangé.',
  cadrage: { points: [[-108, -46, -15], [108, -46, -15], [-108, 46, -15], [108, 46, -15], [0, -46, 34]], azimut: 60, elevation: 36, hauteur: 250 },
  reglages: [], boutons: [{ id: 'un', nom: 'Secouer' }, { id: 'dix', nom: '20 fois' }, { id: 'ranger', nom: 'Ranger' }],
  etat: { g: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], n: 0 },
  appuie(id, e) { if (id === 'ranger') { e.g = e.g.map(() => 1); e.n = 0; return; } for (let k = 0; k < (id === 'un' ? 1 : 20); k++) { const i = Math.floor(Math.random() * 10); e.g[i] = e.g[i] ? 0 : 1; e.n++; } },
  dessine(e, r, P) {
    let a = 0, b = 0; const pos = e.g.map(g => place(g, g ? a++ : b++)), l = pos.map((p, i) => ({ x: p[0], y: p[1], z: 0, svg: couleur(e.g[i] ? 'bleu' : 'rouge', cylindre(P, p[0], p[1], 0, 8, 12)) }));
    return socle(P, -108, -46, 216, 92) + range(P, l.filter(q => q.x < 0)) + boite(P, -1.5, -40, 0, 3, 24, 26, 1) + boite(P, -1.5, 16, 0, 3, 24, 26, 1) + range(P, l.filter(q => q.x > 0));
  },
  lecture(e) { const g = e.g.reduce((a, b) => a + b, 0); return g + ' à gauche, ' + (10 - g) + ' à droite : **' + C10[g] + (C10[g] > 1 ? ' façons' : ' seule façon') + '** sur 1\u00a0024. ' + (e.n ? e.n + (e.n > 1 ? ' secousses.' : ' secousse.') : 'Tout est rangé.'); }
};
